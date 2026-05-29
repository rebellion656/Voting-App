<template>
  <div class="my-polls-page">
    <!-- 用户信息栏 -->
    <div class="user-info">
      <span>当前登录：用户 {{ userId }}</span>
      <button @click="handleLogout" class="logout-btn">退出登录</button>
    </div>

    <h2 class="page-title">我创建的投票</h2>

    <!-- 投票列表 -->
    <div class="poll-item" v-for="p in myPolls" :key="p.id">
      <div class="poll-header">
        <h3>{{ p.title }}</h3>
        <span class="status" :class="p.status === 'active' ? 'active' : 'ended'">
          {{ p.status === 'active' ? '进行中' : '已结束' }}
        </span>
      </div>

      <div class="poll-info">
        <p>总票数：{{ p.totalVotes }}</p>
        <p>创建时间：{{ formatTime(p.createTime) }}</p>
      </div>

      <div class="btn-group">
        <button @click="() => router.push(`/stats/${p.id}`)" class="btn primary">查看统计</button>
        <button @click="() => router.push(`/edit-poll/${p.id}`)" class="btn edit">编辑</button>
        <button @click="del(p.id)" class="btn delete">删除</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { getMyPolls, deletePoll } from '../utils/pollData'
import { getCurrentUserId, isAuthenticated, logout } from '../utils/auth'

const router = useRouter()
const isLogin = isAuthenticated()
const userId = getCurrentUserId()
const myPolls = getMyPolls(userId)

// 退出登录
const handleLogout = () => {
  if (confirm('确定要退出吗？')) {
    logout()
    router.push('/login')
  }
}

// 删除投票
const del = (id) => {
  if (confirm('确定删除？')) {
    deletePoll(id)
    window.location.reload()
  }
}

// 时间格式化
const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  return date.toLocaleString()
}
</script>

<style scoped>
/* 页面整体 */
.my-polls-page {
  max-width: 800px;
  margin: 30px auto;
  padding: 0 20px;
}

/* 用户信息栏 */
.user-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  background: #a5c7de;
  color: #fff;
  border-radius: 8px;
  margin-bottom: 30px;
  font-size: 15px;
}

/* 退出按钮 */
.logout-btn {
  background: rgba(255, 255, 255, 0.3);
  color: #fff;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.logout-btn:hover {
  background: rgba(255, 255, 255, 0.45);
}

/* 页面标题 */
.page-title {
  font-size: 24px;
  color: #3a4e5f;
  margin-bottom: 24px;
  padding-left: 10px;
  border-left: 4px solid #a5c7de;
}

/* 投票卡片 */
.poll-item {
  background: #fff;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 10px rgba(165, 199, 222, 0.15);
  border: 1px solid #eef5fa;
}

/* 标题 + 状态 */
.poll-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.poll-header h3 {
  margin: 0;
  font-size: 18px;
  color: #333;
}

/* 状态标签 */
.status {
  padding: 5px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.status.active {
  background: #e6f7ef;
  color: #009e59;
}

.status.ended {
  background: #ffebee;
  color: #d32f2f;
}

/* 投票信息 */
.poll-info {
  color: #666;
  font-size: 14px;
  margin-bottom: 18px;
}

.poll-info p {
  margin: 4px 0;
}

/* 按钮组 */
.btn-group {
  display: flex;
  gap: 10px;
}

.btn {
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.btn.primary {
  background: #a5c7de;
  color: #fff;
}

.btn.primary:hover {
  background: #8bb4d1;
}

.btn.edit {
  background: #f0f8ff;
  color: #3a4e5f;
}

.btn.edit:hover {
  background: #e1efff;
}

.btn.delete {
  background: #fff0f0;
  color: #d32f2f;
}

.btn.delete:hover {
  background: #ffe1e1;
}
</style>