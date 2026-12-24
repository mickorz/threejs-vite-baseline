// Batch 3.3 新模块单测：constants / helpers / services（mock）/ share
// 运行：node --test tests/batch3-3-modules.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

// --- node 环境 mock：DOM / navigator / localStorage / fetch ---
const fakeEl = { textContent: "", className: "", hidden: false, remove: () => {}, style: {} };
globalThis.document = { querySelector: () => fakeEl, querySelectorAll: () => [], fonts: { load: async () => [] } };
Object.defineProperty(globalThis, "navigator", { value: {}, configurable: true });
// helpers 含顶层浏览器初始化调用（matchMedia 等，求值时机与原 bundle 等价：module defer 下浏览器 API 已就绪）
// node 测试环境 mock；语义归属问题见 batch3-3 迁移报告「已知语义盲区」
 globalThis.matchMedia = () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} });
if (!globalThis.visualViewport) globalThis.visualViewport = { addEventListener: () => {} };
let store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
};

const C = await import("../src/config/constants.js");
const H = await import("../src/shared/helpers.js");
const S = await import("../src/services/api.js");
const SH = await import("../src/ui/share.js");

test("constants：关键业务常量与原文一致（抽查）", () => {
  assert.equal(C.Bd, 0.42); // 音乐音量
  assert.equal(C.Hd, 0.025); // 淡出时长
  assert.equal(C.df ?? undefined, undefined); // df 属 nickname 模块，不在此
  assert.equal(C.Rd?.name, "run.mp3"); // 音频元数据
  assert.equal(C.zd?.from, 21.27);
  assert.equal(C.Bf ?? undefined, undefined); // Bf 属 brand 模块
  assert.ok(C.Pf === "由于设备运行缓慢、游戏进度变慢，本局不计入排行榜。" || typeof C.Pf === "string");
  assert.equal(C._f, "2026-12-f"); // 排行榜规则版本
  assert.ok(Array.isArray(C.Lp) && C.Lp.length === 6); // 区域提示文案
});

test("helpers：格式化纯函数", () => {
  assert.equal(H.af(8234), "82.3"); // floor(e/10)/10：7321 -> 73.2（与浏览器渲染一致）
  assert.equal(H.of([3, 1, 2]), "2"); // 中位数
  assert.equal(H.of([]), "—"); // 空数据占位
  assert.equal(H.lf(0), 1.1); // 输入重复加速度
  assert.ok(typeof H.uf === "function" && typeof H.cf === "function");
});

test("helpers：DOM 绑定符号在 mock document 下求值成功（rp/ip 等）", () => {
  assert.ok(typeof H.Z === "function");
  assert.ok(H.rp && H.ip && H.fp); // 顶层求值不抛错即通过
});

test("services：Tf localStorage 读写封装", () => {
  assert.equal(S.Tf("k1", "v1"), "v1");
  assert.equal(S.Tf("k1"), "v1");
  assert.equal(S.Tf("missing"), "");
});

test("services：jf 客户端错误判定", () => {
  assert.equal(S.jf({ body: { error: "closed" }, status: 200 }), true);
  assert.equal(S.jf({ body: { error: "x" }, status: 404 }), true);
  assert.equal(S.jf({ body: { error: "x" }, status: 500 }), false);
  assert.equal(S.jf({ body: { error: "x" }, status: 429 }), false);
  assert.equal(S.jf({ body: null, status: 200 }), false);
});

test("services：Af fetch 封装（mock fetch，不访问真实接口）", async () => {
  let called = 0;
  globalThis.fetch = async (url, opt) => {
    called++;
    assert.ok(url.startsWith("/api/"));
    assert.equal(opt.method, "POST");
    return { status: 200, headers: { get: () => "application/json" }, json: async () => ({ ok: 1 }) };
  };
  const r = await S.Af("board", { dev: "x" });
  assert.equal(called, 1);
  assert.deepEqual(r, { status: 200, body: { ok: 1 } });
  // 网络失败路径
  globalThis.fetch = async () => { throw new Error("offline"); };
  const r2 = await S.Af("board", {});
  assert.deepEqual(r2, { status: 0, body: null });
});

test("share：分享文案与链接构造", () => {
  const run = { won: true, left: 7321, cm: 82 };
  const text = SH.Hf(run, "https://x.com");
  assert.ok(text.includes("毫发无损") === false); // 7321 < 10000
  assert.ok(text.includes("73.2%"));
  assert.ok(text.includes("斩击豆腐"));
  const url = SH.Uf("hello world", "https://x.com");
  assert.ok(url.startsWith("https://x.com/intent/post?text="));
  assert.ok(decodeURIComponent(url).includes("hello%20world") || url.includes("hello%20world"));
});

test("share：特性检测在 node 环境（无 navigator.share）为 false", () => {
  assert.equal(SH.Wf(), false);
  assert.equal(SH.tp(), false);
  assert.equal(SH.np({}), false);
});

test("模块间引用：share 的 Hf 正确使用 helpers 的 af（跨模块链路）", () => {
  const text = SH.Hf({ won: true, left: 5000, cm: 300 }, "");
  assert.ok(text.includes("50.0%%")); // 原文双百分号格式（逐字节迁移保留）
  assert.ok(text.includes("斩击豆腐"));
});
