# Silver Frost Devnet Pool Creator

This is a browser-side Raydium CPMM pool creator for the existing Silver Frost Devnet mint.

## Safety boundaries

- Solana Devnet RPC only: `https://api.devnet.solana.com`.
- SFR mint is fixed to `4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe`.
- The paired asset is wrapped native Devnet SOL.
- Uses Raydium's Devnet CPMM program and Devnet pool-fee receiver constants.
- Wallet signing is delegated to the Phantom provider. The app never requests a seed phrase or private key.
- No transaction is sent until the user presses the create button, confirms the browser prompt, and approves the transaction in Phantom.
- The suggested seed is 1,000 SFR and 0.01 Devnet SOL. Change it only after reviewing the implied starting ratio and the amount you are willing to lock in a test pool.
- Pool-creation fee and account rent are additional. The UI checks token/SOL balances but cannot guarantee the wallet has enough SOL for all rent and protocol fees.
- A successful transaction still needs independent on-chain verification and a test swap before describing SFR as tradeable.

## Build locally

Requires Node.js 18 or newer.

```sh
cd pool-creator
npm install
npm run build
npm run dev
```

Open the local Vite URL in Phantom's in-app browser, connect the wallet holding SFR, and ensure Phantom is set to Solana Devnet. Review every transaction detail before signing.

## Important limitations

The public Raydium API and Devnet RPC can be rate-limited or unavailable. This code pins Raydium SDK V2 0.2.64-alpha to match Raydium's documented quick-start baseline; SDK APIs and Devnet configuration can change. If the build or fee-config lookup fails, stop rather than substituting Mainnet constants.

This source directory is not automatically published by the existing static GitHub Pages site. It must pass the build check and be deployed to a static host before opening it as a live web app. Do not paste private keys into GitHub, this repository, or ChatGPT.
