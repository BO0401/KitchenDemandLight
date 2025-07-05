import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import HomeView from './views/HomeView.vue';
import OrderView from './views/OrderView.vue';

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/order', name: 'Order', component: OrderView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router; 