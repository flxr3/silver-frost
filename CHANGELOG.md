# Silver Frost Changelog

This file records public project-documentation changes. It is not an on-chain transaction ledger and does not imply that proposed token allocations have been distributed.

## 2026-12-25

### Project documentation
- Published the project overview, tokenomics proposal, launch-readiness plan and risk disclosure.
- Added a security reporting policy and wallet-safety guidance.
- Added community guidelines for respectful participation and scam prevention.
- Added a staged roadmap that clearly marks Mainnet and liquidity work as unapproved and unscheduled.
- Added a Devnet on-chain verification checklist.
- Added social post templates for accurate project updates.

### Website
- Added project-document links and social-sharing metadata.
- Clarified that the current SFR mint is on Solana Devnet only.
- Clarified that the 100 million allocation is a proposal, not proof of wallet distribution.
- Clarified that metadata remains mutable and is separate from mint and freeze authority settings.
- Updated the roadmap section to distinguish Devnet foundation work from future, unapproved stages.

- Published a dated Devnet mint-account decoding snapshot, explicitly distinguishing decoded historical data from a live RPC check.

- Added a read-only Devnet RPC verification script and instructions; it does not connect to a wallet or sign transactions.

## Current status

- Network: Solana Devnet
- Mint: `4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe`
- Recorded supply: 100,000,000 SFR
- Decimals: 6
- Mainnet mint: none announced
- Liquidity pool: none announced
- Public sale: none announced
- Allocation: proposal only
- Budget: $0; no spending authorized

For on-chain verification, use the [Devnet verification checklist](DEVNET-VERIFICATION.md) and verify the current account state directly on Solana Explorer. Do not treat this changelog as proof of authority settings, holder balances, audit status or deployment status.


## 2026-12-25 — Live Devnet RPC verification

- Added a read-only automated Solana Devnet RPC workflow and confirmed a successful finalized account check.
- Verified mint account type, 100,000,000 SFR supply, 6 decimals, initialized state, and absent mint/freeze authorities.
- Published the verification result and workflow-history link in the project status documentation and website.
- No Mainnet deployment, liquidity pool, public sale, or token transfer was performed.


## 2026-12-25 — Mainnet readiness preparation

- Added MAINNET-READINESS.md with a zero-budget preparation plan, proposed distribution disclosure requirements, liquidity cost reality, and explicit approval gates.
- Updated the launch plan and roadmap to mark the successful finalized Devnet RPC verification complete.
- No Mainnet mint, liquidity pool, token transfer, or paid service was created or authorized.


## 2026-12-25 — Distribution and treasury safeguards

- Added a draft community distribution policy that prohibits paid claims and promises, requires published rules and sets fairness, privacy and approval gates.
- Added a proposed treasury-control framework covering multisig design, role separation, spending approvals, public reporting and founder-allocation disclosure.
- Both documents are planning proposals only; no distribution campaign, treasury, wallet, Mainnet activity or spending was activated.


## 2026-12-25 — Verification script hardening

- Hardened the local read-only verifier to check the mint account type, classic SPL Token Program owner, initialization state, supply, decimals, mint authority and freeze authority.
- Changed the local verifier to exit unsuccessfully when any expected value differs, rather than only printing a warning.
- Updated the GitHub Actions workflow to check the token program owner and run when the verifier script changes.
- These are verification-only changes; no wallet connection, signing, token transfer or on-chain modification was performed.


### Security, privacy and trust
- Added an incident response procedure for suspected compromise, impersonation and scam activity.
- Added a privacy and data-minimization notice explaining the current informational website and requiring a separate review before any future data collection.
- Linked both documents from the public README and website resources.


## 2026-12-25 — Metadata and largest-holder review

- Added a read-only Devnet audit for the Metaplex metadata account, update authority, mutability flag, and up to 20 largest token accounts.
- Documented the limits of largest-account data: it is not a complete holder census or proof of beneficial ownership or allocation.
- Added a weekly/manual GitHub Actions workflow; no wallet signatures, token transfers, or authority changes are performed.


## 2026-12-25 — Separate metadata and holder outcomes

- Recorded the successful finalized-RPC metadata decode: SFR name/symbol/mint association, documented update authority, and mutable metadata flag.
- Recorded that the public Devnet RPC rate-limited largest-token-account requests; holder distribution remains unverified.
- Updated the audit script to report metadata results separately and explicitly mark a rate-limited holder snapshot unavailable.
