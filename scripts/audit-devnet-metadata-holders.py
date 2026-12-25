#!/usr/bin/env python3
"""Read-only Devnet check of SFR Metaplex metadata and largest token accounts."""
import base64
import json
import os
import struct
import sys
import time
import urllib.error
import urllib.request

RPC_URL = "https://api.devnet.solana.com"
MINT = "4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe"
METADATA = "Dp3G5Ho9YjnexkHvPabgqEupHaWPCbg4b8D6MM64cMvm"
EXPECTED_UPDATE_AUTHORITY = "5YqFgwq43PkX1mgWWBYjfDpsK1UvuarQF9mfvD8pzQ6x"
METADATA_PROGRAM = "metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s"
TOKEN_PROGRAM = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
EXPECTED_SUPPLY = 100_000_000_000_000
EXPECTED_DECIMALS = 6


def rpc(method, params):
    body = json.dumps({"jsonrpc": "2.0", "id": 1, "method": method, "params": params}).encode()
    req = urllib.request.Request(RPC_URL, data=body,
        headers={
            "Content-Type": "application/json",
            "User-Agent": "SilverFrost-ReadOnly-Devnet-Audit/1.0",
        }, method="POST")
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=25) as response:
                result = json.load(response)
            if "error" in result:
                raise RuntimeError(f"{method} RPC error: {result['error']}")
            return result["result"]
        except urllib.error.HTTPError as exc:
            if exc.code != 429 or attempt == 5:
                raise
            retry_after = exc.headers.get("Retry-After")
            delay = min(20, int(retry_after)) if retry_after and retry_after.isdigit() else min(16, 2 ** attempt)
            print(f"RPC rate limit (HTTP 429) for {method}; retry {attempt + 1}/5 in {delay}s.", file=sys.stderr)
            time.sleep(delay)
        except (TimeoutError, urllib.error.URLError) as exc:
            if attempt == 5:
                raise
            delay = min(16, 2 ** attempt)
            print(f"RPC connection issue for {method}; retry {attempt + 1}/5 in {delay}s: {exc}", file=sys.stderr)
            time.sleep(delay)
    raise RuntimeError(f"{method} RPC request exhausted retries")


def read_string(data, offset):
    if offset + 4 > len(data):
        raise ValueError("metadata string length is truncated")
    size = struct.unpack_from("<I", data, offset)[0]
    offset += 4
    if offset + size > len(data):
        raise ValueError("metadata string value is truncated")
    value = data[offset:offset + size].decode("utf-8", errors="replace").rstrip("\x00 ")
    return value, offset + size


def parse_metadata(encoded):
    raw = base64.b64decode(encoded)
    if len(raw) < 1 + 32 + 32:
        raise ValueError("metadata account is too short")
    offset = 0
    key = raw[offset]
    offset += 1
    update_authority = raw[offset:offset + 32].hex()
    offset += 32
    mint = raw[offset:offset + 32].hex()
    offset += 32
    # Solana public keys are base58; compare via the base58 encoder below.
    name, offset = read_string(raw, offset)
    symbol, offset = read_string(raw, offset)
    uri, offset = read_string(raw, offset)
    if offset + 2 > len(raw):
        raise ValueError("metadata seller fee is truncated")
    seller_fee = struct.unpack_from("<H", raw, offset)[0]
    offset += 2
    if offset >= len(raw):
        raise ValueError("metadata creators option is truncated")
    creators_option = raw[offset]
    offset += 1
    if creators_option == 1:
        if offset + 4 > len(raw):
            raise ValueError("metadata creators vector is truncated")
        count = struct.unpack_from("<I", raw, offset)[0]
        offset += 4 + count * 34
    elif creators_option != 0:
        raise ValueError("unknown metadata creators option")
    if offset + 2 > len(raw):
        raise ValueError("metadata mutability fields are truncated")
    primary_sale = raw[offset]
    is_mutable = raw[offset + 1]
    return {
        "key": key,
        "update_authority_bytes": update_authority,
        "mint_bytes": mint,
        "name": name,
        "symbol": symbol,
        "uri": uri,
        "seller_fee_basis_points": seller_fee,
        "primary_sale_happened": bool(primary_sale),
        "is_mutable": bool(is_mutable),
    }


ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
def b58encode(data):
    zeros = len(data) - len(data.lstrip(b"\0"))
    number = int.from_bytes(data, "big")
    encoded = ""
    while number:
        number, rem = divmod(number, 58)
        encoded = ALPHABET[rem] + encoded
    return "1" * zeros + (encoded or ("" if zeros else "1"))


