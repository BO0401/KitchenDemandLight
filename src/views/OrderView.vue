<template>
  <div class="order-view">
    <h1>订单提交</h1>
    <div class="materials">
      <MaterialCard
        v-for="(mat, idx) in materials"
        :key="mat.name"
        v-model:quantity="materials[idx].quantity"
        :name="mat.name"
      />
    </div>
    <div class="contact-form">
      <input v-model="contact" placeholder="联系方式" />
      <input v-model="address" placeholder="送货地址" />
    </div>
    <SubmitButton :disabled="!canSubmit" @click="submitOrder" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useOrderStore } from '../stores/orderStore';
import MaterialCard from '../components/MaterialCard.vue';
import SubmitButton from '../components/SubmitButton.vue';

const store = useOrderStore();
const materials = ref([
  { name: '土豆', quantity: 0 },
  { name: '西红柿', quantity: 0 },
  { name: '鸡蛋', quantity: 0 },
]);
const contact = ref('');
const address = ref('');

const canSubmit = computed(() =>
  materials.value.some(m => m.quantity > 0) && contact.value && address.value
);

function submitOrder() {
  store.setMaterials(materials.value);
  store.setContact(contact.value);
  store.setAddress(address.value);
  // 保存订单到localStorage
  const order = {
    materials: JSON.parse(JSON.stringify(materials.value)),
    contact: contact.value,
    address: address.value,
    time: new Date().toLocaleString(),
    status: '待处理',
  };
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));
  alert('订单已提交！');
  // 可扩展为后端提交
}
</script>

<style scoped>
.order-view {
  max-width: 400px;
  margin: 32px auto;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px #0001;
  padding: 24px;
}
.materials {
  margin-bottom: 16px;
}
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 16px;
}
input {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 6px;
}
</style> 