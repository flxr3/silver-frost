# Metadata and Holder Snapshot

**Network:** Solana Devnet  
**Mint:** `4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe`  
**Metadata account:** `Dp3G5Ho9YjnexkHvPabgqEupHaWPCbg4b8D6MM64cMvm`

## What the automated check does

The read-only workflow queries finalized Devnet RPC for:
- the mint's reported supply and decimals;
- the Metaplex metadata account owner and mint association;
- the metadata update authority and mutability flag; and
- up to 20 largest token accounts, their token-account addresses, parsed wallet owners and shares of the reported supply.

The documented metadata update authority is `5YqFgwq43PkX1mgWWBYjfDpsK1UvuarQF9mfvD8pzQ6x`. Metadata mutability is expected to remain enabled at this stage. This means metadata is not immutable even though mint and freeze authorities are absent.

## Important limitations

- `getTokenLargestAccounts` returns only the largest token accounts, not every token account or every beneficial owner.
- One person or entity may control multiple wallets; a token account's owner field does not prove real-world identity or project control.
- The largest-account snapshot is not proof that proposed allocations have been distributed, reserved, locked or vested.
- This is not a security audit, legal review, market assessment or Mainnet verification.
- No private key, wallet connection, signing, transaction, transfer or authority change is used.

## Automation

[Metadata and holder snapshot workflow](https://github.com/flxr3/silver-frost/actions/workflows/devnet-metadata-holders.yml)

The workflow can be run manually and is scheduled weekly. Its logs contain public on-chain addresses and balances. Treat the output as a dated snapshot, not a permanent statement.


## Observed Devnet result — 2026-12-25

A finalized Devnet RPC run successfully decoded the Metaplex metadata account and confirmed:
- name: Silver Frost;
- symbol: SFR;
- metadata mint matches the documented SFR mint;
- update authority matches `5YqFgwq43PkX1mgWWBYjfDpsK1UvuarQF9mfvD8pzQ6x`;
- `is_mutable = true`;
- reported mint supply: 100,000,000 SFR at 6 decimals.

The same run could not retrieve the largest token accounts because the public Devnet RPC returned HTTP 429 rate limits, including after retries. Therefore **holder distribution remains unverified**. The workflow was adjusted to report this as a partial result rather than treating a metadata success as a completed holder audit. See [audit workflow history](https://github.com/flxr3/silver-frost/actions/workflows/devnet-metadata-holders.yml).
