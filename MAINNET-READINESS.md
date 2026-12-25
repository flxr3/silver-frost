# Silver Frost — Mainnet Readiness and Zero-Budget Preparation

**Current status:** Devnet only. Mainnet is not launched, funded, approved or scheduled.  
**Current preparation budget:** $0.  
**Purpose:** Organize the work that can safely be completed without spending money or signing transactions.

## 1. Verified starting point

The current Devnet mint is:

`4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe`

A finalized, read-only Solana Devnet RPC check completed successfully on 2026-12-25. The result reported:

| Field | Result |
|---|---|
| Account type | Mint |
| Token program | Classic SPL Token Program |
| Supply | 100,000,000 SFR |
| Decimals | 6 |
| Mint authority | None |
| Freeze authority | None |
| Initialized | Yes |

[Successful automated verification run](https://github.com/flxr3/silver-frost/actions/runs/51815462153) · [Workflow history](https://github.com/flxr3/silver-frost/actions/workflows/devnet-verify.yml)

This confirms the mint account fields at the time of that RPC request. It does not establish token-holder distribution, metadata immutability, market value, legal status, audit status or liquidity.

## 2. Work that can be done for $0

- Keep the public website, repository, disclosures and changelog accurate.
- Keep the scheduled read-only Devnet verification workflow enabled.
- Publish the mint address and transaction links with the Devnet cluster clearly identified.
- Gather voluntary community feedback without accepting money, promising returns or implying a sale.
- Draft an allocation policy and explain that the current 50/20/15/10/5 split is only a proposal.
- Draft wallet-security, incident-response and impersonation-reporting procedures.
- Compare possible custody and vesting designs on paper; do not deploy contracts.
- Prepare a plain-language description of the proposed token purpose and any utility only if it is genuinely defined and deliverable.

## 3. Decisions that must be resolved before a Mainnet mint

- Obtain qualified legal and tax advice on token structure, distribution, promotion, consumer disclosures and relevant jurisdictions.
- Decide whether a public token is appropriate at all.
- Choose the token program and inspect every feature or extension. Do not assume the existing Devnet mint's settings automatically define a future Mainnet mint.
- Finalize total supply, decimals, distribution amounts and whether any allocation is vested, locked, reserved or immediately transferable.
- Decide custody: individual wallets, multisig governance, and recovery/continuity arrangements.
- Decide whether metadata should remain mutable or be made immutable, and identify who would control it.
- Obtain an independent technical/security review of the exact configuration and any distribution or vesting contracts.
- Publish the final plan and risks before any distribution.

No legal, tax or security clearance is claimed by this checklist.

## 4. Distribution policy — draft principles

The proposed allocation in TOKENOMICS.md remains unimplemented and unverified:

- Public distribution: 50% (50,000,000 SFR)
- Community rewards: 20% (20,000,000 SFR)
- Development treasury: 15% (15,000,000 SFR)
- Founder: 10% (10,000,000 SFR)
- Partnerships: 5% (5,000,000 SFR)

Before any Mainnet distribution, publish for each allocation: purpose, exact quantity, destination address, who controls it, transfer restrictions (if any), vesting/lock terms (if any), and proof of execution. Do not describe a category as locked, vested, reserved or distributed until the corresponding on-chain evidence exists. Do not promise that a public allocation will be free, an airdrop, or available to everyone unless eligibility and mechanics are fully defined.

## 5. Liquidity and cost reality

A real market requires a funded pool containing both SFR and a paired asset such as SOL. A displayed token price is not proof of liquidity or an executable sale.

Raydium's current published fee comparison lists a 0.15 SOL creation fee for CPMM and AMM v4 pools, separate from account rent and network fees. Its CLMM listing has no separate Raydium pool creation fee, but rent, network fees and the initial liquidity/position funding still apply. Pool seed liquidity is additional to creation costs. Fees can change; re-check the official documentation before making any decision.

- [Raydium protocol fees](https://docs.raydium.io/ray/protocol-fees)
- [Raydium fee comparison](https://docs.raydium.io/reference/fee-comparison)
- [Raydium CPMM overview](https://docs.raydium.io/products/cpmm)

At a $0 budget, no genuine Mainnet liquidity pool can responsibly be promised or created. Do not use borrowed money, solicit community deposits, or imply that a third party will fund liquidity.

## 6. Explicit approval gates

Nothing in this document authorizes any of the following:

- Buying or acquiring SOL or any other asset.
- Creating a Mainnet mint or transferring tokens.
- Changing or revoking any authority.
- Creating a Raydium pool or depositing liquidity.
- Paying for audits, legal services, hosting, listings or promotions.
- Accepting public funds, running a presale, or promising returns.

Each such step requires a separate, informed decision and explicit approval. Never share a recovery phrase or private key.

## 7. Go/no-go checklist

A future Mainnet proposal should remain **NO-GO** until every relevant item is supported by evidence:

- [ ] Legal and tax review completed by qualified professionals.
- [ ] Token design and all program features independently reviewed.
- [ ] Supply, allocations, destination wallets and custody controls published.
- [ ] Vesting/lock terms implemented and independently verified, if promised.
- [ ] Metadata authority and mutability decision disclosed.
- [ ] Security review completed and material issues addressed.
- [ ] Full deployment, transaction, rent and ongoing operations budget funded.
- [ ] Liquidity amount, paired asset, initial price calculation and pool risks disclosed.
- [ ] Exact Mainnet deployment and liquidity transactions explicitly approved.
- [ ] Public documentation and scam warnings updated.

**Current decision: NO-GO for Mainnet and liquidity. Continue free documentation, transparency and Devnet testing only.**
