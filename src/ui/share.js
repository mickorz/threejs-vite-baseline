// src/ui/share.js —— 从 game.bundle.js 按清单逐字节迁出（Batch 3.3）
// 符号名保留 esbuild minify 原名：bundle 工作副本经 import 同名绑定引用，引用处零修改。
// [生成物] 本文件由迁移脚本生成，验收后将在 manifest 中标记 sealed=true 转为正式源码。
// 冻结基线 SHA-256: d8dfeac2332f8f4de53efdee8e31b34799dbd22863c8cac75e57828764db9848

import { af, zf } from "../shared/helpers.js";
import { Gf, Jf, Kf, Vf, Xf, Yf, Zf, qf } from "../config/brand.js";
import { $f } from "../services/api.js";

export function Rf(e,t){try{return zf(e,t)}catch(t){console.warn(t),e.style.visibility=``,e.parentElement?.classList.remove(`cut`,`wait`);for(let t of e.parentElement?.querySelectorAll(`.slash, h1[aria-hidden]`)??[])t.remove();let n=e.parentElement?.querySelector(`.act`);return n&&(n.inert=!1),null}} // ui PureFunction（推断）
export function Hf(e){return`${e.won?e.left>=1e4?`毫发无损地到达了厨师那里。`:`豆腐还剩${af(e.left)}%%，到达了厨师那里。`:`距厨师还有${Math.max(1,Math.ceil(300-e.cm))}cm。变成了美味的味噌汤。`}\n${Vf}`} // gameplay PureFunction（推断）
export const Uf = (e,t)=>`https://x.com/intent/post?text=${encodeURIComponent(e)}&url=${encodeURIComponent(t)}`; // gameplay PureFunction（推断）
export const Wf = ()=>typeof navigator.share==`function`&&matchMedia(`(pointer: coarse)`).matches; // ui PureFunction（推断）
export function Qf(e,t=.5,n=.5){try{if(!e.width||!e.height)return null;let r=document.createElement(`canvas`);r.width=Gf,r.height=Kf;let i=r.getContext(`2d`);if(!i)return null;i.fillStyle=Jf,i.fillRect(0,0,Gf,Kf);let a=Math.max(Gf/e.width,qf/e.height),o=Gf/a,s=qf/a,c=(e,t,n)=>Math.max(0,Math.min(t-n,e*t-n/2));i.drawImage(e,c(t,e.width,o),c(n,e.height,s),o,s,0,0,Gf,qf);let l=document.createElement(`canvas`);l.width=l.height=12;let u=l.getContext(`2d`,{willReadFrequently:!0});if(!u)return null;u.drawImage(r,0,0,Gf,qf,0,0,12,12);let d=u.getImageData(0,0,12,12).data,f=0;for(let e=0;e<d.length;e+=4)f=Math.max(f,d[e],d[e+1],d[e+2]);return f>40?r:null}catch{return null}} // ui PureFunction（推断）
export async function ep(e,t){try{await $f();let n=e.getContext(`2d`);n.textBaseline=`alphabetic`;let r=n.createLinearGradient(0,750,0,qf);r.addColorStop(0,`rgb(11 10 9 / 0)`),r.addColorStop(.6,`rgb(11 10 9 / .72)`),r.addColorStop(1,Jf),n.fillStyle=r,n.fillRect(0,750,Gf,300),n.fillStyle=Jf,n.fillRect(0,qf,Gf,300);let i=t.won?t.left>=1e4?`毫发无损到达厨师那里`:`保留了豆腐，到达厨师那里`:`变成了美味的味噌汤。`,a=t.won?af(t.left):String(Math.floor(t.cm)),o=t.won?`%`:`cm`;n.fillStyle=Yf,n.font=`700 42px G`,n.textAlign=`left`,n.fillText(i,64,1e3),n.font=`500 260px N`,n.fillText(a,56,1238);let s=56+n.measureText(a).width+10;n.font=`500 104px N`,n.fillText(o,s,1238),t.won||(n.fillStyle=Xf,n.font=`500 32px G`,n.fillText(`距厨师还有${Math.max(1,Math.ceil(300-t.cm))}cm`,64,1300)),n.textAlign=`right`,n.fillStyle=Yf,n.font=`900 64px M`,n.fillText(`斩击豆腐`,1016,1238),n.fillStyle=Xf,n.font=`500 30px G`,n.fillText(Zf,1016,1300);let c=await new Promise(t=>e.toBlob(t,`image/jpeg`,.9));return c?new File([c],`zangeki-tofu.jpg`,{type:`image/jpeg`}):null}catch{return null}} // gameplay PureFunction（推断）
export const tp = ()=>{try{return typeof navigator.canShare==`function`&&navigator.canShare({files:[new File([`x`],`a.jpg`,{type:`image/jpeg`})],text:`x`})}catch{return!1}}; // gameplay PureFunction（推断）
export const np = e=>{try{return typeof navigator.canShare==`function`&&navigator.canShare(e)}catch{return!1}}; // gameplay PureFunction（推断）

// 符号语义映射表（原始名 -> 推断语义名；AI 推断，非原始开发者命名；证据见 docs/analysis/）:
//   Rf     -> runTitleSlashFx  // ui PureFunction（推断） | function | 294B
//   Hf     -> buildShareResultText  // gameplay PureFunction（推断） | function | 153B
//   Uf     -> buildXIntentPostUrl  // gameplay PureFunction（推断） | const | 93B
//   Wf     -> prefersNativeShareSheet  // ui PureFunction（推断） | const | 79B
//   Qf     -> captureShareCanvas  // ui PureFunction（推断） | function | 665B
//   ep     -> renderShareJpegFile  // gameplay PureFunction（推断） | function | 1023B
//   tp     -> canShareImageFiles  // gameplay PureFunction（推断） | const | 154B
//   np     -> canSharePayload  // gameplay PureFunction（推断） | const | 92B
