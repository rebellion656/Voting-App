<template>
  <!--投票选项-->
  <div class="option" @click="handleVote"
    :style="{ opacity: props.disabled ? 0.6 : 1, cursor: props.disabled ? 'not-allowed' : 'pointer' }">
    <span>{{ option.text }} ({{ option.votes }}票)</span>
  </div>
</template>

<script setup>
const props = defineProps({
  option: { type: Object, required: true },
  disabled: { type: Boolean, default: false }
})
const emit = defineEmits(['vote'])

const handleVote = () => {
  if (props.disabled) return
  emit('vote', props.option.id)
}
</script>

<style scoped>
.option {
  padding: 10px;
  margin: 8px 0;
  background: #f5f5f5;
  border-radius: 6px;
}
</style>