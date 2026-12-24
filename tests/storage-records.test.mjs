// Storage 独立模块单测（T09）
// 运行：node --test tests/storage-records.test.mjs
// 覆盖：无存档 / 正常读写 / 已有存档兼容 / 损坏数据 / 写入失败 / rf 清理 / 无内存状态（刷新一致性由结构保证）
import { test } from "node:test";
import assert from "node:assert/strict";

// --- 可控的 localStorage mock（模块顶层无副作用，函数调用时才解析 localStorage）---
let store = new Map();
let failWrite = false;
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => { if (failWrite) throw new Error("QuotaExceededError"); store.set(k, String(v)); },
  removeItem: (k) => { store.delete(k); },
};

const S = await import("../src/storage/records.js");

test("导出清单完整：9 个符号，类型正确", () => {
  for (const k of ["Kd", "qd", "Jd", "Yd", "Zd", "Qd", "ef", "tf", "rf"]) {
    assert.ok(k in S, `缺少导出 ${k}`);
  }
  assert.equal(S.Kd, "zangeki-tofu:log:6");
  assert.equal(S.qd, "zangeki-tofu:best:6");
  assert.ok(Array.isArray(S.Jd) && S.Jd.length === 7 && S.Jd.every((x) => typeof x === "string"));
  assert.equal(typeof S.Yd, "function");
  assert.equal(typeof S.Zd, "function");
  assert.equal(typeof S.Qd, "function");
  assert.equal(typeof S.ef, "function");
  assert.equal(typeof S.tf, "function");
  assert.equal(typeof S.rf, "function");
});

test("无存档场景：读取不存在的 key 返回 null，tf 返回 null", () => {
  assert.equal(S.Zd(S.Kd), null);
  assert.equal(S.tf(), null);
});

test("正常存档读写：Qd 写入后 Zd 读回一致（round-trip）", () => {
  const record = { at: 1, order: 7, from: false, left: 8234, cm: 51, won: true, count: [], fps: 60, worst: 0.01 };
  S.Qd(S.Kd, [record]);
  assert.deepEqual(S.Zd(S.Kd), [record]);
  assert.equal(store.get(S.Kd), JSON.stringify([record]));
});

test("已有存档兼容性：预置真实格式数据可读取（最佳成绩）", () => {
  store.set(S.qd, JSON.stringify({ left: 9500, cm: 15 }));
  assert.deepEqual(S.tf(), { left: 9500, cm: 15 });
  // 非有限数值字段 -> 判无效返回 null（Yd 校验路径）
  store.set(S.qd, JSON.stringify({ left: "abc", cm: 15 }));
  assert.equal(S.tf(), null);
});

test("损坏数据：非法 JSON 读取静默返回 null 不抛异常", () => {
  store.set(S.Kd, "not-json{{{");
  assert.equal(S.Zd(S.Kd), null);
});

test("写入失败：setItem 抛异常时 Qd 静默吞掉，无异常外泄", () => {
  failWrite = true;
  assert.doesNotThrow(() => S.Qd(S.Kd, [1, 2, 3]));
  assert.equal(S.Zd(S.Kd), null);
  failWrite = false;
});

test("ef 成绩比较：剩余百分比优先，剩余相同比厘米数", () => {
  assert.equal(S.ef({ left: 9000, cm: 30 }, { left: 8000, cm: 40 }), true);
  assert.equal(S.ef({ left: 8000, cm: 40 }, { left: 9000, cm: 30 }), false);
  assert.equal(S.ef({ left: 8000, cm: 45 }, { left: 8000, cm: 40 }), true);
  assert.equal(S.ef({ left: 8000, cm: 40 }, null), true); // 无历史时为新成绩
});

test("rf 清理：移除主 key 与全部遗留 key，其他 key 不受影响", () => {
  store.set(S.Kd, "[]");
  store.set(S.qd, "{}");
  for (const k of S.Jd) store.set(k, "x");
  store.set("unrelated:key", "keep-me");
  S.rf();
  assert.equal(store.has(S.Kd), false);
  assert.equal(store.has(S.qd), false);
  for (const k of S.Jd) assert.equal(store.has(k), false);
  assert.equal(store.get("unrelated:key"), "keep-me");
});

test("无内存状态：模块导出均为纯函数/常量，store 清空后立即反映（刷新一致性结构保证）", () => {
  S.Qd(S.Kd, [{ ok: 1 }]);
  assert.deepEqual(S.Zd(S.Kd), [{ ok: 1 }]);
  store.clear();
  assert.equal(S.Zd(S.Kd), null); // 相当于另一页面/清空后，无缓存残留
});
