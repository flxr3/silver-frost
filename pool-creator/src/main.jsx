import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Connection, PublicKey } from "@solana/web3.js";
import { TOKEN_PROGRAM_ID, NATIVE_MINT } from "@solana/spl-token";
import BN from "bn.js";
import { Raydium, TxVersion, DEVNET_PROGRAM_ID, getCpmmPdaAmmConfigId } from "@raydium-io/raydium-sdk-v2";
import "./style.css";

const RPC = "https://api.devnet.solana.com";
const MINT = new PublicKey("4R6AvSkofsCbuhpaym6jRtsSctScRLxYv8GDr2QkbwPe");
const SOL_MINT = NATIVE_MINT;
const TOKEN = { address: MINT.toBase58(), programId: TOKEN_PROGRAM_ID.toBase58(), decimals: 6 };
const SOL = { address: SOL_MINT.toBase58(), programId: TOKEN_PROGRAM_ID.toBase58(), decimals: 9 };
const fmt = (n, d=6) => Number(n).toLocaleString(undefined,{maximumFractionDigits:d});

function App() {
 const [wallet,setWallet]=useState(null),[sol,setSol]=useState(null),[sfr,setSfr]=useState(null);
 const [sfrAmount,setSfrAmount]=useState("1000"),[solAmount,setSolAmount]=useState("0.01");
 const [status,setStatus]=useState("Connect Phantom on Solana Devnet to begin.");
 const [busy,setBusy]=useState(false),[pool,setPool]=useState(null);
 const provider=()=>{const p=window.phantom?.solana||window.solana;if(!p?.isPhantom)throw new Error("Phantom wallet not found. Open this page in Phantom's browser.");return p};

 async function connect(){
  try{
   setBusy(true);setStatus("Connecting to Phantom…");
   const p=provider();const r=await p.connect();const pubkey=r.publicKey;const c=new Connection(RPC,"confirmed");
   const [b,t]=await Promise.all([c.getBalance(pubkey),c.getParsedTokenAccountsByOwner(pubkey,{mint:MINT})]);
   const amount=t.value.reduce((s,a)=>s+Number(a.account.data.parsed.info.tokenAmount.uiAmountString||0),0);
   setWallet(pubkey.toBase58());setSol(b/1e9);setSfr(amount);
   setStatus("Connected to Solana Devnet. Review the deposit amounts below.");
  }catch(e){setStatus(e.message||String(e));}finally{setBusy(false);}
 }

 async function createPool(){
  try{
   if(!wallet)throw new Error("Connect Phantom first.");
   const a=Number(sfrAmount),b=Number(solAmount);
   if(!Number.isFinite(a)||a<=0||!Number.isFinite(b)||b<=0)throw new Error("Enter positive SFR and SOL amounts.");
   if(a>sfr||b>sol)throw new Error("Your wallet balance is below one or both deposit amounts.");
   if(!window.confirm("Create a real ON-CHAIN DEVNET pool using "+fmt(a)+" SFR and "+fmt(b,9)+" Devnet SOL? Pool fees and rent are additional. Phantom will ask you to review and sign. Continue?"))return;
   setBusy(true);setStatus("Preparing the Raydium CPMM transaction…");
   const p=provider(),c=new Connection(RPC,"confirmed"),owner=new PublicKey(wallet);
   const raydium=await Raydium.load({
    connection:c,owner,cluster:"devnet",disableFeatureCheck:true,disableLoadToken:true,
    signAllTransactions:async txs=>p.signAllTransactions(txs)
   });
   const configs=await raydium.api.getCpmmConfigs();
   const feeConfig=configs.find(x=>x.index===0);
   if(!feeConfig)throw new Error("Raydium did not return the standard 0.25% fee tier.");
   feeConfig.id=getCpmmPdaAmmConfigId(DEVNET_PROGRAM_ID.CREATE_CPMM_POOL_PROGRAM,feeConfig.index).publicKey.toBase58();
   const sfrFirst=MINT.toBuffer().compare(SOL_MINT.toBuffer())<0;
   const mintA=sfrFirst?TOKEN:SOL, mintB=sfrFirst?SOL:TOKEN;
   const amountA=sfrFirst?a:b, amountB=sfrFirst?b:a;
   const {execute,extInfo}=await raydium.cpmm.createPool({
    programId:DEVNET_PROGRAM_ID.CREATE_CPMM_POOL_PROGRAM,
    poolFeeAccount:DEVNET_PROGRAM_ID.CREATE_CPMM_POOL_FEE_ACC,
    mintA,mintB,
    mintAAmount:new BN(Math.round(amountA*(mintA.decimals===6?1e6:1e9)).toString()),
    mintBAmount:new BN(Math.round(amountB*(mintB.decimals===6?1e6:1e9)).toString()),
    startTime:new BN(0),feeConfig,associatedOnly:false,
    ownerInfo:{useSOLBalance:true},txVersion:TxVersion.V0
   });
   setStatus("Transaction built. Review the complete transaction details in Phantom before signing.");
   const result=await execute({sendAndConfirm:true});
   const id=extInfo.address.poolId.toBase58();
   setPool({id,tx:result.txId});
   setStatus("Pool creation confirmed on Devnet. Verify the pool and transaction below.");
   const [newSol,newTok]=await Promise.all([c.getBalance(owner),c.getParsedTokenAccountsByOwner(owner,{mint:MINT})]);
   setSol(newSol/1e9);setSfr(newTok.value.reduce((s,x)=>s+Number(x.account.data.parsed.info.tokenAmount.uiAmountString||0),0));
  }catch(e){setStatus(e.message||String(e));}finally{setBusy(false);}
 }

 return <main>
  <header><div className="mark">❄</div><div><h1>Silver Frost</h1><p>Devnet CPMM pool setup</p></div><span className="tag">DEVNET ONLY</span></header>
  <section className="notice"><b>Testing only.</b> This creates a real on-chain pool on Solana Devnet. Devnet tokens and SOL have no monetary value. This page never asks for or reads your recovery phrase or private key. Only Phantom signs transactions.</section>
  <section className="panel"><h2>1. Connect wallet</h2><button onClick={connect} disabled={busy}>{wallet?"Refresh wallet":"Connect Phantom"}</button>
   {wallet&&<div className="balances"><p><b>Wallet</b><br/><code>{wallet}</code></p><p><b>Devnet SOL</b><br/>{fmt(sol)}</p><p><b>SFR available</b><br/>{fmt(sfr)}</p></div>}
  </section>
  <section className="panel"><h2>2. Initial test liquidity</h2><p className="muted">Suggested starting amounts. The ratio determines the pool's initial price; it is not a valuation or recommendation.</p>
   <label>SFR to deposit<input type="number" min="0" step="any" value={sfrAmount} onChange={e=>setSfrAmount(e.target.value)}/></label>
   <label>Devnet SOL to deposit<input type="number" min="0" step="any" value={solAmount} onChange={e=>setSolAmount(e.target.value)}/></label>
   <div className="facts"><p><b>Pair</b><span>SFR / wrapped Devnet SOL</span></p><p><b>AMM</b><span>Raydium CPMM</span></p><p><b>Fee tier</b><span>0.25% (if returned by Devnet config)</span></p><p><b>Pool fee and rent</b><span>Additional SOL required</span></p></div>
   <button className="primary" onClick={createPool} disabled={!wallet||busy}>{busy?"Working…":"Review and create Devnet pool"}</button>
  </section>
  <section className="panel"><h2>3. Status</h2><p role="status">{status}</p>
   {pool&&<div className="result"><p><b>Pool ID</b><br/><code>{pool.id}</code></p><a href={"https://explorer.solana.com/address/"+pool.id+"?cluster=devnet"} target="_blank" rel="noreferrer">View pool on Solana Explorer ↗</a><p><a href={"https://explorer.solana.com/tx/"+pool.tx+"?cluster=devnet"} target="_blank" rel="noreferrer">View creation transaction ↗</a></p></div>}
  </section>
  <footer>Silver Frost SFR mint: <code>{MINT.toBase58()}</code><br/>Solana Devnet RPC only. No Mainnet transaction path is included. Review every Phantom prompt carefully.</footer>
 </main>;
}
createRoot(document.getElementById("root")).render(<App/>);
