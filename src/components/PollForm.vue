<template>
  <div class="poll-form">
    <h2>创建投票</h2>

    <input v-model="form.title" placeholder="标题" />
    <textarea v-model="form.description" placeholder="描述"></textarea>

    <div class="options-box">
      <h4>投票选项</h4>
      <div v-for="(opt, idx) in form.options" :key="idx" class="option-item">
        <!-- 编辑模式 → 禁用输入框，不能改选项 -->
        <input v-model="form.options[idx].text" placeholder="选项" :disabled="editMode" />

        <!-- 编辑模式 → 不显示删除按钮 -->
        <button @click="delOption(idx)" v-if="!editMode && form.options.length > 2" class="del-btn">
          删除
        </button>
      </div>

      <!-- 编辑模式 → 不显示添加按钮 -->
      <button @click="addOption" class="add-btn" v-if="!editMode">
        + 添加选项
      </button>
    </div>

    <input type="datetime-local" v-model="deadline" />
    <button @click="submit" class="submit-btn">提交</button>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
const props = defineProps({
  initialData: { type: Object, default: () => ({}) },
  editMode: { type: Boolean, default: false } // 编辑模式
})
const emit = defineEmits(['submit'])

const form = reactive({
  title: props.initialData.title || '',
  description: props.initialData.description || '',
  options: props.initialData.options || [
    { id: Date.now() + 1, text: '', votes: 0 },
    { id: Date.now() + 2, text: '', votes: 0 }
  ]
})

const deadline = ref(
  props.initialData.deadline
    ? new Date(props.initialData.deadline).toISOString().slice(0, 16)
    : ''
)

//提交 + 完整表单验证
const submit = () => {
  // 1. 标题不能为空
  if (!form.title.trim()) {
    alert('请输入投票标题')
    return
  }

  //描述不能为空
  if (!form.description.trim()) {
    alert('请输入投票描述')
    return
  }

  //至少2个选项
  //每个选项文本不能为空
  for (let opt of form.options) {
    if (!opt.text.trim()) {
      alert('所有选项都必须填写内容')
      return
    }
  }

  //必须选择截止时间
  if (!deadline.value) {
    alert('请选择截止时间')
    return
  }

  //截止时间必须在未来
  const selectTime = new Date(deadline.value).getTime()
  const now = Date.now()
  if (selectTime <= now) {
    alert('截止时间必须是未来的时间')
    return
  }

  //所有验证通过，提交数据
  emit('submit', {
    ...form,
    deadline: selectTime
  })
}

const addOption = () => {
  form.options.push({
    id: Date.now(),
    text: '',
    votes: 0
  })
}

const delOption = (index) => {
  form.options.splice(index, 1)
}
</script>

<style scoped>
.poll-form {
  max-width: 600px;
  margin: 10% auto;
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  background: #fff;
  border-radius: 12px;
}

.poll-form h2 {
  text-align: center;
  color: #333;
  margin-bottom: 10px;
}

input,
textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #e3eef5;
  border-radius: 8px;
  font-size: 14px;
  box-sizing: border-box;
}

.option-item {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 6px;
}

.option-item input {
  flex: 1;
}

.add-btn {
  background: #a5c7de;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
}

.del-btn {
  background: #ff6b6b;
  color: #fff;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
}

.submit-btn {
  width: 100%;
  background: #a5c7de;
  color: #fff;
  padding: 14px;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  margin-top: 5px;
  cursor: pointer;
}

.submit-btn:hover {
  opacity: 0.9;
}
</style>