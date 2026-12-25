#!/usr/bin/env python3
"""Read-only Devnet balance check for the Silver Frost wallet. Never signs or sends transactions."""
import json
import os
import sys
import time
import urllib.error
import urllib.request

RPC_URL = os.getenv("RPC_URL", "https://api.devnet.solana.com")
WALLET = os.getenv("WALLET_ADDRESS", "5YqFgwq43PkX1mgWWBYjfDpsK1UvuarQF9mfvD8pzQ6x")
MINT = os.getenv("SFR_MINT", "4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe")
RAYDIUM_PROGRAMS = {
    "Raydium CPMM (Devnet)": "DRaycpLY18LhpbydsBWbVJtxpNv9oXPgjRSfpF2bWpYb",
    "Raydium CLMM (Devnet)": "DRayAUgENGQBKVaX8owNhgzkEDyoHTGVEGHVJT1E9pfH",
}\nRAYDIUM_PROGRAMS = {\n    "Raydium CPMM (Devnet)": "DRaycpLY18LhpbydsBWbVJtxpNv9oXPgjRSfpF2bWpYb",\n    "Raydium CLMM (Devnet)": "DRayAUgENGQBKVaX8owNhgzkEDyoHTGVEGHVJT1E9pfH",\n}

def rpc(method, params):
    body = json.dumps({"jsonrpc": "2.0", "id": 1, "method": method, "params": params}).encode()
    req = urllib.request.Request(RPC_URL, data=body, headers={"Content-Type": "application/json"}, method="POST")
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=20) as response:
                result = json.load(response)
            if "error" in result:
                raise RuntimeError(result["error"])
            return result["result"]
        except urllib.error.HTTPError as exc:
            if exc.code == 429 and attempt < 3:
                time.sleep(2 ** attempt)
                continue
            raise
    raise RuntimeError("RPC retries exhausted")

def main():
    sol = rpc("getBalance", [WALLET, {"commitment": "finalized"}])
    tokens = rpc("getTokenAccountsByOwner", [WALLET, {"mint": MINT}, {"encoding": "jsonParsed", "commitment": "finalized"}])
    sol_lamports = sol["value"]
    accounts = []
    total_raw = 0
    for item in tokens["value"]:
        info = item["account"]["data"]["parsed"]["info"]
        amount = info["tokenAmount"]
        raw = int(amount["amount"])
        total_raw += raw
        accounts.append({"token_account": item["pubkey"], "raw_amount": str(raw), "ui_amount": amount.get("uiAmountString")})
    program_checks = {}
    for name, address in RAYDIUM_PROGRAMS.items():
        account = rpc("getAccountInfo", [address, {"encoding": "base64", "commitment": "finalized"}])
        value = account.get("value")
        program_checks[name] = {"program_id": address, "account_exists": value is not None, "executable": bool(value and value.get("executable")), "owner": value.get("owner") if value else None}
    result = {
        "cluster": "Solana Devnet",
        "raydium_devnet_programs": program_checks,
        "wallet": WALLET,
        "sfr_mint": MINT,
        "rpc_slot_sol": sol.get("context", {}).get("slot"),
        "sol_balance": sol_lamports / 1_000_000_000,
        "sfr_balance": total_raw / 1_000_000,
        "sfr_raw_amount": str(total_raw),
        "sfr_token_accounts": accounts,
        "pool_readiness_note": "Read-only balance snapshot only. A pool still requires a compatible Devnet AMM program, sufficient test SOL for account/network costs, SFR and a second Devnet asset for initial liquidity, plus a wallet-signed transaction."
    }
    print(json.dumps(result, indent=2))
    print("READ ONLY: no transaction was created, signed, or sent.")

if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"Devnet balance check unavailable: {exc}", file=sys.stderr)
        sys.exit(1)
