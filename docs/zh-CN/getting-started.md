# 快速开始

Three.js Vite Baseline — 用标准 Vite 工程承载一个已构建的客户端 Bundle，保留现有运行逻辑，作为后续模块化实验的基线。

## 环境要求

- Node.js >= 22.12.0（见 `package.json` 的 `engines` 字段）
- npm（随 Node.js 自带）
- 手动验证需一个 Chromium 内核浏览器

## 安装

```sh
npm ci
```

`npm ci` 严格按 `package-lock.json` 锁定版本安装；`npm install` 也可以，但版本可能偏离锁定值。

## 验证安装

```sh
npm run check
```

该命令运行 `scripts/check-baseline.mjs`，对 33 个原始输入（Bundle、CSS、资源文件）做字节级一致性校验。预期结果：所有哈希与 `docs/baseline-integrity.json` 一致，命令退出码为 0。

## 首次运行

```sh
npm run dev
```

打开 http://127.0.0.1:5181/ — 游戏页面应正常加载并运行，与原始客户端表现一致。

## 下一步

- 配置说明：见 [configuration.md](configuration.md)
- 常见任务：见 [how-to-guides.md](how-to-guides.md)
- 验收清单：见 [testing.md](testing.md)
