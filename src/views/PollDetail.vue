<template>
  <div class="detail-container">
    <div class="card">
      <h2>{{ poll.title }}</h2>
      <p>{{ poll.description }}</p>
      <span class="status" :class="poll.status === 'active' ? 'active' : 'ended'">
        {{ poll.status === 'active' ? '进行中' : '已结束' }}</span>
      <div class="total-votes">总票数：{{ poll.totalVotes }}</div>
      <p>截止时间：{{ formatTime(poll.deadline) }}</p>
    </div>


    <!--未登-->
    <div v-if="!isLogin">请登录后投票</div>

    <!--已投/已结束→显示结果-->
    <ResultChart v-else-if="voted || poll.status === 'ended'" :options="poll.options" :total="poll.totalVotes" />

    <!--可投票-->
    <VoteOption v-for="opt in poll.options" :key="opt.id" :option="opt" @vote="doVote(opt.id)" />
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { getPollById, vote, hasVoted } from '../utils/pollData'
import { isAuthenticated, getCurrentUserId } from '../utils/auth'
import VoteOption from '../components/VoteOption.vue'
import ResultChart from '../components/ResultChart.vue'

const route = useRoute()
const id = route.params.id
const poll = getPollById(id)
const isLogin = isAuthenticated()
const userId = getCurrentUserId()
const voted = hasVoted(id, userId)

// 投票
const doVote = (optionId) => {
    if (!isLogin) {
    alert('请登录后再投票！')
    return
  }
  const ok = vote(id, optionId, userId)
  ok ? alert('投票成功') : alert('投票失败')
  window.location.reload()
}
//时间格式化函
const formatTime = (timestamp) => {
  if (!timestamp) return '无截止时间'
  const date = new Date(timestamp)
  return date.toLocaleString() // 输出：2025/6/23 12:30:00
}
</script>
<style scoped>
.detail-container {
  max-width: 700px;
  margin: 30px auto;
  padding: 0 15px;
}

.card {
  background: #fff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.07);
  margin-bottom: 20px;
}

.card h2 {
  margin: 0 0 10px 0;
  color: #333;
}

.desc {
  color: #666;
  line-height: 1.6;
}

.status {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  margin: 5px 0;
}

.status.active {
  background: #e6f7ef;
  color: #009e59;
}

.status.ended {
  background: #ffebee;
  color: #d32f2f;
}
</style>