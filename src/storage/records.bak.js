// Storage 模块 —— 从 game.bundle.js 按清单逐字节迁出（Batch 3.1 Golden Sample）
// 符号名保留 esbuild minify 原名：bundle 工作副本经 import 同名绑定引用，引用处零修改。
// 职责注释为 AI 推断（非原始开发者命名）；var->const 依据审计：所有符号声明后无再赋值。
// [正式源码] 本文件已封存（sealed）：可直接编辑开发，Generator 不会覆盖；--force 重生成会先备份为 .bak。
// 冻结基线 SHA-256: d8dfeac2332f8f4de53efdee8e31b34799dbd22863c8cac75e57828764db9848

export const Kd = `zangeki-tofu:log:6`; // 存档日志 localStorage key（推断）
export const qd = `zangeki-tofu:best:6`; // 个人最佳 localStorage key（推断）
export const Jd = [`zangeki-tofu:log:2`,`zangeki-tofu:log:3`,`zangeki-tofu:log:4`,`zangeki-tofu:log:5`,`zangeki-tofu:best`,`zangeki-tofu:best:4`,`zangeki-tofu:best:5`]; // 历史版本遗留 key 列表（推断）
export const Yd = e=>typeof e==`number`&&Number.isFinite(e); // 有限数值校验（推断）
export const Zd = e=>{try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return null}}; // localStorage 安全读取（推断）
export const Qd = (e,t)=>{try{localStorage.setItem(e,JSON.stringify(t))}catch{}}; // localStorage 安全写入（推断）
export const ef = (e,t)=>!t||(e.left===t.left?e.cm>t.cm:e.left>t.left); // 成绩比较（剩余优先）（推断）
export const tf = ()=>{let e=Zd(qd);return e&&Yd(e.left)&&Yd(e.cm)?{left:e.left,cm:e.cm}:null}; // 读取个人最佳（推断）
export const rf = ()=>{for(let e of[Kd,qd,...Jd])try{localStorage.removeItem(e)}catch{}}; // 清除全部游戏存储 key（推断）
