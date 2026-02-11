
export enum UserRole {
  ADMIN = 'admin',
  SALES_AGENT = 'sales agent'
}

export type OrderStatus = "Pending" | "Confirmed" | "Processing" | "Shipped" | "Delivered" | "Cancelled" | "Returned";
export type PaymentStatus = "Unpaid" | "Partial" | "Paid";

export interface User {
  id: string;
  full_name: string;
  email: string;
  password?: string;
  role: UserRole;
  is_approved: boolean;
  permissions: Record<string, boolean>;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  district?: string;
  total_orders: number;
  total_spent: number;
  notes?: string;
  agent_id?: string;
  is_converted: boolean;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  buying_price: number;
  selling_price: number;
  stock_quantity: number;
  low_stock_alert: number;
  image_url?: string;
  description?: string;
  is_active: boolean;
}

export interface OrderItem {
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  buying_price: number;
  total: number;
}

export interface Order {
  id: string;
  order_number: string;
  customer_id?: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  source: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  delivery_charge: number;
  discount: number;
  total_amount: number;
  payment_status: PaymentStatus;
  payment_method: string;
  courier_company?: string;
  tracking_number?: string;
  assigned_to: string;
  notes?: string;
  is_revenue_counted: boolean;
  created_date: string;
}

export interface ExpenseCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  description?: string;
  is_active: boolean;
}

export interface Expense {
  id: string;
  category_id: string;
  category_name: string;
  title: string;
  amount: number;
  expense_date: string;
  receipt_url?: string;
  notes?: string;
  added_by: string;
}

export interface CourierCompany {
  id: string;
  name: string;
  inside_dhaka_charge: number;
  outside_dhaka_charge: number;
  is_active: boolean;
}
