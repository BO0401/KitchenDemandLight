// 全局类型定义

/** 食材目录条目（食材主数据） */
export interface Material {
  id: string;
  name: string;
  category: string;
  unit: string;
}

/** 订单食材条目：引用目录食材并记录下单时的数量与单位 */
export interface OrderItem {
  materialId: string;
  unit: string;
  quantity: number;
}

/** 订单（兼容旧 localStorage['orders'] 结构，新增字段均可选） */
export interface Order {
  orderNo?: string;
  materials: Material[];
  contact: string;
  address: string;
  time?: string;
  status?: string;
  createdAt?: string;
}

/** 应用本地设置 */
export interface Settings {
  theme?: 'light' | 'dark';
  role?: 'kitchen' | 'supplier';
}

/** 本地存储数据版本 */
export interface SchemaVersion {
  version: number;
  updatedAt?: string;
}
