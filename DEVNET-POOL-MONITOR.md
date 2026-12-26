# Silver Frost — Devnet Pool Monitor

The repository includes a read-only GitHub Actions workflow at `.github/workflows/devnet-pool-status.yml`.

## Current state

- The monitor is deployed as code; it does not create a pool or submit transactions.
- The repository variable `SFR_CPMM_POOL_ID` is currently not configured, so the workflow reports that pool monitoring is pending.
- A successful workflow run with no pool ID means the monitor correctly handled the not-yet-created state. It does not mean a pool exists.
- The monitor checks that a configured account exists at finalized Devnet commitment and is owned by the Raydium Devnet CPMM program. It does not decode the pool's mint pair or vault balances, calculate liquidity, or prove that swaps succeed.

## When a pool has actually been created

1. Independently confirm the pool address from the successful Phantom transaction and a Devnet explorer.
2. In the GitHub repository, open **Settings → Secrets and variables → Actions → Variables**.
3. Add a repository variable named `SFR_CPMM_POOL_ID` with the verified pool account address. This is a public address, not a secret.
4. Run **Actions → Silver Frost Devnet CPMM pool status → Run workflow**.
5. Inspect the run output. Stop if the configured account is missing or owned by a different program.
6. Separately verify the SFR mint, wrapped-SOL mint, both vaults, token balances, and a successful small test swap before describing the token as tradeable.

Do not put recovery phrases, private keys, wallet passwords, or signing credentials in GitHub variables or secrets. The monitor never needs them.

## Workflow

- [View the read-only pool monitor](https://github.com/flxr3/silver-frost/actions/workflows/devnet-pool-status.yml)
- [View the pool creator](https://flxr3.github.io/silver-frost/pool-creator/)

This is a Devnet testing aid only. It is not a security audit, market listing, liquidity guarantee, or evidence of Mainnet readiness.
