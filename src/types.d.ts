// 全局类型定义

export interface Material {
  name: string;
  quantity: number;
}

export interface Order {
  materials: Material[];
  contact: string;
  address: string;
} 