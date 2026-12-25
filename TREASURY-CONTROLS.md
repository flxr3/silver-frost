# Treasury Controls (Proposed)

**Status: design proposal only. No project treasury, multisig, Mainnet treasury wallet, or spending program is represented as established by this document.**

## 1. Purpose and principles

Any future Silver Frost treasury should protect community assets, make decisions reviewable, and prevent a single person or compromised key from silently moving funds. Controls must be implemented and independently tested before funds are deposited.

## 2. Wallet architecture

Before a Mainnet launch or receipt of valuable assets:
- Use a reputable Solana multisig product with a published signer threshold (for example, 2-of-3 or 3-of-5 selected after operational review).
- Keep signers independent; do not place all signers or recovery material on one device or with one person.
- Use hardware wallets where practical and verify every transaction on the device screen.
- Never share seed phrases or private keys with the project, community members, support accounts, or ChatGPT.
- Keep a separately documented, tested recovery procedure; never store recovery phrases in the repository or public documents.
- Separate treasury, operational, distribution and personal wallets. Do not mix personal funds with project assets.

A multisig is not a substitute for secure signer devices, clear approvals, or transaction review.

## 3. Approval and spending controls

A future treasury charter should define:
- signer identities or public keys and threshold;
- who may propose, review and approve transactions;
- approved spending categories and per-transaction limits;
- a documented budget and periodic reconciliation;
- conflict-of-interest disclosures and recusal rules;
- emergency pause and key-rotation procedures, if supported;
- required public reporting and record retention.

No signer should approve their own reimbursement alone. Large or unusual transfers should receive independent review and a public explanation before execution, except where immediate security response makes advance notice unsafe.

## 4. Public reporting

If a treasury is created, publish its verified address and network through official channels. Maintain a public ledger with date, transaction signature, asset, amount, purpose, approval reference and resulting balance. Publish periodic summaries and reconcile them to on-chain activity. Redact personal or security-sensitive information where necessary, while preserving transaction-level verifiability.

Never describe proposed allocations as treasury balances. The current token allocation remains a proposal and no actual wallet distribution is established by this document.

## 5. Founder and team allocation

The proposed 10% founder allocation must not be described as vested, locked, escrowed or subject to a binding vesting schedule unless enforceable terms and verifiable on-chain controls actually exist. Before any Mainnet issuance, publish the amount, recipient wallet, vesting schedule, cliff, release cadence, lock mechanism and any exceptions. Independent review is recommended.

## 6. Operational security

- Use unique hardware-backed authentication for repository and service accounts.
- Restrict access to the minimum required people.
- Review signer and administrator access periodically.
- Test procedures with valueless Devnet assets before handling valuable assets.
- Publish a security contact and responsible-disclosure process.
- Treat unsolicited support messages, fake claim sites and requests to connect wallets as hostile until verified.

## 7. Conditions before activation

Treasury controls must be reviewed by qualified security and legal professionals, documented in a final charter, tested on Devnet, and explicitly approved before activation. No wallet creation, key generation, asset transfer, paid service, Mainnet deployment or spending is authorized by this draft.

This document is operational planning, not legal, tax or investment advice.