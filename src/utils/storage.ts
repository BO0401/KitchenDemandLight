// 统一 localStorage 读写封装：异常保护 + schema 版本号

import type { Material, Order, SchemaVersion } from '../types';

/** 本地存储键名（沿用旧 orders 键，保证历史数据可读） */
export const STORAGE_KEYS = {
  ORDERS: 'orders',
  MATERIALS: 'materials',
  SCHEMA_VERSION: 'schema_version',
} as const;

/** 当前数据结构版本 */
export const CURRENT_SCHEMA_VERSION = 1;

function isStorageAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && !!window.localStorage;
  } catch {
    return false;
  }
}

/** 读取并解析 JSON，失败时返回 fallback */
export function readJSON<T>(key: string, fallback: T): T {
  try {
    if (!isStorageAvailable()) return fallback;
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** 序列化并写入 JSON，返回是否成功 */
export function writeJSON<T>(key: string, value: T): boolean {
  try {
    if (!isStorageAvailable()) return false;
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/** 读取 schema 版本（无记录时视为 v0，即旧数据） */
export function getSchemaVersion(): SchemaVersion {
  return readJSON<SchemaVersion>(STORAGE_KEYS.SCHEMA_VERSION, { version: 0 });
}

/** 写入 schema 版本 */
export function setSchemaVersion(version = CURRENT_SCHEMA_VERSION): boolean {
  return writeJSON<SchemaVersion>(STORAGE_KEYS.SCHEMA_VERSION, {
    version,
    updatedAt: new Date().toISOString(),
  });
}

/** 读取订单列表：兼容旧 localStorage['orders'] 裸数组结构 */
export function readOrders(): Order[] {
  const data = readJSON<unknown>(STORAGE_KEYS.ORDERS, []);
  return Array.isArray(data) ? (data as Order[]) : [];
}

/** 写入订单列表 */
export function writeOrders(orders: Order[]): boolean {
  return writeJSON(STORAGE_KEYS.ORDERS, orders);
}

/** 读取食材目录：无记录或格式非法时返回 null，以区分未初始化与空目录 */
export function readMaterials(): Material[] | null {
  const data = readJSON<unknown>(STORAGE_KEYS.MATERIALS, null);
  return Array.isArray(data) ? (data as Material[]) : null;
}

/** 写入食材目录 */
export function writeMaterials(materials: Material[]): boolean {
  return writeJSON(STORAGE_KEYS.MATERIALS, materials);
}
