<template>
  <div class="login-container">
    <div class="login-card">
      <!--左侧欢迎语-->
      <div class="left">
        <h3>欢迎加入 Poll</h3>
        <p>
          集结趣味投票，汇聚多样想法。你可以发起话题投票、组织活动评选、分享趣味问答，和身边伙伴一起表达观点、互动玩乐。在这里，大胆说出你的选择，让精彩碰撞不停！
        </p>
      </div>

      <!--右侧登录-->
      <div class="right">
        <h2>用户登录</h2>
        <input v-model="userId" placeholder="请输入用户ID（无需密码）" />
        <button @click="handleLogin">登录</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { login } from '../utils/auth'

const router = useRouter()
const route = useRoute()
const userId = ref('')

//登录
const handleLogin = () => {
  if (!userId.value) {
    alert('请输入用户ID')
    return
  }
  //保存登录状态
  login(userId.value)
  //跳回原来想访问的页面，没有就去首页
  const redirect = route.query.redirect || '/'
  router.push(redirect)
}
</script>

<style scoped>
/*页面整体：居中*/
.login-container {
  height: 100vh;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f5fa;
}

/*中间小卡片*/
.login-card {
  width: 700px;
  height: 500px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 8px 30px rgba(121, 174, 209, 0.15);
  display: flex;
  overflow: hidden;
}

/* 左侧 */
.left {
  width: 50%;
  padding: 30px;
  background: #79aed1;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.left h3 {
  margin: 0 0 14px 0;
  font-size: 35px;
}

.left p {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  opacity: 0.95;
}

/*右侧*/
.right {
  width: 50%;
  padding: 40px 30px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.right h2 {
  text-align: center;
  margin: 0 0 24px 0;
  color: #444;
  font-size: 22px;
}

input {
  width: 100%;
  padding: 10px 12px;
  margin-bottom: 20px;
  border: 1px solid #ddd;
  border-radius: 6px;
  box-sizing: border-box;
  outline-color: #79aed1;
  font-size: 16px;
}

button {
  width: 100%;
  padding: 10px;
  background: #79aed1;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
}

button:hover {
  background: #6a9dbe;
}
</style>