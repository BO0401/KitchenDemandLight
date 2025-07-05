import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import HomeView from './views/HomeView.vue';
import OrderView from './views/OrderView.vue';
import HistoryView from './views/HistoryView.vue';

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/order', name: 'Order', component: OrderView },
  { path: '/history', name: 'History', component: HistoryView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router; 