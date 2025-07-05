<template>
  <div class="material-card">
    <span>{{ name }}</span>
    <input type="number" min="0" v-model.number="quantityValue" />
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits, ref, watch } from 'vue';
const props = defineProps<{ name: string; quantity: number }>();
const emit = defineEmits(['update:quantity']);

const quantityValue = ref(props.quantity);

watch(() => props.quantity, (val) => {
  quantityValue.value = val;
});
watch(quantityValue, (val) => {
  emit('update:quantity', val);
});
</script>

<style scoped>
.material-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f5f5f5;
  padding: 10px 16px;
  border-radius: 8px;
  margin-bottom: 8px;
}
input[type='number'] {
  width: 60px;
  padding: 4px;
  border-radius: 4px;
  border: 1px solid #ccc;
}
</style> 