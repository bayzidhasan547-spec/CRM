
import { UserRole, User, Product, Customer, Order, ExpenseCategory, Expense, CourierCompany } from './types';

export const MOCK_USERS: User[] = [
  {
    id: 'admin-001',
    full_name: 'Bayzid Hasan',
    email: 'bayzidhasan547@gmail.com',
    role: UserRole.ADMIN,
    is_approved: true,
    permissions: { dashboard: true, orders: true, products: true, customers: true, expenses: true, settings: true, salesdashboard: true }
  },
  {
    id: 'agent-001',
    full_name: 'Sarah Rahman',
    email: 'sarah@omnicrm.com',
    role: UserRole.SALES_AGENT,
    is_approved: true,
    permissions: { dashboard: false, orders: true, products: false, customers: true, expenses: false, settings: false, salesdashboard: true }
  }
];

export const MOCK_PRODUCTS: Product[] = [
  { id: 'p1', name: 'Intelligence Book Package-2', sku: 'IBP-02', category: 'Books', buying_price: 800, selling_price: 1150, stock_quantity: 100, low_stock_alert: 10, is_active: true },
  { id: 'p2', name: 'Intelligence Book Package -4', sku: 'IBP-04', category: 'Books', buying_price: 1200, selling_price: 1690, stock_quantity: 85, low_stock_alert: 10, is_active: true },
  { id: 'p3', name: 'Smart Watch X', sku: 'SWX-001', category: 'Accessories', buying_price: 1500, selling_price: 2500, stock_quantity: 45, low_stock_alert: 10, is_active: true }
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'Jamil Hasan', phone: '01712345678', email: 'jamil@gmail.com', district: 'Dhaka', total_orders: 5, total_spent: 12500, is_converted: true, agent_id: 'sarah@omnicrm.com' },
  { id: 'c2', name: 'Anika Rahman', phone: '01887654321', email: 'anika@yahoo.com', district: 'Chittagong', total_orders: 1, total_spent: 1200, is_converted: true, agent_id: 'bayzidhasan547@gmail.com' }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'o1',
    order_number: 'ORD-1001',
    customer_name: 'Jamil Hasan',
    customer_phone: '01712345678',
    customer_address: 'House 12, Road 4, Sector 7, Uttara, Dhaka',
    source: 'Facebook',
    status: 'Delivered',
    items: [{ product_id: 'p1', product_name: 'Intelligence Book Package-2', quantity: 1, unit_price: 1150, buying_price: 800, total: 1150 }],
    subtotal: 1150,
    delivery_charge: 60,
    discount: 0,
    total_amount: 1210,
    payment_status: 'Paid',
    payment_method: 'Cash on Delivery',
    assigned_to: 'sarah@omnicrm.com',
    is_revenue_counted: true,
    created_date: '2023-10-25T10:00:00Z'
  }
];

export const MOCK_EXPENSE_CATEGORIES: ExpenseCategory[] = [
  { id: 'ec1', name: 'Shipping', icon: 'Truck', color: '#8b5cf6', is_active: true, description: 'Logistics and delivery costs' },
  { id: 'ec2', name: 'Rent/Office', icon: 'Home', color: '#f59e0b', is_active: true, description: 'Warehouse, office rent and management' },
  { id: 'ec3', name: 'Other', icon: 'MoreHorizontal', color: '#64748b', is_active: true, description: 'Miscellaneous expenses' },
  { id: 'ec4', name: 'Utilities', icon: 'Zap', color: '#ef4444', is_active: true, description: 'Electricity, water, and internet' },
  { id: 'ec5', name: 'Marketing', icon: 'Megaphone', color: '#6366f1', is_active: true, description: 'Ads and promotions' },
  { id: 'ec6', name: 'Salary', icon: 'Users', color: '#10b981', is_active: true, description: 'Employee wages' }
];

export const MOCK_EXPENSES: Expense[] = [];

export const MOCK_COURIERS: CourierCompany[] = [
  { id: 'cou1', name: 'Pathao Fast', inside_dhaka_charge: 60, outside_dhaka_charge: 120, is_active: true },
  { id: 'cou2', name: 'RedX', inside_dhaka_charge: 50, outside_dhaka_charge: 100, is_active: true }
];
