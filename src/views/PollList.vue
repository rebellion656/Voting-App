<template>
  <div class="Poll-list">
    <h2>投票列表</h2>
    <!--筛选-->
    <div class="filter-bar">
      <!--全部/进行中/已结束-->
      <div class="status-filter">
        <label>状态：</label>
        <button v-for="item in statusOptions" :key="item.value" @click="statusFilter = item.value"
          :class="{ active: statusFilter === item.value }">
          {{ item.label }}
        </button>
      </div>

      <!--搜索框：按标题搜索-->
      <div class="search-box">
        <input v-model="searchKey" type="text" placeholder="输入标题搜索..." />
      </div>
    </div>
    <div class="list">
      <PollCard v-for="p in filteredPolls" :key="p.id" :poll="p" />
    </div>
  </div>
</template>

<script setup>
import { getPolls } from '../utils/pollData'
import PollCard from '../components/PollCard.vue'
import { ref, computed } from 'vue'
const polls = getPolls()

// 状态筛选
const statusFilter = ref('all') // 默认：全部
const statusOptions = [
  { label: '全部', value: 'all' },
  { label: '进行中', value: 'active' },
  { label: '已结束', value: 'ended' }
]

// 搜索关键词
const searchKey = ref('')

//计算属性：过滤后的列表
const filteredPolls = computed(() => {
  return polls.filter(p => {
    //状态筛选
    const matchStatus = statusFilter.value === 'all'
      ? true
      : p.status === statusFilter.value

    //标题搜索（不区分大小写）
    const matchSearch = p.title
      .toLowerCase()
      .includes(searchKey.value.toLowerCase())

    return matchStatus && matchSearch
  })
})
</script>
<style scoped>
.Poll-list {
  max-width: 80%;
  margin: 0 auto;
}

h2 {
  color: #444
}

.list {
  display: flex;
  flex-wrap: wrap;
  /*超出宽度自动换行*/
  gap: 20px;
  /*卡片之间的间距*/
  padding: 10px;
}

.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin: 16px 0;
  padding: 12px;
  background: #f9fafc;
  border-radius: 8px;
}

.status-filter {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-filter button {
  padding: 4px 12px;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
}

.status-filter button.active {
  background: #42b983;
  color: #fff;
  border-color: #42b983;
}

.search-box input {
  padding: 6px 12px;
  width: 260px;
  border: 1px solid #ddd;
  border-radius: 6px;
  outline: none;
}

.search-box input:focus {
  border-color: #a5c7de;
}
</style>