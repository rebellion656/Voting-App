<template>
  <div class="vote-result">
    <div class="progress-section">
      <div v-for="opt in options" :key="opt.id" class="bar-box">
        <span class="label">{{ opt.text }}</span>
        <div class="bar">
          <div class="fill" :style="{ width: getPercent(opt.votes) + '%' }"></div>
        </div>
        <span class="votes">{{ opt.votes }}</span>
      </div>
    </div>

    <!--柱状图-->
    <div class="chart-section">
      <h3>投票统计（柱状图）</h3>
      <div class="chart-wrapper">
        <div v-for="opt in options" :key="opt.id" class="chart-item">
          <div class="chart-bar">
            <div class="chart-fill" :style="{ height: getPercent(opt.votes) + '%' }">
              <span class="chart-percent">{{ getPercent(opt.votes).toFixed(1) }}%</span>
            </div>
          </div>
          <span class="chart-label">{{ opt.text }}</span>
          <span class="chart-value">{{ opt.votes }}票</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  options: { type: Array, required: true },
  total: { type: Number, required: true },
})

//除以0保护
function getPercent(votes) {
  if (props.total === 0) return 0
  return (votes / props.total) * 100
}
</script>

<style scoped>
.vote-result {
  max-width: 600px;
  margin: 20px auto;
  padding: 20px;
}

/*进度条区域*/
.progress-section {
  margin-bottom: 40px;
}

.bar-box {
  display: flex;
  align-items: center;
  margin: 12px 0;
}

.label {
  width: 80px;
  font-weight: 500;
}

.bar {
  flex: 1;
  height: 14px;
  background: #f1f1f1;
  margin: 0 12px;
  border-radius: 7px;
  overflow: hidden;
}

/*进度条动画：从左到右*/
.fill {
  height: 100%;
  background: #42b983;
  border-radius: 7px;
  transition: width 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.votes {
  width: 40px;
  text-align: right;
  font-weight: 500;
}

/*柱状图区域*/
.chart-section h3 {
  margin-bottom: 20px;
}

.chart-wrapper {
  display: flex;
  align-items: flex-end;
  gap: 20px;
  height: 220px;
}

.chart-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/*柱状图容器*/
.chart-bar {
  width: 100%;
  height: 180px;
  background: #d9d7d7;
  border-radius: 4px 4px 0 0;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  /*让柱子从下往上*/
}

/*柱状图动画：从下往上生长*/
.chart-fill {
  width: 100%;
  background: #42b983;
  border-radius: 4px 4px 0 0;
  transition: height 0.9s cubic-bezier(0.34, 1.56, 1);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 5px;
  color: white;
  font-size: 12px;
  font-weight: bold;
}

.chart-label {
  margin-top: 8px;
  font-size: 13px;
}

.chart-value {
  font-size: 12px;
  color: #666;
}
</style>