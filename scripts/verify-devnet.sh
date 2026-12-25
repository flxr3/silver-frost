#!/usr/bin/env bash
# Read-only Silver Frost Devnet mint verification.
# Requirements: curl and jq. No wallet, keypair, seed phrase or signing required.
set -euo pipefail

MINT="4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe"
RPC_URL="https://api.devnet.solana.com"
EXPECTED_OWNER="TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"

payload="$(jq -cn --arg mint "$MINT" '{jsonrpc:"2.0",id:1,method:"getAccountInfo",params:[$mint,{encoding:"jsonParsed",commitment:"finalized"}]}')"
response="$(curl --silent --show-error --fail \
  -H 'Content-Type: application/json' \
  --data-binary "$payload" \
  "$RPC_URL")"

if ! echo "$response" | jq -e '.result.value != null' >/dev/null; then
  echo "ERROR: Mint account was not found on Devnet or RPC returned no account."
  echo "$response" | jq .
  exit 1
fi

echo "Silver Frost (SFR) — Devnet mint verification"
echo "Mint: $MINT"
echo "Cluster: Solana Devnet"
echo
echo "$response" | jq -r '
  .result.value as $account |
  $account.data.parsed.info as $mint |
  "RPC slot: \\(.result.context.slot)",
  "Account owner/program: \\($account.owner)",
  "Account data size: \\($account.space) bytes",
  "Account type: \\($account.data.parsed.type)",
  "Initialized: \\($mint.isInitialized)",
  "Supply (base units): \\($mint.supply)",
  "Decimals: \\($mint.decimals)",
  "Supply (SFR): \\(($mint.supply | tonumber) / (pow(10; $mint.decimals)))",
  "Mint authority: \\($mint.mintAuthority // "None")",
  "Freeze authority: \\($mint.freezeAuthority // "None")"
'

owner="$(echo "$response" | jq -r '.result.value.owner')"
account_type="$(echo "$response" | jq -r '.result.value.data.parsed.type // "Unknown"')"
mint_authority="$(echo "$response" | jq -r '.result.value.data.parsed.info.mintAuthority // "None"')"
freeze_authority="$(echo "$response" | jq -r '.result.value.data.parsed.info.freezeAuthority // "None"')"
decimals="$(echo "$response" | jq -r '.result.value.data.parsed.info.decimals')"
supply="$(echo "$response" | jq -r '.result.value.data.parsed.info.supply')"
initialized="$(echo "$response" | jq -r '.result.value.data.parsed.info.isInitialized')"

echo
if [[ "$account_type" == "mint" && "$owner" == "$EXPECTED_OWNER" && "$initialized" == "true" && "$mint_authority" == "None" && "$freeze_authority" == "None" && "$decimals" == "6" && "$supply" == "100000000000000" ]]; then
  echo "RESULT: PASS — current RPC values match the documented mint expectations."
else
  echo "RESULT: FAIL — one or more values differ from the documented expectations. Review the output; do not assume the configuration is correct."
  exit 1
fi

echo "Note: This checks the mint account only. Metadata authority/mutability and holder balances are separate checks."
