import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Connection, PublicKey } from "@solana/web3.js";
import { NATIVE_MINT } from "@solana/spl-token";
import BN from "bn.js";
import {
  Raydium,
  TxVersion,
  DEVNET_PROGRAM_ID,
  getCpmmPdaAmmConfigId,
} from "@raydium-io/raydium-sdk-v2";
import "./style.css";

const RPC = "https://api.devnet.solana.com";
const DEVNET_GENESIS = "EtWTRABZaYq6iMfeYKouRu166VU2xqa1wcaWoxPkrZBG";
const MINT = new PublicKey("4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe");
const SOL_MINT = NATIVE_MINT;

const format = (value, digits = 6) =>
  Number(value ?? 0).toLocaleString(undefined, { maximumFractionDigits: digits });

function parseUnits(value, decimals, label) {
  const input = String(value).trim();
  if (!/^\d+(\.\d*)?$/.test(input)) {
    throw new Error(label + " must be a positive decimal number (no commas or exponent notation).");
  }
  const [whole, fraction = ""] = input.split(".");
  if (fraction.length > decimals) {
    throw new Error(label + " supports at most " + decimals + " decimal places.");
  }
  const raw = BigInt(whole) * (10n ** BigInt(decimals)) +
    BigInt((fraction + "0".repeat(decimals)).slice(0, decimals) || "0");
  if (raw <= 0n) throw new Error(label + " must be greater than zero.");
  return new BN(raw.toString());
}

function phantomProvider() {
  const provider = window.phantom?.solana || window.solana;
  if (!provider?.isPhantom) {
    throw new Error("Phantom was not detected. Open this page in Phantom's in-app browser.");
  }
  return provider;
}

