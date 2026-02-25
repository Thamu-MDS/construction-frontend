const API_BASE = 'https://localhost:7082/api';

import type { Project, User, Material, Payment, Supplier } from '../types';

export const api = {
  projects: {
    getAll: (): Promise<Project[]> => 
      fetch(`${API_BASE}/Projects`).then(res => res.json()),
    getById: (id: number): Promise<Project> => 
      fetch(`${API_BASE}/Projects/${id}`).then(res => res.json()),
  },
  users: {
    getAll: (): Promise<User[]> => 
      fetch(`${API_BASE}/users`).then(res => res.json()),
  },
  materials: {
    getAll: (): Promise<Material[]> => 
      fetch(`${API_BASE}/materials`).then(res => res.json()),
    getLowStock: (): Promise<Material[]> => 
      fetch(`${API_BASE}/materials/low-stock`).then(res => res.json()),
  },
  payments: {
    getAll: (): Promise<Payment[]> => 
      fetch(`${API_BASE}/payments`).then(res => res.json()),
    getOverdue: (): Promise<Payment[]> => 
      fetch(`${API_BASE}/payments/overdue`).then(res => res.json()),
  },
  suppliers: {
    getAll: (): Promise<Supplier[]> => 
      fetch(`${API_BASE}/suppliers`).then(res => res.json()),
  },
  projectOwners: {
    getAll: (): Promise<any[]> => 
      fetch(`${API_BASE}/projectowners`).then(res => res.json()),
  },
  dashboard: {
    getSummary: (): Promise<any> => 
      fetch(`${API_BASE}/dashboard/summary`).then(res => res.json()),
  }
};
