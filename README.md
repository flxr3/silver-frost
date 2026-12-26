# Silver Frost (SFR)

[![Devnet mint verification](https://github.com/flxr3/silver-frost/actions/workflows/devnet-verify.yml/badge.svg)](https://github.com/flxr3/silver-frost/actions/workflows/devnet-verify.yml)

Official public project repository and website for Silver Frost.

- Website: https://flxr3.github.io/silver-frost/
- Paper-trading simulator (virtual balances only): https://flxr3.github.io/silver-frost/paper-trading.html
- Devnet pool setup interface (wallet signature required; no pool exists yet): https://flxr3.github.io/silver-frost/pool-creator/
- [Pool creator source and setup notes](POOL-CREATOR-README.md)
- X: https://x.com/SilverFrostSFR
- Network: Solana Devnet only
- Devnet mint: `4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe`
- Supply recorded for the Devnet mint: 100,000,000 SFR
- Decimals: 6

## Current status

The automated read-only Solana Devnet RPC verification workflow has passed. It checks the live mint account's type, supply, decimals, initialization state, mint authority and freeze authority. The badge above reflects the workflow's latest run; see [verification run history](https://github.com/flxr3/silver-frost/actions/workflows/devnet-verify.yml).

Silver Frost is an early-stage community-token project concept. The token currently referenced by this repository is a **Devnet testing token**. It is not a Mainnet asset, is not offered for sale, and has no monetary value. There is no official Mainnet mint, Raydium pool, exchange listing, public sale, or guaranteed utility. A Devnet Raydium CPMM pool setup interface is published for testing, but no pool transaction has been signed or confirmed.

The 100 million allocation is a proposal only. It is not evidence that balances have been distributed to the proposed categories or that wallets are controlled by the project.

## Documents

- [Project overview](WHITEPAPER.md)
- [Mainnet readiness and zero-budget preparation](MAINNET-READINESS.md)
- [Community distribution policy (draft; no campaign active)](COMMUNITY-DISTRIBUTION-POLICY.md)
- [Treasury controls (proposed; not activated)](TREASURY-CONTROLS.md)
- [Incident response plan (proposed)](INCIDENT-RESPONSE.md)
- [Privacy and data-minimization notice](PRIVACY.md)
- [Tokenomics and proposed allocation](TOKENOMICS.md)
- [Mainnet and liquidity readiness plan](LAUNCH-PLAN.md)
- [Risk and safety disclosure](RISK-DISCLOSURE.md)
- [Security reporting policy](SECURITY.md)
- [Metadata and largest-holder snapshot (automated, partial)](METADATA-HOLDERS.md)
- [Ready-to-use social updates](SOCIAL-POSTS.md)
- [Community guidelines](COMMUNITY-GUIDELINES.md)
- [Staged project roadmap](ROADMAP.md)
- [Devnet on-chain verification checklist](DEVNET-VERIFICATION.md)
- [Devnet pool monitor setup and verification limits](DEVNET-POOL-MONITOR.md)
- [Project changelog](CHANGELOG.md)
- [Devnet on-chain status snapshot](ONCHAIN-STATUS.md)
- [How to verify SFR on Devnet](VERIFYING.md)
- [Read-only mint verification script](scripts/verify-devnet.sh)
- [Read-only metadata and holder snapshot script](scripts/audit-devnet-metadata-holders.py)

## Important

A Devnet mint cannot be upgraded or moved to Mainnet. Any future Mainnet launch would be a separate token mint and would need its own public address, authority configuration, supply verification, legal review and liquidity plan. No Mainnet deployment or spending is authorized by this repository.

Never share a wallet recovery phrase or private key. Verify addresses from the official project channels and on Solana Explorer.
