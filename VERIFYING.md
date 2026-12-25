# How to Verify Silver Frost on Devnet

The repository includes a read-only script that asks Solana's official Devnet RPC for the current mint account state.

## What it checks

- The mint account exists on Devnet.
- The current account owner/program and account data size.
- The account is owned by the classic SPL Token Program.
- Initialization state, raw supply and decimals.
- Current mint authority and freeze authority.
- Whether those values match the documented expectations.

The script does not connect to a wallet, request secrets, sign transactions, send tokens or change account settings.

## Run the script

Requirements: a computer with Bash, `curl` and `jq`.

1. Open the repository: https://github.com/flxr3/silver-frost
2. Download `scripts/verify-devnet.sh`.
3. Open a terminal in the downloaded folder.
4. Run:

```bash
chmod +x scripts/verify-devnet.sh
./scripts/verify-devnet.sh
```

The script queries `https://api.devnet.solana.com` using `getAccountInfo`, `jsonParsed` encoding and `finalized` commitment. Solana's official RPC documentation describes this method and its response fields: https://solana.com/developers/docs/rpc/http/getaccountinfo

## Expected values

- Supply: 100,000,000,000,000 base units
- Decimals: 6
- Human-readable supply: 100,000,000 SFR
- Mint authority: None
- Freeze authority: None

The script exits with a failure status if the account type, token program owner, initialization state, supply, decimals or either authority differs from the expected values. If it fails, stop and investigate. Do not change token settings to force a match. RPC services can rate-limit requests or be temporarily unavailable; an RPC error is not evidence that the mint is invalid.

## Scope and safety

This is a read-only mint-account check. It does not verify the metadata account, metadata update authority, token holder distribution, wallet ownership, market value, liquidity, audit status or legal compliance. Those require separate checks.

Never enter a seed phrase, private key or wallet password into a verification script or website. Do not paste secrets into support chats or GitHub issues.
