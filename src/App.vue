<template>
  <nav class="nav">
    <router-link to="/">资质轮播</router-link>
    <router-link to="/order">订单提交</router-link>
    <router-link to="/history">历史记录</router-link>
  </nav>
  <router-view />
</template>

<script setup lang="ts">
</script>

<style>
body {
  margin: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f7f7f7;
}
.nav {
  display: flex;
  gap: 24px;
  justify-content: center;
  padding: 16px 0;
  background: #fff;
  box-shadow: 0 2px 8px #0001;
  margin-bottom: 24px;
  border-radius: 0 0 12px 12px;
}
.nav a {
  color: #409eff;
  text-decoration: none;
  font-weight: bold;
}
.nav a.router-link-exact-active {
  color: #222;
}
</style> 