// src/config/nickname.js —— 从 game.bundle.js 按清单逐字节迁出（Batch 3.2）
// 符号名保留 esbuild minify 原名：bundle 工作副本经 import 同名绑定引用，引用处零修改。
// 职责注释为 AI 推断（非原始开发者命名）；var->const 依据审计：所有符号声明后无再赋值。
// [生成物] 本文件由迁移脚本生成，验收后将在 manifest 中标记 sealed=true 转为正式源码。
// [正式源码] 本文件已封存（sealed）：可直接编辑开发，Generator 不会覆盖；--force 重生成会先备份为 .bak。
// 冻结基线 SHA-256: d8dfeac2332f8f4de53efdee8e31b34799dbd22863c8cac75e57828764db9848

export const df = `无名`; // 默认昵称（推断）
export const ff = /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー〆・A-Za-z0-9_ ]{1,10}$/u; // 昵称格式正则（推断）
export const pf = /チンコ|チンポ|チンチン|マンコ|ウンコ|ウンチ|キンタマ|キチガイ|ガイジ|レイプ|強姦|痴漢|チカン|デブ|ブス|カタワ|メクラ|ツンボ|ビッコ|チョンコ|土人|部落|エッチ|セックス|オッパイ|パンツ|ヤリマン|ロリ|変態|死ネ|シネ$|^シネ|殺ス|コロス|自殺|サリン|ナチス|ヒトラー|sex|porn|fuck|shit|penis|nigg|hitler/; // 屏蔽词正则（推断）
export const mf = /[カクコソドトペポホメ]ロリ|ロリポ|シネマ|サブスク|[アオサラロ]ブス[タト]|エッチャン|ブスジマ|デブリ|パンツァ|エッチング|エッチュウ|サリンジャ|ロサリン|カタワレ|チビッコ|ウンチク|ラウンチ|(?:es|us|le)sex|[aeiou]shit[aou](?!ss|r[ds])|^shitara/; // 屏蔽词例外正则（推断）
export function hf(e){let t=t=>{let n=new RegExp(t,`g`),r=[];for(let t;t=n.exec(e);n.lastIndex=t.index+1)r.push([t.index,t.index+t[0].length]);return r},n=t(mf);return t(pf).some(([e,t])=>!n.some(([n,r])=>e>=n&&t<=r))} // 屏蔽词检测（含例外豁免）（推断）
export function gf(e){if(typeof e!=`string`||e.length>60)return null;let t=e.normalize(`NFKC`).replace(/\s+/g,` `).trim();return t?!ff.test(t)||!/[^ _・ー]/.test(t)||hf(t.toLowerCase().replace(/[ _・ー]/g,``).replace(/[ぁ-ゖ]/g,e=>String.fromCharCode(e.charCodeAt(0)+96)))?null:t:df} // 昵称清洗与校验（推断）
