<template>
  <div class="home-view">
    <h1>资质展示</h1>
    <p class="notice">资质证照图片暂缺，以下为文字说明占位。</p>
    <ul class="qualify-list">
      <li v-for="item in qualifications" :key="item.title" class="qualify-card">
        <h2>{{ item.title }}</h2>
        <p>{{ item.description }}</p>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const qualifications = [
  { title: '食品经营许可证', description: '资质说明占位，待补充证照编号与有效期。' },
  { title: '营业执照', description: '资质说明占位，待补充登记信息。' },
  { title: '供货资质证明', description: '资质说明占位，待补充检验与认证信息。' },
];
</script>

<style scoped>
.home-view {
  text-align: center;
}
.notice {
  color: #666;
  font-size: 14px;
  margin: 8px 0 24px;
}
.qualify-list {
  list-style: none;
  padding: 0;
  margin: 0 auto;
  max-width: 720px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.qualify-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px 24px;
  box-shadow: 0 2px 8px #0001;
  text-align: left;
}
.qualify-card h2 {
  margin: 0 0 8px;
  font-size: 18px;
}
.qualify-card p {
  margin: 0;
  color: #666;
  font-size: 14px;
}
</style>
