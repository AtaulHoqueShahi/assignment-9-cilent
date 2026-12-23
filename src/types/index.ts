export type Role = "customer" | "vendor" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  isBlocked: boolean;
  image: string;
  businessName?: string;
  subscriptionPlan?: "free" | "premium";
}

export type MenuStatus = "pending" | "approved" | "rejected";

export interface MenuItem {
  id: string;
  vendorId: string;
  vendorName: string;
  vendorPlan: "free" | "premium";
  itemName: string;
  category: string;
  description: string;
  price: number;
  location: string;
  status: MenuStatus;
  active: boolean;
  images: string[];
}

export type OrderStatus = "pending" | "accepted" | "rejected" | "cancelled";

export interface Order {
  id: string;
  itemId: string;
  itemName: string;
  itemImage: string;
  vendorId: string;
  vendorName: string;
  customerId: string;
  customerName: string;
  deliveryDate: string;
  deliveryAddress: string;
  message: string;
  status: OrderStatus;
  createdAt: string;
  amount: number;
}

export interface Transaction {
  id: string;
  vendorId: string;
  vendorName: string;
  plan: string;
  amount: number;
  currency: string;
  stripeSessionId: string;
  status: "succeeded" | "failed";
  createdAt: string;
}

export type ToastType = "success" | "error" | "info";

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

export type SortOrder = "default" | "asc" | "desc";
