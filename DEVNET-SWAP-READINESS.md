# Devnet Swap Readiness

**Status: NOT READY for on-chain swaps.** This document tracks what must be true before Silver Frost (SFR) can be swapped on a Devnet AMM. It does not authorize or perform transactions.

## Current token

- Cluster: Solana Devnet
- Mint: `4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe`
- Supply: 100,000,000 SFR, 6 decimals
- Mint authority: revoked
- Freeze authority: revoked
- The fixed supply cannot be increased. Test liquidity must use SFR already held in a wallet.

## What an actual Devnet swap needs

1. A Devnet AMM deployment that explicitly supports the Devnet cluster and this classic SPL Token mint.
2. A wallet with enough Devnet SOL for network fees and account rent, plus enough SFR and a second Devnet asset to seed the pool.
3. A carefully chosen initial reserve ratio. The ratio establishes the pool's starting price; it is not a fair-value estimate.
4. A wallet owner to review and sign the exact pool-creation transaction.
5. A successful on-chain pool creation, followed by a small test swap and verification of the resulting transactions.

Raydium's current developer guide warns that changing only the cluster setting is insufficient for its CPMM example: Devnet program IDs and fee-account constants must also be selected. Its guide also says Devnet liquidity is sparse and users may need to supply their own test assets. See [Raydium CPMM deployment guide](https://docs.raydium.io/quick-start/deploy-cpmm-pool) and [Raydium quick start](https://docs.raydium.io/quick-start).

## Zero-budget constraint

A Devnet faucet may provide test SOL, but availability and rate limits are not guaranteed. A faucet does not provide SFR or a second quote asset. Pool creation may also require account funding and other costs in Devnet SOL. No real-money spending is required for Devnet testing, but "free" is not guaranteed.

## Read-only wallet balance check

The workflow [Silver Frost Devnet wallet balance check](.github/workflows/devnet-wallet-check.yml) queries only:
- finalized Devnet SOL balance for the documented public wallet;
- SFR token accounts owned by that wallet for the documented mint.

It does not request a private key, connect to a wallet, sign, transfer, mint, create a pool, or execute a swap. Its results are only a balance snapshot and do not prove pool readiness.

## Approval and safety boundary

No pool creation or liquidity deposit is performed automatically. Before any transaction, the wallet owner must inspect the network, program ID, mint addresses, token amounts, initial price, fees, and transaction details in their own wallet. Never share a recovery phrase or private key.

**Mainnet remains out of scope.** Devnet tokens have no real-world value, and a Devnet pool does not create a Mainnet listing or market.


## Latest wallet balance snapshot

A read-only finalized RPC check completed successfully on 2026-12-25:
- Devnet SOL: **0.43679215 SOL**
- SFR held by the documented wallet: **100,000,000 SFR**
- SFR token account: `9PcTqVxApkAqKDdQ5D4da8YiBcRxUwGw4hhb241YT2xY`

[Successful balance-check workflow run](https://github.com/flxr3/silver-frost/actions/runs/51817918712).

This is a point-in-time balance snapshot, not a pool readiness approval. The check did not establish that a suitable Devnet quote-token mint or Raydium Devnet pool program is available, and it did not test a pool-creation transaction. No tokens or SOL were moved.
