export interface Project {
  id: number;
  name: string;
  location?: string;
  ownerId: number;
  ownerName: string;
  startDate?: string;
  endDate?: string;
  budget: number;
  status: string;
  createdAt: string;
}

export interface User {
  id: number;
  fullName: string;
  email?: string;
  contact?: string;
  roleName: string;
  assignedProjectId?: number;
  projectName?: string;
  salary?: number;
  isActive: boolean;
  createdAt: string;
}

export interface Material {
  id: number;
  name: string;
  supplierId?: number;
  supplierName?: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  lowStockThreshold: number;
  isLowStock: boolean;
  createdAt: string;
}

export interface Payment {
  id: number;
  type: string;
  userId?: number;
  userName?: string;
  materialId?: number;
  materialName?: string;
  projectId: number;
  projectName: string;
  paymentDate: string;
  dueDate?: string;
  amount: number;
  status: string;
  createdAt: string;
}

export interface Supplier {
  id: number;
  name: string;
  contact?: string;
  email?: string;
  createdAt: string;
}
