<template>
  <PollForm :initial-data="poll" :edit-mode="true" @submit="handleUpdate" />
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { getPollById, updatePoll, isCreator } from '../utils/pollData'
import { getCurrentUserId } from '../utils/auth'
import PollForm from '../components/PollForm.vue'

const route = useRoute()
const router = useRouter()
const id = route.params.id
const poll = getPollById(id)
const userId = getCurrentUserId()

// 不是创建者禁止编辑
if (!isCreator(id, userId)) {
  alert('无权限')
  router.push('/')
}

const handleUpdate = (data) => {
  const now = Date.now()
  data.status = data.deadline > now ? 'active' : 'ended'
  updatePoll(id, data)
  router.push('/my-polls')
}
</script>