<template>
  <div class="card" @click="goDetail">
    <h3>{{ poll.title }}</h3>
    <p class="desc">{{ poll.description.length > 100 ? poll.description.slice(0, 100) + '...' : poll.description }}</p>
    <span class="status" :class="poll.status === 'active' ? 'active' : 'ended'">
      {{ poll.status === 'active' ? '进行中' : '已结束' }}
    </span>
    <p>总票数：{{ poll.totalVotes }}</p>
    <p>截止时间：{{ formatTime(poll.deadline) }}</p>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { computed } from 'vue'
const router = useRouter()
const props = defineProps({ poll: { type: Object, required: true } })

const goDetail = () => {
  router.push(`/polls/${props.poll.id}`)
}
// 自动计算状态：截止时间>当前时间,进行中
const pollStatus = computed(() => {
  const now = Date.now()
  return props.poll.deadline > now ? 'active' : 'ended'
})
//时间格式化函
const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  return date.toLocaleString() // 输出：2025/6/23 12:30:00
}
</script>

<style scoped>
.card {
  width: calc(28% - 14px);

  padding: 20px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #e3eef5;
  margin: 12px 0;
  cursor: pointer;
  transition: 0.2s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.card:hover {
  border-color: #a5c7de;
  transform: translateY(-2px);
}

.desc {
  color: #666;
  line-height: 1.4;
  white-space: normal;
  word-wrap: break-word;
  overflow: hidden;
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

h3 {
  margin: 0 0 10px 0;
  color: #333;
}

p {
  margin: 6px 0;
  color: #555;
}
</style>