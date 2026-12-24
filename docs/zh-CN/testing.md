# 安装与运行验收清单

本项目的验收 = 环境正常 + 基线一致 + dev、build、preview 全部可用 + 浏览器实测通过。

## 概述

- 静态保证：`npm run check` 证明 33 个原始输入与采集基线字节一致。
- 运行保证：游戏在真实浏览器中可启动、可交互，dev 与 preview 表现一致。

## 安装检查

- [ ] `node --version` 输出 22.12.0 或更高
- [ ] `npm ci` 无报错完成
- [ ] `npm run check` 退出码 0，33 个输入全部匹配

## 冒烟测试

- [ ] `npm run dev` 启动无端口报错
- [ ] http://127.0.0.1:5181/ 正常加载游戏页面
- [ ] 场景渲染正常，游戏可交互（控制台无阻断运行的报错）
- [ ] `node scripts/check-http.mjs` 对 dev 服务器检查通过
- [ ] `npm run build` 完成，`dist/` 内含 `index.html` 与资源
- [ ] `npm run preview` 打开 http://127.0.0.1:4373/，游戏运行表现一致

## 最终清单

- [ ] `src/legacy/` 与 `public/a/` 未被改动（`npm run check` 绿）
- [ ] 未引入第二个 Three.js 实例
- [ ] 读者向文档改动（如有）在 `docs/`；过程记录在 `dev-docs/`
- [ ] 新增文件均为 UTF-8 编码
