// src/services/api.js —— 从 game.bundle.js 按清单逐字节迁出（Batch 3.3）
// 符号名保留 esbuild minify 原名：bundle 工作副本经 import 同名绑定引用，引用处零修改。
// 职责注释为 AI 推断（非原始开发者命名）；var->const 依据审计：所有符号声明后无再赋值。
// 冻结基线 SHA-256: d8dfeac2332f8f4de53efdee8e31b34799dbd22863c8cac75e57828764db9848


export const bf = `zangeki-tofu:me`; // storage Immutable（推断）
export const xf = `zangeki-tofu:name`; // storage Immutable（推断）
export const Sf = `zangeki-tofu:sent`; // storage Immutable（推断）
export const Cf = `zangeki-tofu:job`; // storage Immutable（推断）
export const wf = {method:`POST`,headers:{"content-type":`application/json`}}; // services Immutable（推断）
export const Tf = (e,t)=>{try{return t!==void 0&&localStorage.setItem(e,t),localStorage.getItem(e)??``}catch{return``}}; // storage PureFunction（推断）
export const Ef = /^[0-9a-f]{32}$/; // config Immutable（推断）
export async function Af(e,t,n=9e3){let r=new AbortController,i=setTimeout(()=>r.abort(),n);try{let n=await fetch(`/api/`+e,{...wf,body:JSON.stringify(t),signal:r.signal});return{status:n.status,body:(n.headers.get(`content-type`)??``).includes(`json`)?await n.json():null}}catch{return{status:0,body:null}}finally{clearTimeout(i)}} // services PureFunction（推断）
export const jf = e=>e.body?.error===`closed`||!!e.body?.error&&e.status>=400&&e.status<500&&e.status!==429; // services PureFunction（推断）
export const Mf = e=>new Promise(t=>setTimeout(t,e)); // services PureFunction（推断）
export const Nf = (...e)=>e.filter(e=>typeof e==`string`&&/^\d{13}\./.test(e)).sort((e,t)=>Number(e.slice(0,13))-Number(t.slice(0,13)))[0]??null; // gameplay PureFunction（推断）
export const $f = ()=>Promise.race([Promise.all([`700 42px G`,`500 32px G`,`500 260px N`,`900 64px M`].map(e=>document.fonts.load(e))),new Promise(e=>setTimeout(e,1500))]).catch(()=>{}); // gameplay PureFunction（推断）