function App() {
  const [wallet, setWallet] = useState(null);
  const [sol, setSol] = useState(null);
  const [sfr, setSfr] = useState(null);
  const [sfrAmount, setSfrAmount] = useState("1000");
  const [solAmount, setSolAmount] = useState("0.01");
  const [status, setStatus] = useState("Connect Phantom on Solana Devnet to begin.");
  const [busy, setBusy] = useState(false);
  const [pool, setPool] = useState(null);

  async function readBalances(publicKey, connection) {
    const [lamports, tokenAccounts] = await Promise.all([
      connection.getBalance(publicKey, "confirmed"),
      connection.getParsedTokenAccountsByOwner(publicKey, { mint: MINT }, "confirmed"),
    ]);
    const tokenBalance = tokenAccounts.value.reduce((sum, account) => {
      return sum + Number(account.account.data.parsed.info.tokenAmount.uiAmountString || 0);
    }, 0);
    const solBalance = lamports / 1e9;
    setSol(solBalance);
    setSfr(tokenBalance);
    return { solBalance, sfrBalance: tokenBalance };
  }

  async function connect() {
    try {
      setBusy(true);
      setStatus("Checking Solana Devnet and connecting to Phantom…");
      const connection = new Connection(RPC, "confirmed");
      const genesis = await connection.getGenesisHash();
      if (genesis !== DEVNET_GENESIS) {
        throw new Error("The configured RPC did not identify itself as Solana Devnet. Wallet connection stopped.");
      }
      const provider = phantomProvider();
      const response = await provider.connect();
      const publicKey = response.publicKey;
      await readBalances(publicKey, connection);
      setWallet(publicKey.toBase58());
      setPool(null);
      setStatus("Connected. Confirm Phantom is set to Devnet before any transaction. Balances below are read from Devnet.");
    } catch (error) {
      setStatus(error?.message || String(error));
    } finally {
      setBusy(false);
    }
  }

  async function createPool() {
    try {
      if (!wallet) throw new Error("Connect Phantom first.");
      if (sol === null || sfr === null) throw new Error("Refresh wallet balances before continuing.");
      setBusy(true);

      const provider = phantomProvider();
      const owner = new PublicKey(wallet);
      const connection = new Connection(RPC, "confirmed");
      const genesis = await connection.getGenesisHash();
      if (genesis !== DEVNET_GENESIS) throw new Error("RPC network check failed. No transaction was sent.");

      setStatus("Loading Raydium tools…");
      const { Raydium, TxVersion, DEVNET_PROGRAM_ID, getCpmmPdaAmmConfigId } =
        await import("@raydium-io/raydium-sdk-v2");
      const raydium = await Raydium.load({
        connection,
        owner,
        cluster: "devnet",
        disableFeatureCheck: true,
        disableLoadToken: true,
        signAllTransactions: async (transactions) => provider.signAllTransactions(transactions),
      });

      const mintSfr = await raydium.token.getTokenInfo(MINT);
      const mintSol = await raydium.token.getTokenInfo(SOL_MINT);
      if (Number(mintSfr.decimals) !== 6 || Number(mintSol.decimals) !== 9) {
        throw new Error("Mint decimals did not match the expected SFR (6) and wrapped SOL (9). No transaction was sent.");
      }

      const sfrRaw = parseUnits(sfrAmount, mintSfr.decimals, "SFR amount");
      const solRaw = parseUnits(solAmount, mintSol.decimals, "Devnet SOL amount");
      const sfrUi = Number(sfrAmount);
      const solUi = Number(solAmount);
      if (!Number.isFinite(sfrUi) || !Number.isFinite(solUi)) throw new Error("Enter valid deposit amounts.");
      const freshBalances = await readBalances(owner, connection);
      if (sfrUi > freshBalances.sfrBalance || solUi > freshBalances.solBalance) {
        throw new Error("Your refreshed Devnet wallet balance is below one or both deposit amounts.");
      }

      const confirmed = window.confirm(
        "Create a real on-chain DEVNET pool with " + format(sfrUi) +
        " SFR and " + format(solUi, 9) +
        " Devnet SOL? The Raydium pool-creation fee and account rent are additional. " +
        "Do not continue unless you have extra SOL beyond the deposit. Phantom will show the transaction for your review."
      );
      if (!confirmed) return;

      setStatus("Preparing the Devnet CPMM transaction. No funds move until Phantom approval.");
      const feeConfigs = await raydium.api.getCpmmConfigs();
      const feeConfig = feeConfigs.find((config) => config.index === 0);
      if (!feeConfig) throw new Error("Raydium did not return the standard CPMM fee tier.");

      feeConfig.id = getCpmmPdaAmmConfigId(
        DEVNET_PROGRAM_ID.CREATE_CPMM_POOL_PROGRAM,
        feeConfig.index
      ).publicKey.toBase58();

      const sfrFirst = MINT.toBuffer().compare(SOL_MINT.toBuffer()) < 0;
      const mintA = sfrFirst ? mintSfr : mintSol;
      const mintB = sfrFirst ? mintSol : mintSfr;
      const mintAAmount = sfrFirst ? sfrRaw : solRaw;
      const mintBAmount = sfrFirst ? solRaw : sfrRaw;

      const { execute, extInfo } = await raydium.cpmm.createPool({
        programId: DEVNET_PROGRAM_ID.CREATE_CPMM_POOL_PROGRAM,
        poolFeeAccount: DEVNET_PROGRAM_ID.CREATE_CPMM_POOL_FEE_ACC,
        mintA,
        mintB,
        mintAAmount,
        mintBAmount,
        startTime: new BN(0),
        feeConfig,
        associatedOnly: false,
        ownerInfo: { useSOLBalance: true, feePayer: owner },
        txVersion: TxVersion.V0,
      });

      setStatus("Transaction prepared. Review the network, amounts, fee, and accounts in Phantom before signing.");
      const result = await execute({ sendAndConfirm: true });
      const poolId = extInfo.address.poolId.toBase58();
      setPool({ id: poolId, tx: result.txId });
      await readBalances(owner, connection);
      setStatus("Pool creation was confirmed by the Devnet RPC. Check the pool and transaction links below.");
    } catch (error) {
      setStatus(error?.message || String(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <header>
        <div className="mark">❄</div>
        <div><h1>Silver Frost</h1><p>Devnet CPMM pool setup</p></div>
        <span className="tag">DEVNET ONLY</span>
      </header>
      <section className="notice">
        <b>Testing only.</b> This creates a real on-chain pool on Solana Devnet. Devnet tokens and SOL have no monetary value.
        This page never asks for or reads your recovery phrase or private key. Only Phantom signs transactions.
      </section>
      <section className="panel">
        <h2>1. Connect wallet</h2>
        <button onClick={connect} disabled={busy}>{wallet ? "Refresh wallet" : "Connect Phantom"}</button>
        {wallet && <div className="balances">
          <p><b>Wallet</b><br/><code>{wallet}</code></p>
          <p><b>Devnet SOL</b><br/>{format(sol)}</p>
          <p><b>SFR available</b><br/>{format(sfr)}</p>
        </div>}
      </section>
      <section className="panel">
        <h2>2. Initial test liquidity</h2>
        <p className="muted">Suggested starting amounts. Their ratio determines the initial pool price; it is not a valuation or recommendation.</p>
        <label>SFR to deposit<input type="number" min="0" step="0.000001" value={sfrAmount} onChange={(event) => setSfrAmount(event.target.value)}/></label>
        <label>Devnet SOL to deposit<input type="number" min="0" step="0.000000001" value={solAmount} onChange={(event) => setSolAmount(event.target.value)}/></label>
        <div className="facts">
          <p><b>Pair</b><span>SFR / wrapped Devnet SOL</span></p>
          <p><b>AMM</b><span>Raydium CPMM</span></p>
          <p><b>Fee tier</b><span>0.25% config (if available)</span></p>
          <p><b>Pool fee and rent</b><span>Extra SOL required</span></p>
        </div>
        <p className="muted">The balance check only verifies the liquidity amounts. It cannot guarantee you have enough extra SOL for Raydium's pool-creation fee, account rent, or network fees. Never use your entire SOL balance.</p>
        <button className="primary" onClick={createPool} disabled={!wallet || busy}>
          {busy ? "Working…" : "Review and create Devnet pool"}
        </button>
      </section>
      <section className="panel">
        <h2>3. Status</h2>
        <p role="status">{status}</p>
        {pool && <div className="result">
          <p><b>Pool ID</b><br/><code>{pool.id}</code></p>
          <a href={"https://explorer.solana.com/address/" + pool.id + "?cluster=devnet"} target="_blank" rel="noreferrer">View pool on Solana Explorer ↗</a>
          <p><a href={"https://explorer.solana.com/tx/" + pool.tx + "?cluster=devnet"} target="_blank" rel="noreferrer">View creation transaction ↗</a></p>
        </div>}
      </section>
      <footer>
        Silver Frost SFR mint: <code>{MINT.toBase58()}</code><br/>
        Solana Devnet RPC only. No Mainnet transaction path is included. Review every Phantom prompt carefully.
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App/>);
