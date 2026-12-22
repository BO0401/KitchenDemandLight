# KitchenDemandLight · 每日增量清单（90 天）

> 与 [ROADMAP.md](ROADMAP.md) 阶段严格对齐。每日只执行「下一个未完成 Day」一条，单日单提交。
> 执行后更新 [PROGRESS.md](PROGRESS.md)。D1 = 2026-12-23，D90 = 2027-03-22。

## P0 地基与规范（D1–D7）

| Day | 任务 | 验收 |
|---|---|---|
| D1 | 重写 README.md：定位、功能、快速开始、目录、ROADMAP 链接 | README 可读、含 ROADMAP 链接 |
| D2 | 修复 HomeView 失效图片引用（移除 assets 依赖，改为纯文字资质说明占位） | 首页无 404 资源引用 |
| D3 | 扩展 `src/types.d.ts`：Material 增 id/category/unit，新增 OrderItem/Order/Settings/SchemaVersion | 类型编译无报错 |
| D4 | 新增 `src/constants/catalog.ts`：计量单位与食材分类常量 | 常量可被 import |
| D5 | 新增 `src/utils/storage.ts`：统一 localStorage 读写封装（带 try/catch 与版本号） | 旧 orders 数据可读 |
| D6 | 新增 `.editorconfig` 与 `.github/workflows/ci.yml`（build 门禁） | CI 配置文件语法正确 |
| D7 | 新增 `src/styles/tokens.css` 设计令牌并在 App.vue 引入 | `npm run build` 通过 |

## P1 食材目录与下单闭环（D8–D27）

| Day | 任务 | 验收 |
|---|---|---|
| D8 | 新增 `src/data/seedMaterials.ts`：20 项常用食材种子数据（含分类/单位） | 数组结构符合 Material 类型 |
| D9 | 新增 `src/stores/catalogStore.ts`：食材目录 store（列表/增/删/改/持久化） |  store 可实例化 |
| D10 | 新增 `src/components/MaterialList.vue`：按分类展示食材 | 组件渲染列表 |
| D11 | 实现 catalogStore 搜索与分类过滤 getter | 过滤结果正确 |
| D12 | 新增 `src/views/CatalogView.vue` 并注册路由 `/catalog` | 路由可访问 |
| D13 | 新增 `src/components/MaterialForm.vue`：食材新增/编辑（名称/分类/单位校验） | 校验拦截空名称 |
| D14 | 食材删除二次确认 + 订单引用保护提示 | 删除有确认步骤 |
| D15 | 重构 `orderStore.ts`：订单项含 materialId/unit/quantity，草稿与提交分离 | 类型对齐 |
| D16 | 新增 `src/utils/orderNo.ts`：订单号生成（日期 + 序号） | 输出唯一有序 |
| D17 | 新增 `src/utils/validation.ts`：数量/联系方式/地址校验，返回错误列表 | 边界值通过 |
| D18 | 重构 `OrderView.vue`：从 catalogStore 选食材，替换写死的 3 项 | 不再有硬编码食材 |
| D19 | 订单草稿自动保存与恢复 | 刷新后草稿保留 |
| D20 | 新增 `src/components/OrderSummary.vue`：提交前确认清单 | 展示全部条目 |
| D21 | 订单提交改走统一 storage，写入 orderNo/status/createdAt | 字段完整 |
| D22 | 订单编辑（`OrderView` 支持 `?id=` 载入并更新） | 可修改已存订单 |
| D23 | 新增 `src/stores/toastStore.ts` 与 `src/components/Toast.vue` | 全局提示可用 |
| D24 | 用 Toast 替换 `OrderView` 中的 `alert()` | 无 alert 残留 |
| D25 | 订单取消/删除（带确认） | 操作可撤销性明确 |
| D26 | 新增 `src/components/QuantityStepper.vue`：数量步进与快捷值 | 数量可增减 |
| D27 | P1 收口：联调下单闭环 + 更新 `docs/ARCHITECTURE.md` 数据流节 | 完成一次完整下单 |

## P2 订单流转与供应商侧（D28–D47）

| Day | 任务 | 验收 |
|---|---|---|
| D28 | 新增 `src/domain/orderStatus.ts`：状态枚举与合法转移表 | 转移表完备 |
| D29 | 状态转移校验函数 `canTransition` / `assertTransition` | 非法转移被拦截 |
| D30 | orderStore 接入状态机 action（accept/fulfill/complete/cancel） | 状态变更受控 |
| D31 | 新增 `src/views/SupplierView.vue` 并注册 `/supplier` | 路由可访问 |
| D32 | 新增 `src/components/OrderCard.vue`：按状态着色、订单摘要 | 卡片渲染正确 |
| D33 | 供应商侧「待处理」队列与接单操作 | 接单改状态 |
| D34 | 供应商侧「备货中 / 已送达」状态推进 | 状态推进受控 |
| D35 | 新增 `src/components/OrderTimeline.vue`：状态变更时间线 | 按时间排序展示 |
| D36 | 订单状态变更写入 `order.history[]` | 历史可追溯 |
| D37 | 新增 `src/views/OrderDetailView.vue` 并注册 `/order/:id` | 详情页可访问 |
| D38 | 详情页展示完整食材/数量/单位/联系方式/地址/时间线 | 字段齐全 |
| D39 | 新增订单状态筛选与日期区间筛选 | 筛选结果正确 |
| D40 | 新增订单搜索（orderNo / 联系方式 / 食材名） | 搜索命中正确 |
| D41 | 新增 `src/utils/stats.ts`：今日订单数、状态占比、热门食材 | 统计口径明确 |
| D42 | 新增 `src/views/StatsView.vue` 并注册 `/stats` | 概览渲染 |
| D43 | 新增每日需求汇总视图（按食材聚合当日总需求） | 聚合结果正确 |
| D44 | 重构 `HistoryView.vue` 接入统一 storage 与状态机 | 移除 reverse 索引写回 |
| D45 | 角色切换 store 取代 `?admin=1` 模拟，附权限说明 | 角色语义清晰 |
| D46 | 增强 CSV 导出（含 orderNo/状态/单位、UTF-8 BOM 兼容 Excel） | 中文不乱码 |
| D47 | P2 收口：联调后厨→供应商流转 + 更新架构文档 | 闭环通过 |

