# Silver Frost — Mainnet and Liquidity Readiness Plan

**Current decision: no Mainnet deployment and no spending.**  
**Current budget: $0.**  
This is a preparation checklist, not authorization to transact.

## Stage 0 — Current Devnet project

- [x] Create a Silver Frost Devnet mint.
- [x] Publish a project website and X profile.
- [x] Publish the Devnet mint and creation transaction links.
- [x] Clearly disclose that Devnet tokens have no monetary value.
- [x] Label the proposed allocation as a proposal, not actual distribution.
- [x] Independently verify the current mint account and both authority states using a finalized Solana Devnet JSON-RPC request; all six workflow assertions passed on 2026-12-25. [View successful run](https://github.com/flxr3/silver-frost/actions/runs/51815462153).
- [ ] Confirm the metadata update authority and whether metadata mutability remains enabled.
- [ ] Publish a wallet-address schedule only after each address and its control are independently verified.

## Stage 1 — Design before Mainnet

A detailed no-spend preparation checklist is available in [MAINNET-READINESS.md](MAINNET-READINESS.md). Work in this stage is documentation and planning only; it does not authorize a deployment or transaction.

- [ ] Decide whether a Mainnet token is actually appropriate after legal and technical review.
- [ ] Obtain qualified legal advice on token distribution, marketing, consumer protection, sanctions, tax and any applicable securities or commodities rules.
- [ ] Decide the exact Mainnet token program and inspect every enabled extension. Do not assume a Devnet mint can be copied or converted.
- [ ] Finalize the Mainnet supply and decimals.
- [ ] Finalize distribution amounts and identify each destination wallet.
- [ ] Decide whether treasury and community funds need multisig custody and/or audited vesting contracts.
- [ ] Define who can update metadata and whether metadata mutability should be permanently disabled.
- [ ] Commission an independent technical review of the mint, token program configuration, distribution contracts and any website integration.
- [ ] Publish the complete Mainnet plan and risk disclosures before asking anyone to participate.

## Stage 2 — Mainnet deployment (not authorized)

Only after explicit project-owner approval, adequate funding, and completion of Stage 1:

- [ ] Create a new Mainnet mint; this is separate from the existing Devnet mint.
- [ ] Verify the mint address, supply, decimals, token program, authorities and metadata directly on Mainnet.
- [ ] Execute and verify distribution transactions against the published allocation plan.
- [ ] Confirm treasury controls and any vesting locks on-chain.
- [ ] Publish the verified Mainnet mint and transaction records.
- [ ] Do not describe the token as tradable until a functioning market actually exists.

## Stage 3 — Raydium liquidity (not authorized)

Raydium's current documentation says a CPMM pool needs both token deposits and SOL for pool creation and account rent. The documented CPMM pool-creation fee is 0.15 SOL, separate from rent and network fees. The initial token/SOL deposit ratio establishes the starting pool price. These are costs and risks, not optional details.

- [ ] Select a pool type only after understanding its fee structure and liquidity mechanics.
- [ ] Calculate and publicly explain the initial price implied by the two deposits.
- [ ] Decide how much SFR and SOL can genuinely be committed as liquidity.
- [ ] Understand that liquidity is at risk, pool prices move, and liquidity providers may experience impermanent loss.
- [ ] Independently verify the Raydium program, mint pair, fee tier, pool parameters and transaction simulation.
- [ ] Obtain explicit approval for every transaction and wallet signature.
- [ ] After creation, publish the pool address and verify it on-chain.

References:
- Raydium CPMM overview: https://docs.raydium.io/products/cpmm
- Raydium CPMM creation walkthrough: https://docs.raydium.io/user-flows/create-cpmm-pool
- Raydium protocol fees: https://docs.raydium.io/ray/protocol-fees
- Raydium fee comparison: https://docs.raydium.io/reference/fee-comparison

## Stage 4 — Ongoing operations

- [ ] Publish changes to project status promptly.
- [ ] Maintain official links and warn about impersonators.
- [ ] Publish treasury movements and material governance decisions.
- [ ] Never promise price appreciation, guaranteed liquidity, profits or exchange listings.
- [ ] Maintain a clear incident-response and key-compromise plan.

## Non-negotiable safety controls

- Never request or share a recovery phrase or private key.
- Never use Devnet SOL faucets or Devnet balances as if they were real Mainnet funds.
- Never sign a transaction that has not been reviewed and understood.
- Never deploy Mainnet, seed a pool, transfer tokens, revoke authorities, or spend funds without explicit approval.
- Never claim an audit, legal clearance, listing, partnership or utility exists unless it is independently documented.

**Current state:** Stage 0 preparation. Mainnet and Raydium actions are not authorized and cannot be completed on a $0 budget.


## Budget reality at $0

A $0 budget is sufficient for documentation, community education, public repository maintenance and read-only Devnet checks using available free resources. It is not sufficient to fund a responsible Mainnet token deployment and a real liquidity pool. Pool creation requires funded accounts, network fees and token/SOL liquidity. Raydium's current published CPMM fee is 0.15 SOL plus rent and network fees; the initial token/SOL deposit is additional. CLMM has no separate Raydium pool creation fee in the current fee table, but account rent, network fees and liquidity/position funding still apply. Re-check official fee documentation before any future decision.
