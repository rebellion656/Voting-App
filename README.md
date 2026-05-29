# 在线投票系统

基于 Vue 3 + Vite 开发的前端在线投票系统,支持投票浏览、参与、创建、管理等核心功能，采用路由实现页面跳转。

---

## 核心功能
- **路由权限控制**：全局前置守卫 beforeEach 校验登录状态，未登录访问受保护页面自动跳转登录，登录后按 redirect 原路返回，页面标题自动同步路由 meta.title
- **登录状态管理**：简化登录：输入用户 ID 即可登录，状态保存到 localStorage，支持登出、自动校验登录状态
- **投票核心逻辑**：创建投票：标题、描述、选项、截止时间，防重复投票：voters 数组记录已投用户，自动过期：超，截止时间变为已结束，仅创建者可编辑 / 删除自己的投票
- **数据持久化**：所有投票与用户状态存入 localStorage，刷新页面数据不丢失

---

## 🛠️ 技术栈
- 前端框架：Vue 3.4.x
- 构建工具：Vite 5.x
- 路由：Vue Router 4.x
- 存储：localStorage
- 开发工具：VS Code
- 运行环境：Node.js >= 18.x


---

## 本地运行步骤

## 运行步骤
1.  安装依赖：
    ```bash
    npm install
    npm install vue-router@4
    ```
2.  启动开发服务器：
    ```bash
    npm run dev
    ```
3.  打开浏览器访问 `http://localhost:5173` 即可使用。

## 项目结构
voting-app/
├── src/
│   ├── components/       # 公共组件
│   │   ├── PollCard.vue       # 投票卡片
│   │   ├── VoteOption.vue     # 投票选项
│   │   ├── ResultChart.vue    # 结果图表
│   │   └── PollForm.vue       # 投票表单
│   ├── views/            # 页面组件
│   │   ├── Home.vue
│   │   ├── PollList.vue
│   │   ├── PollDetail.vue
│   │   ├── Login.vue
│   │   ├── MyPolls.vue
│   │   ├── CreatePoll.vue
│   │   ├── EditPoll.vue
│   │   └── PollStats.vue
│   ├── router/           # 路由配置
│   │   ├── index.js
│   ├── utils/
│   │   └── auth.js      # 工具函数
│   │   └── pollData.js
│   ├── App.vue
│   └── main.js
├── public/
├── package.json
└── README.md

