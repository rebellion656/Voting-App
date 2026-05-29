<template>
  <PollForm @submit="handleCreate" />
</template>

<script setup>
import { getCurrentUserId } from '../utils/auth'
import { createPoll } from '../utils/pollData'
import { useRouter } from 'vue-router'
import PollForm from '../components/PollForm.vue'

const router = useRouter()
const userId = getCurrentUserId()

const handleCreate = (data) => {
  const poll = {
    id: Date.now(),   //投票ID（唯⼀标识）
    ...data,    //把PollForm的数据全部拷贝进来
    creatorId: userId,
    status: 'active',
    voters: [],
    totalVotes: 0,
    createTime: Date.now()
  }
  createPoll(poll)
  router.push('/my-polls')
}
</script>