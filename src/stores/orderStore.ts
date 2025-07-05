import { defineStore } from 'pinia';
import type { Order, Material } from '../types';

export const useOrderStore = defineStore('order', {
  state: () => ({
    order: {
      materials: [] as Material[],
      contact: '',
      address: '',
    } as Order,
  }),
  actions: {
    setMaterials(materials: Material[]) {
      this.order.materials = materials;
    },
    setContact(contact: string) {
      this.order.contact = contact;
    },
    setAddress(address: string) {
      this.order.address = address;
    },
    resetOrder() {
      this.order = {
        materials: [],
        contact: '',
        address: '',
      };
    },
  },
}); 