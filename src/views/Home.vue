<template>
  <div class="home">
    <div class="home-header">
      <h1>Poll 在线投票系统</h1>
      <p>集结趣味投票，汇聚多样想法</p>
      <router-link to="/polls" class="btn-all">查看全部投票</router-link>
    </div>
    <div class="section">
      <h2>热门投票</h2>
      <div class="card-list">
        <PollCard v-for="item in hotPolls" :key="item.id" :poll="item" />
      </div>
      <div class="section">
        <h2>最新投票</h2>
        <div class="card-list">
          <PollCard v-for="item in newPolls" :key="item.id" :poll="item" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getPolls } from '../utils/pollData'
const polls = getPolls()
import PollCard from '../components/PollCard.vue'
//热门投票
const hotPolls = [...polls]
  .sort((a, b) => b.totalVotes - a.totalVotes)
  .slice(0, 3)
//最新投票
const newPolls = [...polls]
  .sort((a, b) => b.createTime - a.createTime)
  .slice(0, 3)
</script>

<style scoped>
.home {
  max-width: 80%;
  margin: 0 auto;
  padding: 30px 20px;
}

.home-header {
  text-align: center;
  margin-bottom: 40px;
}

.home-header h1 {
  color: #444;
  font-size: 32px;
  margin-bottom: 10px;
}

.home-header p {
  font-size: 16px;
  color: #666;
  margin-bottom: 20px;
}

.btn-all {
  display: inline-block;
  padding: 10px 20px;
  background-color: #a5c7de;
  color: #fff;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 500;
  transition: background 0.3s;
}

.btn-all:hover {
  background-color: #8bb4d1;
}

.section h2 {
  font-size: 22px;
  color: #444;
  margin-bottom: 20px;
  padding-left: 8px;
  border-left: 4px solid #a5c7de;
}

.card-list {
  display: flex;
  flex-wrap: wrap;
  /*超出宽度自动换行*/
  gap: 20px;
  /*卡片之间的间距*/
  padding: 10px;
}
</style>