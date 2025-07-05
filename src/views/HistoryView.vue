<template>
  <div class="history-view">
    <h1>历史订单记录</h1>
    <button class="export-btn" @click="exportCSV" v-if="orders.length">导出CSV</button>
    <table v-if="orders.length" class="order-table">
      <thead>
        <tr>
          <th>提交时间</th>
          <th>食材</th>
          <th>数量</th>
          <th>联系方式</th>
          <th>送货地址</th>
          <th>订单状态</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(order, idx) in orders" :key="idx">
          <td>{{ order.time }}</td>
          <td>
            <ul>
              <li v-for="mat in order.materials" :key="mat.name">{{ mat.name }}</li>
            </ul>
          </td>
          <td>
            <ul>
              <li v-for="mat in order.materials" :key="mat.name">{{ mat.quantity }}</li>
            </ul>
          </td>
          <td>{{ order.contact }}</td>
          <td>{{ order.address }}</td>
          <td>
            <span v-if="!isAdmin">{{ order.status }}</span>
            <select v-else v-model="orders[idx].status" @change="updateStatus(idx)">
              <option value="待处理">待处理</option>
              <option value="已完成">已完成</option>
            </select>
          </td>
        </tr>
      </tbody>
    </table>
    <div v-else class="empty">暂无历史订单</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
const orders = ref<any[]>([]);
const isAdmin = ref(false);
onMounted(() => {
  orders.value = JSON.parse(localStorage.getItem('orders') || '[]').reverse();
  // 简单模拟：通过URL参数?admin=1判断是否为管理员
  isAdmin.value = window.location.search.includes('admin=1');
});

function updateStatus(idx:number) {
  // 由于reverse，需重新reverse后存储
  const raw = [...orders.value].reverse();
  raw[raw.length-1-idx].status = orders.value[idx].status;
  localStorage.setItem('orders', JSON.stringify(raw));
}

function exportCSV() {
  if (!orders.value.length) return;
  let csv = '提交时间,食材,数量,联系方式,送货地址\n';
  orders.value.forEach(order => {
    const names = order.materials.map((m:any) => m.name).join('|');
    const qtys = order.materials.map((m:any) => m.quantity).join('|');
    csv += `"${order.time}","${names}","${qtys}","${order.contact}","${order.address}"\n`;
  });
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'orders.csv';
  a.click();
  URL.revokeObjectURL(url);
}
</script>

<style scoped>
.history-view {
  max-width: 900px;
  margin: 32px auto;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px #0001;
  padding: 24px;
}
.order-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 16px;
}
.order-table th, .order-table td {
  border: 1px solid #eee;
  padding: 8px 12px;
  text-align: center;
}
.order-table th {
  background: #f5f7fa;
}
.empty {
  text-align: center;
  color: #888;
  margin-top: 32px;
}
.export-btn {
  margin-bottom: 16px;
  padding: 8px 20px;
  background: #409eff;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
}
.export-btn:hover {
  background: #3076c9;
}
</style> 