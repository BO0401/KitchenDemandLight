// 常用食材种子数据：20 项，供食材目录首次初始化使用

import type { Material } from '../types';
import type { MaterialCategory, MeasurementUnit } from '../constants/catalog';

/** 种子食材条目：分类与单位限定在目录常量内，同时兼容 Material 类型 */
export type SeedMaterial = Material & {
  category: MaterialCategory;
  unit: MeasurementUnit;
};

/** 20 项常用食材（id 稳定且唯一） */
export const SEED_MATERIALS: SeedMaterial[] = [
  { id: 'potato', name: '土豆', category: '蔬菜', unit: '斤' },
  { id: 'tomato', name: '西红柿', category: '蔬菜', unit: '斤' },
  { id: 'cabbage', name: '大白菜', category: '蔬菜', unit: '斤' },
  { id: 'green-pepper', name: '青椒', category: '蔬菜', unit: '斤' },
  { id: 'cucumber', name: '黄瓜', category: '蔬菜', unit: '斤' },
  { id: 'spinach', name: '菠菜', category: '蔬菜', unit: '把' },
  { id: 'apple', name: '苹果', category: '水果', unit: '斤' },
  { id: 'pork', name: '猪肉', category: '肉禽', unit: '斤' },
  { id: 'chicken-breast', name: '鸡胸肉', category: '肉禽', unit: '公斤' },
  { id: 'beef', name: '牛肉', category: '肉禽', unit: '斤' },
  { id: 'grass-carp', name: '草鱼', category: '水产', unit: '斤' },
  { id: 'shrimp', name: '基围虾', category: '水产', unit: '斤' },
  { id: 'egg', name: '鸡蛋', category: '蛋奶', unit: '个' },
  { id: 'milk', name: '牛奶', category: '蛋奶', unit: '瓶' },
  { id: 'rice', name: '大米', category: '粮油', unit: '袋' },
  { id: 'cooking-oil', name: '食用油', category: '粮油', unit: '桶' },
  { id: 'flour', name: '面粉', category: '粮油', unit: '袋' },
  { id: 'salt', name: '食盐', category: '调味品', unit: '袋' },
  { id: 'soy-sauce', name: '生抽', category: '调味品', unit: '瓶' },
  { id: 'dried-mushroom', name: '干香菇', category: '干货', unit: '斤' },
];

export default SEED_MATERIALS;
