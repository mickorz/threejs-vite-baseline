# 运行基线记录（T06，迁移前）

- 日期：2026-12-24
- 环境：dev server（`npm run dev`，http://127.0.0.1:5173/），用户真实 Chrome（chrome-use 1.5.268，会话标签组隔离，AGENT_BROWSER_CAPTURE_CONSOLE=1）
- 隔离措施：仅使用 dev origin 127.0.0.1:5173（与生产站 zangeki-tofu.kumao.app 隔离）；未点击「上榜」/「分享」，无远程排行榜写入；未触碰其他 origin 数据
- 截图存档：`dev-examples/batch3-storage/baseline-title.png`

## 基线记录

| 检查项 | 结果 |
|---|---|
| 页面启动 | 标题页正常：标题「斩击 豆腐」、按钮（开始/排行榜/记录与练习/静音）、说明文案齐全 |
| 核心交互：开始游戏 | 点击「开始」→ 进入游戏（HUD 显示剩余 100.0%、296cm，「本局不计入排行榜」提示），画面渲染与文案更新正常 |
| 核心交互：记录与练习弹窗 | 正常打开：练习模式 5 区间列表、统计表（空数据「—」）、游玩记录空态文案——存档读取链路（`$d→Zd`）空态正常 |
| Console Error | **无**（仅 vite HMR debug 日志：connecting/connected） |
| Network | POST `/api/start` 404（dev 无服务端，**预期内**；游戏容错路径正常，显示「本局不计入排行榜」） |
| localStorage | 无任何 `zangeki-tofu:*` key = 首次启动干净态（该 origin 上另有其他项目的 key，与本游戏无关，未触碰） |
| 刷新恢复 | 游戏运行中刷新 → 干净回到标题页，无残留状态、无报错 |

## storage 迁移相关的基线场景（T09 复用）

1. 无存档：记录弹窗显示「—」空态（已记录）
2. 游戏启动不依赖存档（已记录）
3. 刷新后标题页恢复（已记录）

## 备注

- chrome-use console 捕获需 `AGENT_BROWSER_CAPTURE_CONSOLE=1` 环境变量（stealth 模式默认关闭 Runtime.enable）。
- 本基线在**迁移前**记录；T09 将对迁移后的工作副本重复同一套场景并逐项对照。
