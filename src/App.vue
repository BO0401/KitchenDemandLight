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
@import './styles/tokens.css';

body {
  margin: 0;
  font-family: var(--font-family);
  background: var(--color-bg);
}
.nav {
  display: flex;
  gap: var(--space-xl);
  justify-content: center;
  padding: var(--space-lg) 0;
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  margin-bottom: var(--space-xl);
  border-radius: 0 0 var(--radius-xl) var(--radius-xl);
}
.nav a {
  color: var(--color-primary);
  text-decoration: none;
  font-weight: bold;
}
.nav a.router-link-exact-active {
  color: var(--color-text);
}
</style>
