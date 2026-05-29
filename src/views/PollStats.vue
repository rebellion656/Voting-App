<template>
  <div>
    <h2>统计</h2>
    <ResultChart :options="poll.options" :total="poll.totalVotes" />
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { getPollById } from '../utils/pollData'
import ResultChart from '../components/ResultChart.vue'

const route = useRoute()
const poll = getPollById(route.params.id)
</script>