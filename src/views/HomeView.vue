<template>
  <div class="home-view">
    <h1>资质展示</h1>
    <div class="carousel">
      <img v-for="(img, idx) in images" :key="idx" :src="img" class="carousel-img" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
// 假设图片放在 assets/qualifyImages 目录
const images = ref([
  new URL('../assets/qualifyImages/1.jpg', import.meta.url).href,
  new URL('../assets/qualifyImages/2.jpg', import.meta.url).href,
  new URL('../assets/qualifyImages/3.jpg', import.meta.url).href,
]);
</script>

<style scoped>
.home-view {
  text-align: center;
}
.carousel {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 24px;
}
.carousel-img {
  width: 200px;
  height: 120px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 2px 8px #0001;
}
</style> 