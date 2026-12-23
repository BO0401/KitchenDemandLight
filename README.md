# KitchenDemandLight

为餐饮企业后厨与食材供应商之间构建一条**零摩擦、纯数量导向**的需求传递通道，剥离结算与库存，实现「要什么 → 要多少 → 立刻送达」的极简协作闭环。

## 定位与边界

纯前端、本地优先的轻量工具：数据保存在浏览器 `localStorage`，跨角色传递通过文件/文本交换完成，不依赖服务器。

明确**不做**：结算/支付、库存台账、账号与权限系统、云端数据库、消息推送后端。完整的定位、阶段与约束见 [ROADMAP.md](ROADMAP.md)。

## 功能现状

基于当前代码（v0.0.0，D1 基线），已实现：

| 视图 | 路由 | 说明 |
|---|---|---|
| 资质展示 | `/` | 资质图片轮播（当前图片资源缺失，见「已知问题」） |
| 订单提交 | `/order` | 选择食材数量、填写联系方式与送货地址，提交后写入 `localStorage['orders']` |
| 历史记录 | `/history` | 订单列表、状态查看（`?admin=1` 模拟管理视角）、CSV 导出 |

当前食材为写死的 3 项（土豆 / 西红柿 / 鸡蛋）；订单状态仅「待处理 / 已完成」。功能扩展按 [DAILY_PLAN.md](DAILY_PLAN.md) 逐日推进。

## 快速开始

需要支持 Vite 7 的 Node.js 环境（建议 Node.js 20.19+ 或 22.12+），以及 npm。

```bash
npm install     # 安装依赖
npm run dev     # 启动本地开发服务器
npm run build   # 构建生产产物到 dist/
npm run preview # 本地预览构建产物
```

## 目录结构

```text
.
├── index.html                 # 应用入口 HTML
├── package.json               # 依赖与脚本（vue / vue-router / pinia / vite）
├── vite.config.js             # Vite 配置
├── public/vite.svg            # 静态资源
├── src/
│   ├── main.ts                # 应用挂载
│   ├── App.vue                # 顶部导航与 router-view
│   ├── router.ts              # 路由表（/、/order、/history）
│   ├── types.d.ts             # 全局类型定义（Material / Order）
│   ├── components/
│   │   ├── MaterialCard.vue   # 食材数量卡片
│   │   └── SubmitButton.vue   # 提交按钮
│   ├── stores/orderStore.ts   # Pinia 订单状态
│   └── views/
│       ├── HomeView.vue       # 资质展示
│       ├── OrderView.vue      # 订单提交
│       └── HistoryView.vue    # 历史记录与 CSV 导出
├── ROADMAP.md                 # 90 天规划设想与定位
├── DAILY_PLAN.md              # 每日增量清单（D1–D90）
├── PROGRESS.md                # 每日执行记录
└── LICENSE                    # 许可协议
```

## 已知问题

- `HomeView.vue` 引用 `src/assets/qualifyImages/` 下 3 张图片，该目录在仓库中不存在，首页图片加载失败（计划在 D2 移除失效引用，不引入二进制资源）。
- `OrderView.vue` 使用 `alert()` 提示；`HistoryView.vue` 使用 `reverse()` 后按索引反推写回，存在状态错位风险（详见 [ROADMAP.md](ROADMAP.md) 现状基线）。

## 路线图与进度

- [ROADMAP.md](ROADMAP.md)：项目定位、现状基线、90 天目标与阶段划分。
- [DAILY_PLAN.md](DAILY_PLAN.md)：D1–D90 逐日任务与验收标准。
- [PROGRESS.md](PROGRESS.md)：实际执行记录，用于判定下一个未完成 Day。

## 许可

见 [LICENSE](LICENSE)。
