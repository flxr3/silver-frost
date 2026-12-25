# Incident Response Plan

**Status:** Proposed operating procedure. No staffed security team or response-time guarantee exists.

## Purpose
This document describes a cautious response to suspected website compromise, fake token claims, wallet-drainer links, impersonation, leaked credentials, or incorrect public project information.

## Immediate priorities
1. Protect people first. Publish a short warning on the official website and project social account if a credible scam or compromise is confirmed.
2. Do not ask anyone to share a seed phrase, private key, password, one-time code, or remote-access session.
3. Preserve evidence: URLs, timestamps, transaction signatures, screenshots, affected commit IDs, and relevant public account addresses. Redact personal information and secrets.
4. Pause affected project communications and do not publish replacement wallet addresses until independently checked.
5. If a project-controlled account is compromised, use the provider's official recovery process from a clean device. Rotate credentials and enable multifactor authentication where available.
6. For a website or repository issue, revert the offending change or disable the affected page only after confirming the safest corrective action.

## On-chain limitations
The current SFR mint is a Devnet test token. Its mint and freeze authorities were verified as absent by the documented read-only RPC check. Those settings cannot be used to reverse transfers or recover tokens. Do not imply that a token transfer can be undone.

## Public incident notice
A notice should state what is known, what is not yet known, which links or addresses are affected, what users should stop doing, and when the next update is expected. Do not speculate about a culprit or claim an incident is resolved before validation.

## Closure
Record the incident summary, affected resources, evidence references, corrective changes, and remaining risks in the repository changelog. Remove secrets and personal data from all public records.

## Escalation
For immediate threats to personal accounts or funds, users should contact the relevant wallet, exchange, hosting provider, or law-enforcement reporting channel directly. Silver Frost is not an emergency response or asset-recovery service.