def main():
    mint_result = rpc("getTokenSupply", [MINT, {"commitment": "finalized"}])
    mint_info = mint_result["value"]
    supply = int(mint_info["amount"])
    decimals = int(mint_info["decimals"])

    metadata_result = rpc("getAccountInfo", [METADATA, {"encoding": "base64", "commitment": "finalized"}])
    metadata_account = metadata_result["value"]
    if metadata_account is None:
        raise RuntimeError("Metaplex metadata account not found")
    if metadata_account.get("owner") != METADATA_PROGRAM:
        raise RuntimeError("Metadata account is not owned by the expected Metaplex Token Metadata program")
    parsed = parse_metadata(metadata_account["data"][0])
    update_authority = b58encode(bytes.fromhex(parsed.pop("update_authority_bytes")))
    metadata_mint = b58encode(bytes.fromhex(parsed.pop("mint_bytes")))
    parsed["update_authority"] = update_authority
    parsed["mint"] = metadata_mint

    checks = {
        "mint supply matches 100M at 6 decimals": supply == EXPECTED_SUPPLY and decimals == EXPECTED_DECIMALS,
        "metadata mint matches SFR mint": metadata_mint == MINT,
        "metadata update authority matches documented wallet": update_authority == EXPECTED_UPDATE_AUTHORITY,
    }
    print(json.dumps({
        "cluster": "Solana Devnet",
        "commitment": "finalized",
        "mint": MINT,
        "supply_raw": supply,
        "supply_sfr": supply / (10 ** decimals),
        "decimals": decimals,
        "metadata": {**parsed, "update_authority": update_authority, "mint": metadata_mint},
        "metadata_checks": {**checks, "metadata_is_mutable": parsed["is_mutable"]},
        "stage": "metadata checks complete; retrieving largest token accounts"
    }, indent=2), flush=True)

    try:
        largest = rpc("getTokenLargestAccounts", [MINT, {"commitment": "finalized"}])["value"]
        addresses = [entry["address"] for entry in largest]
        accounts = rpc("getMultipleAccounts", [addresses, {"encoding": "jsonParsed", "commitment": "finalized"}])["value"]
    except urllib.error.HTTPError as exc:
        if exc.code != 429:
            raise
        print(json.dumps({
            "cluster": "Solana Devnet",
            "commitment": "finalized",
            "mint": MINT,
            "supply_sfr": supply / (10 ** decimals),
            "metadata": {**parsed, "update_authority": update_authority, "mint": metadata_mint},
            "metadata_checks": {**checks, "metadata_is_mutable": parsed["is_mutable"]},
            "holder_snapshot_status": "unavailable: public RPC rate limited (HTTP 429)",
            "largest_token_accounts": None,
            "scope_note": "Metadata checks completed. Holder distribution was not verified because the public Devnet RPC rate-limited the largest-account request."
        }, indent=2))
        for name, passed in checks.items():
            print(f"{'PASS' if passed else 'FAIL'}: {name}")
        print("WARNING: holder snapshot unavailable due to public RPC rate limit; no holder-distribution conclusion is made.")
        if any(not passed for passed in checks.values()):
            raise SystemExit("Metadata verification failed.")
        raise SystemExit(0)
    holders = []
    for entry, account in zip(largest, accounts):
        if account is None:
            continue
        if account.get("owner") != TOKEN_PROGRAM:
            raise RuntimeError(f"Token account {entry['address']} has an unexpected owner program")
        info = account["data"]["parsed"]["info"]
        amount = int(info["tokenAmount"]["amount"])
        holders.append({
            "token_account": entry["address"],
            "wallet_owner": info.get("owner"),
            "amount_raw": amount,
            "share_of_supply_percent": round(amount * 100 / supply, 6) if supply else None,
        })

    top_sum = sum(x["amount_raw"] for x in holders)
    if top_sum > supply:
        raise RuntimeError("Top token-account balances exceed the reported total supply")

    print(json.dumps({
        "cluster": "Solana Devnet",
        "commitment": "finalized",
        "mint": MINT,
        "supply_raw": supply,
        "supply_sfr": supply / (10 ** decimals),
        "decimals": decimals,
        "metadata": parsed,
        "metadata_checks": {**checks, "metadata_is_mutable": parsed["is_mutable"]},
        "largest_token_accounts_returned": len(holders),
        "top_accounts_combined_share_percent": round(top_sum * 100 / supply, 6) if supply else None,
        "largest_accounts": holders,
        "scope_note": "Largest-account snapshot only; not a complete holder census, wallet-cluster analysis, allocation proof, or independent audit."
    }, indent=2))

    failed = [name for name, passed in checks.items() if not passed]
    for name, passed in checks.items():
        print(f"{'PASS' if passed else 'FAIL'}: {name}")
    print(f"INFO: metadata is_mutable = {parsed['is_mutable']}")
    if failed:
        raise SystemExit("Verification failed: " + "; ".join(failed))
    print("SUCCESS: metadata identity and largest-account snapshot completed.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        raise
