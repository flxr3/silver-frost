# Silver Frost — Devnet On-Chain Status Snapshot

**Snapshot date:** 2026-12-25  
**Network:** Solana Devnet  
**Mint:** `4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe`

This page records a decoding of an 82-byte mint-account data payload supplied during the project setup conversation. It is a dated snapshot, not a live RPC query, independent audit, or guarantee that account state has not changed since the payload was captured.

## Decoded mint fields

| Field | Decoded value |
|---|---|
| Mint account data length | 82 bytes |
| Mint authority option | 0 — absent |
| Raw supply | 100,000,000,000,000 base units |
| Decimals | 6 |
| Human-readable supply | 100,000,000 SFR |
| Initialized | Yes |
| Freeze authority option | 0 — absent |

The classic SPL Token Mint account layout stores a mint-authority option, supply, decimals, initialization flag and freeze-authority option. In this payload, both authority option tags decode to zero, which represents no configured authority. The raw supply divided by (10^6) equals 100,000,000 SFR.

## What this means

- **Mint authority absent in this snapshot:** the ordinary SPL Token mint-authority permission is not configured in the decoded account data.
- **Freeze authority absent in this snapshot:** the ordinary SPL Token freeze permission is not configured in the decoded account data.
- **Supply:** the decoded supply is 100 million SFR at six decimals.
- **Metadata is separate:** the token metadata account previously inspected lists the wallet `5YqFgwq43PkX1mgWWBYjfDpsK1UvuarQF9mfvD8pzQ6x` as update authority and marks metadata mutable. This does not restore minting or freezing authority; it means metadata may still be updated.

## Links

- [Open the Devnet mint in Solana Explorer](https://explorer.solana.com/address/4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe?cluster=devnet)
- [Open the mint-creation transaction](https://explorer.solana.com/tx/5VBCfHLu5zQX1CjeBrjzHygoUxmgh6RuhmDxN3Cyt9Wtyux57UbxPGAUQW8NksfLc2GvmPi7Zc1QHJkr3EsTFq5G?cluster=devnet)
- [Solana mint account fields](https://solana.com/developers/docs/tokens)
- [Solana authority revocation documentation](https://solana.com/developers/docs/tokens/basics/set-authority)

## Remaining verification

For a current independent confirmation, query the Devnet RPC using `getAccountInfo` with `jsonParsed` encoding, or inspect the mint on Solana Explorer with Devnet selected. Confirm the current supply, decimals, mint authority and freeze authority. Also inspect the metadata account separately to confirm its current update authority and mutability.

This snapshot does not establish holder distribution, project ownership of wallets, market value, liquidity, exchange support, legal compliance or audit status. The SFR mint remains Devnet-only and Devnet tokens have no monetary value.
