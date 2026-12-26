// 食材目录常量：计量单位与食材分类

/** 计量单位（按后厨常用顺序） */
export const MEASUREMENT_UNITS = [
  '斤',
  '公斤',
  '克',
  '个',
  '袋',
  '箱',
  '把',
  '瓶',
  '桶',
  '份',
] as const;

/** 食材分类 */
export const MATERIAL_CATEGORIES = [
  '蔬菜',
  '水果',
  '肉禽',
  '水产',
  '蛋奶',
  '粮油',
  '调味品',
  '干货',
  '其他',
] as const;

/** 计量单位联合类型 */
export type MeasurementUnit = (typeof MEASUREMENT_UNITS)[number];

/** 食材分类联合类型 */
export type MaterialCategory = (typeof MATERIAL_CATEGORIES)[number];
