<template>
  <div class="material-list">
    <section v-for="group in groupedMaterials" :key="group.category" class="material-group">
      <h3 class="material-group__title">{{ group.category }}</h3>
      <ul class="material-group__items">
        <li v-for="item in group.items" :key="item.id" class="material-item">
          <span class="material-item__name">{{ item.name }}</span>
          <span class="material-item__unit">{{ item.unit }}</span>
        </li>
      </ul>
    </section>
    <p v-if="groupedMaterials.length === 0" class="material-list__empty">暂无食材</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { MATERIAL_CATEGORIES } from '../constants/catalog';
import type { Material } from '../types';

const props = defineProps<{ materials: Material[] }>();

/** 按分类常量顺序分组；常量外的分类排在末尾 */
const groupedMaterials = computed(() => {
  const byCategory = new Map<string, Material[]>();
  for (const item of props.materials) {
    const list = byCategory.get(item.category) ?? [];
    list.push(item);
    byCategory.set(item.category, list);
  }

  const groups = MATERIAL_CATEGORIES.filter((category) => byCategory.has(category)).map(
    (category) => ({ category: category as string, items: byCategory.get(category) ?? [] })
  );

  const known = new Set<string>(MATERIAL_CATEGORIES);
  for (const [category, items] of byCategory) {
    if (!known.has(category)) groups.push({ category, items });
  }
  return groups;
});
</script>

<style scoped>
.material-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}
.material-group__title {
  margin: 0 0 var(--space-sm);
  font-size: var(--font-size-lg);
  color: var(--color-text);
}
.material-group__items {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}
.material-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-sm) var(--space-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}
.material-item__name {
  color: var(--color-text);
}
.material-item__unit {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}
.material-list__empty {
  margin: 0;
  padding: var(--space-xl);
  text-align: center;
  color: var(--color-text-muted);
  background: var(--color-surface);
  border-radius: var(--radius-lg);
}
</style>
