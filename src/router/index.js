//导入路由
import { createRouter, createWebHistory } from "vue-router";

//导入页面
import Home from "../views/Home.vue";
import PollList from "../views/PollList.vue";
import PollDetail from "../views/PollDetail.vue";
import Login from "../views/Login.vue";
import MyPolls from "../views/MyPolls.vue";
import CreatePoll from "../views/CreatePoll.vue";
import EditPoll from "../views/EditPoll.vue";
import PollStats from "../views/PollStats.vue";

//包含 meta.title （页面标题），需要登录的路由的必须设置 meta.requiresAuth: true
const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
    meta: { title: "首页", requiresAuth: false },
  },
  {
    path: "/polls",
    name: "PollList",
    component: PollList,
    meta: { title: "投票列表", requiresAuth: false },
  },
  {
    path: "/polls/:id",
    name: "PollDetail",
    component: PollDetail,
    meta: { title: "投票详情", requiresAuth: false },
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
    meta: { title: "登录", requiresAuth: false },
  },
  {
    path: "/my-polls",
    name: "MyPolls",
    component: MyPolls,
    meta: { title: "我的投票", requiresAuth: true },
  },
  {
    path: "/create-poll",
    name: "CreatePoll",
    component: CreatePoll,
    meta: { title: "创建投票", requiresAuth: true },
  },
  {
    path: "/edit-poll/:id",
    name: "EditPoll",
    component: EditPoll,
    meta: { title: "编辑投票", requiresAuth: true },
  },
  {
    path: "/stats/:id",
    name: "PollStats",
    component: PollStats,
    meta: { title: "投票统计", requiresAuth: true },
  },
];

//创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
//导入登录判断工具
import { isAuthenticated } from "../utils/auth";
//全局前置守卫
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || "投票系统";

  //如果页面需要登录：没登录→跳登录，并记住原来想去的页面
  if (to.meta.requiresAuth) {
    if (!isAuthenticated()) {
      next({
        path: "/login",
        query: { redirect: to.fullPath },
      });
    } else {
      next(); //已登录→放行
    }
  } else {
    next(); //不需要登录→直接放行
  }
});