## P3 持久化与数据交换（D48–D67）

| Day | 任务 | 验收 |
|---|---|---|
| D48 | 新增 `src/services/repository.ts`：仓储接口定义 | 接口完备 |
| D49 | 实现 `LocalStorageRepository` 并接入业务层 | 读写走仓储 |
| D50 | 新增 `src/services/backup.ts`：全量 JSON 导出 | 导出文件结构完整 |
| D51 | 备份导入与结构校验 + 冲突策略 | 非法文件被拒 |
| D52 | 新增 `schemaVersion` 与迁移框架 | 版本字段就位 |
| D53 | 实现 v0→v1 迁移函数（兼容旧 localStorage orders） | 旧数据可迁移 |
| D54 | 订单文本分享码生成（可复制摘要） | 摘要含关键字段 |
| D55 | 分享码解析导入为订单草稿 | 往返一致 |
| D56 | 二维码方案评估并记录于 `docs/SYNC_DESIGN.md` | 权衡有据 |
| D57 | 离线状态指示（`navigator.onLine` 监听条） | 断网可见提示 |
| D58 | 新增 `src/views/SettingsView.vue` 并注册 `/settings` | 路由可访问 |
| D59 | 设置页接入备份导出/导入按钮 | 按钮可用 |
| D60 | 新增 `src/data/demoSeed.ts`：一键填充示例订单与食材 | 演示数据可生成 |
| D61 | 「清空所有数据」二次确认与保护 | 防误删 |
| D62 | 存储异常与配额超限降级提示 | 异常可见 |
| D63 | 新增 `src/utils/datetime.ts`：统一日期格式化（本地时区） | 格式一致 |
| D64 | 新增 `docs/DATA_SCHEMA.md` 数据字典 | 字段有定义 |
| D65 | 新增 `docs/SYNC_DESIGN.md` 同步与交换设计 | 方案自洽 |
| D66 | 仓储层切换验证测试 | 可替换 |
| D67 | P3 收口：数据层文档与联调 | 数据闭环通过 |

## P4 质量与体验（D68–D85）

| Day | 任务 | 验收 |
|---|---|---|
| D68 | 引入 Vitest 配置 + `validation` 单元测试 | 首测通过 |
| D69 | 补 `orderNo` / `datetime` / `stats` 单元测试 | 全绿 |
| D70 | 补 `orderStatus` 状态机单元测试 | 全绿 |
| D71 | 补 repository 与迁移单元测试 | 全绿 |
| D72 | 新增 `MaterialCard` 组件测试 | 全绿 |
| D73 | CI 升级为 `test + build` 双门禁 | 配置正确 |
| D74 | 新增 `src/styles/responsive.css` 与移动端断点 | 窄屏可用 |
| D75 | 导航改为响应式（移动端折叠/底部导航） | 交互正常 |
| D76 | 订单表单无障碍（label / aria / 键盘提交） | 可键盘操作 |
| D77 | 深浅色主题切换（tokens + Settings 持久化） | 切换生效 |
| D78 | 打印样式（`@media print`，订单/每日汇总） | 打印预览正常 |
| D79 | 新增 `src/components/EmptyState.vue` 统一空态 | 复用空态 |
| D80 | 全局错误边界与错误提示接入 | 异常不白屏 |
| D81 | 大订单列表分页/虚拟滚动 | 长列表流畅 |
| D82 | PWA manifest 与 Service Worker 离线缓存 | 可离线打开 |
| D83 | 新增 `docs/TESTING.md` 测试基线 | 数字真实 |
| D84 | 新增 `CONTRIBUTING.md` 与提交规范 | 流程明确 |
| D85 | P4 收口：全量测试 + build 通过 | 全绿 |

## P5 交付与发布（D86–D90）

| Day | 任务 | 验收 |
|---|---|---|
| D86 | 完善 README：功能、路线图完成度、许可 | 与现状一致 |
| D87 | 新增 `CHANGELOG.md` 汇总各阶段 | 版本记录完整 |
| D88 | 新增 `docs/QUICKSTART.md` 快速上手 | 步骤可复现 |
| D89 | 新增 `docs/RELEASE.md` + 构建 dist 验证 | 构建产物可用 |
| D90 | 发布 v1.0.0 Release，更新 ROADMAP 完成状态 | 版本上线 |
