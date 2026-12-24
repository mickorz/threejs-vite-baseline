// Config 新模块单测（T14/T15）：brand 常量 + nickname 校验逻辑
// 运行：node --test tests/config-modules.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

const B = await import("../src/config/brand.js");
const N = await import("../src/config/nickname.js");

test("brand 常量：字面量值与原文一致（逐字节迁移断言）", () => {
  assert.equal(B.Bf, "斩击豆腐");
  assert.equal(B.Vf, "#斩击豆腐");
  assert.equal(B.Gf, 1080);
  assert.equal(B.Kf, 1350);
  assert.equal(B.qf, 1050);
  assert.equal(B.Jf, "#0b0a09");
  assert.equal(B.Yf, "#f2ede2");
  assert.equal(B.Xf, "#b3aa9a");
  assert.equal(B.Zf, "zangeki-tofu.kumao.app");
});

test("nickname 默认名与导出完整性", () => {
  assert.equal(N.df, "无名");
  assert.equal(typeof N.ff, "object"); // RegExp
  assert.equal(typeof N.hf, "function");
  assert.equal(typeof N.gf, "function");
});

test("gf 昵称校验：非字符串返回 null", () => {
  assert.equal(N.gf(123), null);
  assert.equal(N.gf(null), null);
});

test("gf 合法昵称原样通过", () => {
  assert.equal(N.gf("豆腐剑士"), "豆腐剑士");
  assert.equal(N.gf("abc_123"), "abc_123");
});

test("gf 空白/无效输入回退默认名或拒绝", () => {
  assert.equal(N.gf(""), "无名"); // 空串 -> 默认名
  assert.equal(N.gf("    "), "无名"); // 全空格 -> 默认名
  assert.equal(N.gf("____"), null); // 仅分隔字符（下划线） -> 拒绝
});

test("gf 超长输入返回 null", () => {
  assert.equal(N.gf("a".repeat(61)), null);
});

test("gf 含屏蔽词的昵称被拒绝", () => {
  assert.equal(N.gf("fuck"), null);
  assert.equal(N.gf("死ネ"), null);
});

test("gf 昵称内嵌屏蔽词片段不误伤（例外豁免路径不崩溃）", () => {
  // 「シネマ」(cinema) 属于 mf 例外表，不应因含「シネ」被误杀
  assert.notEqual(N.gf("シネマ愛好家"), null);
});

test("gf 规范化处理：全角空格与连续空格折叠", () => {
  assert.equal(N.gf("豆腐　剑士"), "豆腐 剑士"); // 全角空格 -> 半角
  assert.equal(N.gf("a  b"), "a b"); // 连续空格折叠
});

test("初始化顺序：gf 内部引用 df/ff/hf 全部可用（模块内闭包完整）", () => {
  // 一次成功调用即证明模块内符号解析链完整
  assert.equal(N.gf("テスト"), "テスト");
});
