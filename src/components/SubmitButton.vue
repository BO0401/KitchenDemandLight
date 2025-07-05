<template>
  <button class="submit-btn" :disabled="disabled" @click="$emit('click')">
    <slot>提交订单</slot>
  </button>
</template>

<script setup lang="ts">
defineProps<{ disabled?: boolean }>();
</script>

<style scoped>
.submit-btn {
  width: 100%;
  padding: 12px;
  background: #409eff;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
}
.submit-btn:disabled {
  background: #bcdcff;
  cursor: not-allowed;
}
</style> 