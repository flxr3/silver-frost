# Devnet On-Chain Verification Checklist

This checklist records what should be independently checked for the Silver Frost Devnet mint. It is a verification guide, not an audit or certification.

## Mint to inspect

- Network: Solana Devnet
- Mint: 4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe
- Expected name: Silver Frost
- Expected symbol: SFR
- Expected decimals: 6
- Expected total supply: 100,000,000 SFR

[Open the mint on Solana Explorer (Devnet)](https://explorer.solana.com/address/4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe?cluster=devnet)

## Checks to record

- [ ] Confirm the Explorer cluster is Devnet, not Mainnet.
- [ ] Confirm the mint address exactly matches the address above.
- [ ] Confirm the token program that owns the mint account.
- [ ] Confirm decimals are 6.
- [ ] Confirm raw supply and UI supply correspond to 100,000,000 SFR.
- [ ] Confirm mint authority is absent (None) if fixed supply is being claimed.
- [ ] Confirm freeze authority is absent (None) if no-freeze is being claimed.
- [ ] Inspect metadata name, symbol, URI and image.
- [ ] Record the metadata update authority and whether metadata is mutable.
- [ ] Check the creation transaction and any later authority-change transactions.
- [ ] Save dated Explorer links or screenshots of the verified fields.

## Important distinction: mint authorities vs metadata authority

Mint authority controls whether additional tokens can be created. If it is permanently set to None, the mint's supply cannot be increased through the ordinary Token Program mint-authority path.

Freeze authority controls whether token accounts for the mint can be frozen. If it is set to None, that freeze function is disabled for the mint.

Metadata update authority is a separate permission. It may still be able to change token name, symbol, URI or other metadata, depending on the metadata program and account configuration. Do not describe metadata as immutable while an update authority remains active.

Solana's documentation explains [mint and freeze authority roles](https://solana.com/developers/docs/tokens), [authority changes and revocation](https://solana.com/developers/docs/tokens/basics/set-authority), and [metadata update authority](https://solana.com/developers/docs/tokens/extensions/metadata).

## How to verify

Use Solana Explorer with the Devnet cluster selected, or a trusted Solana RPC/CLI workflow that explicitly targets Devnet. Read-only inspection does not require sharing a recovery phrase or private key. Never paste a seed phrase, private key or password into a website, chat, support message or verification tool.

A successful mint-creation transaction alone does not prove the current authority settings. Inspect the current mint account state and the relevant authority-change transactions. If any field cannot be verified, report it as unverified rather than assuming it is correct.

## Scope

This checklist does not establish Mainnet status, market value, liquidity, exchange support, audit status, legal compliance, holder distribution or project ownership of any wallet. The current documented SFR mint is Devnet-only and has no monetary value.
