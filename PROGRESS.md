# KitchenDemandLight · 每日执行记录（PROGRESS）

> 每日定时任务执行后在末尾追加一行，格式：`| Dnn | YYYY-MM-DD | 任务简述 | commit短hash |`。
> 判定下一次执行点：取本表最后一个 Day 编号 + 1，对应 [DAILY_PLAN.md](DAILY_PLAN.md)。

| Day | 日期 | 完成内容 | commit |
|---|---|---|---|
| — | 2026-12-23 | 规划启动：建立 ROADMAP / DAILY_PLAN / PROGRESS，尚未执行 D1 | — |
| D1 | 2026-12-23 | 重写 README.md：定位、功能、快速开始、目录、ROADMAP 链接 | - |
| D2 | 2026-12-24 | 修复 HomeView 失效图片引用，改为纯文字资质说明占位 | - |
| D3 | 2026-12-25 | 扩展 src/types.d.ts：Material 增 id/category/unit，新增 OrderItem/Order/Settings/SchemaVersion | - |
| D4 | 2026-12-26 | 新增 src/constants/catalog.ts：计量单位与食材分类常量 | - |
| D5 | 2026-12-27 | 新增 src/utils/storage.ts：统一 localStorage 读写封装（带 try/catch 与版本号） | - |
| D6 | 2026-12-28 | 新增 .editorconfig 与 .github/workflows/ci.yml（npm ci + build 门禁） | - |
| D7 | 2026-12-29 | 新增 src/styles/tokens.css 设计令牌并在 App.vue 引入 | - |
| D8 | 2026-12-30 | 新增 src/data/seedMaterials.ts：20 项常用食材种子数据（含分类/单位） | - |
| D9 | 2026-12-31 | 新增 src/stores/catalogStore.ts：食材目录 store（列表/增/删/改/持久化） | - |
| D10 | 2027-01-01 | 新增 src/components/MaterialList.vue：按分类展示食材列表 | - |
| D11 | 2027-01-02 | 实现 catalogStore 搜索与分类过滤 getter | - |
