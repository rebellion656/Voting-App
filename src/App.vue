<script setup>

</script>

<template>
  <div id="app">
    <!-- 路由跳转 -->
    <nav>
      <span class="nav-text">Poll</span>
      <div class="nav-links">
        <router-link to="/" active-class="active">首页</router-link>
        <router-link to="/polls" active-class="active">投票列表</router-link>
        <router-link to="/create-poll" active-class="active">创建投票</router-link>
        <router-link to="/my-polls" active-class="active">我的</router-link>
      </div>
    </nav>

    <!-- 路由过渡 -->
    <transition name="fade" mode="out-in">
      <router-view />
    </transition>
  </div>
</template>

<style scoped>
nav {
  background-color: #a5c7de;
  padding: 16px 5%;
  display: flex;
  /* 横向排列 */
  gap: 25px;
  /* 按钮之间的间距 */
  justify-content: space-between;
  /* 核心：左右自动分开 */
  align-items: center;
  /* 垂直居中 */
  border-radius: 12px;
}

.nav-text {
  /*字体可以后面设计一下*/

  font-size: 26px;
  color: #fff;
  font-weight: bold;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 28px;
  /* 导航之间间距 */
  align-items: center;
}

.nav-links a {
  color: #fff;
  font-size: 16px;
  text-decoration: none;
  /* 去掉下划线 */
}

.nav-links a.active {
  color: rgb(220, 218, 140);
  font-size: 20px;
  font-weight: bold;
  text-decoration: none;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}
</style>
