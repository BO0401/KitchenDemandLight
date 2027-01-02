// 食材目录 store：列表 / 增 / 删 / 改 / 本地持久化

import { defineStore } from 'pinia';
import type { Material } from '../types';
import { SEED_MATERIALS } from '../data/seedMaterials';
import { readMaterials, writeMaterials } from '../utils/storage';

/** 生成目录内唯一 id */
function generateId(): string {
  return `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/** 目录条目输入：id 可选，省略时自动生成 */
export type MaterialInput = Omit<Material, 'id'> & { id?: string };

/** 名称模糊匹配：空关键词匹配全部，忽略大小写 */
function matchesSearch(material: Material, keyword: string): boolean {
  return !keyword || material.name.toLowerCase().includes(keyword);
}

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    materials: [] as Material[],
    searchQuery: '',
    categoryFilter: '',
  }),
  getters: {
    /** 按 searchQuery 对名称做子串搜索 */
    searchResults(state): Material[] {
      const keyword = state.searchQuery.trim().toLowerCase();
      return state.materials.filter((m) => matchesSearch(m, keyword));
    },

    /** 搜索结果与分类过滤叠加；categoryFilter 为空表示全部分类 */
    filteredMaterials(state): Material[] {
      const keyword = state.searchQuery.trim().toLowerCase();
      return state.materials.filter(
        (m) =>
          matchesSearch(m, keyword) &&
          (!state.categoryFilter || m.category === state.categoryFilter)
      );
    },
  },
  actions: {
    setSearchQuery(query: string): void {
      this.searchQuery = query;
    },

    setCategoryFilter(category: string): void {
      this.categoryFilter = category;
    },

    resetFilters(): void {
      this.searchQuery = '';
      this.categoryFilter = '';
    },

    /** 持久化当前列表到 localStorage */
    persist(): boolean {
      return writeMaterials(this.materials);
    },

    /** 从本地存储加载；无记录时用种子数据初始化并落盘 */
    load(): void {
      const stored = readMaterials();
      if (stored === null) {
        this.materials = SEED_MATERIALS.map((m) => ({ ...m }));
        this.persist();
      } else {
        this.materials = stored;
      }
    },

    /** 按 id 查找食材 */
    getById(id: string): Material | null {
      return this.materials.find((m) => m.id === id) ?? null;
    },

    /** 新增食材；空名称或重复 id 时拒绝，自动分配新 id */
    addMaterial(input: MaterialInput): Material | null {
      const name = input.name.trim();
      if (!name) return null;
      const id = input.id && !this.getById(input.id) ? input.id : generateId();
      const material: Material = {
        id,
        name,
        category: input.category,
        unit: input.unit,
      };
      this.materials.push(material);
      this.persist();
      return material;
    },

    /** 更新食材（id 不可变）；空名称或不存在时返回 false */
    updateMaterial(id: string, patch: Partial<Omit<Material, 'id'>>): boolean {
      const index = this.materials.findIndex((m) => m.id === id);
      if (index === -1) return false;
      const current = this.materials[index];
      const name = patch.name !== undefined ? patch.name.trim() : current.name;
      if (!name) return false;
      this.materials[index] = {
        ...current,
        ...patch,
        name,
        id: current.id,
      };
      this.persist();
      return true;
    },

    /** 删除食材；不存在时返回 false */
    removeMaterial(id: string): boolean {
      const index = this.materials.findIndex((m) => m.id === id);
      if (index === -1) return false;
      this.materials.splice(index, 1);
      this.persist();
      return true;
    },
  },
});

export default useCatalogStore;
