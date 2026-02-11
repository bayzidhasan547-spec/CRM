
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  Truck, 
  Wallet, 
  BarChart3, 
  Settings, 
  Menu, 
  X, 
  LogOut, 
  UserCircle,
  Bell,
  Search,
  FileBarChart,
  Lock,
  Mail,
  ArrowRight
} from 'lucide-react';

import { User, UserRole, Order, Customer, OrderStatus, Expense, Product, ExpenseCategory } from './types';
import { MOCK_USERS, MOCK_ORDERS, MOCK_CUSTOMERS, MOCK_EXPENSES, MOCK_PRODUCTS, MOCK_EXPENSE_CATEGORIES } from './constants';

// Page Components
import AdminDashboard from './components/AdminDashboard';
import SalesDashboard from './components/SalesDashboard';
import Orders from './components/Orders';
import Products from './components/Products';
import Customers from './components/Customers';
import Expenses from './components/Expenses';
import SettingsPage from './components/SettingsPage';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  // Persistent State with defined admin credentials
  const [users, setUsers] = useState<User[]>(MOCK_USERS.map(u => ({ 
    ...u, 
    password: u.email === 'bayzidhasan547@gmail.com' ? 'admin123' : 'password123' 
  })));
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);
  const [expenses, setExpenses] = useState<Expense[]>(MOCK_EXPENSES);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [expenseCategories, setExpenseCategories] = useState<ExpenseCategory[]>(MOCK_EXPENSE_CATEGORIES);

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Handle auto-fill from sharable link
  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.split('?')[1]);
    const urlEmail = params.get('email');
    const urlPass = params.get('p');
    if (urlEmail) setLoginEmail(urlEmail);
    if (urlPass) setLoginPassword(urlPass);
  }, []);

  const syncOrderToCustomer = (order: Order) => {
    if (order.status !== 'Delivered') return;
    setCustomers(prev => {
      const existingIdx = prev.findIndex(c => c.phone === order.customer_phone);
      if (existingIdx > -1) return prev;
      const newCustomer: Customer = {
        id: `c${Date.now()}-${Math.random()}`,
        name: order.customer_name,
        phone: order.customer_phone,
        address: order.customer_address,
        total_orders: 1,
        total_spent: order.total_amount,
        is_converted: true,
        agent_id: order.assigned_to
      };
      return [newCustomer, ...prev];
    });
  };

  const handleUpdateOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    newOrders.forEach(o => {
      if (o.status === 'Delivered') syncOrderToCustomer(o);
    });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => u.email === loginEmail && u.password === loginPassword);
    if (user) {
      setCurrentUser(user);
      setLoginError('');
    } else {
      setLoginError('Invalid email or password. Please check your credentials.');
    }
  };

  const handleLogout = () => setCurrentUser(null);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#F2F2F7] flex flex-col items-center justify-center p-6 text-slate-900">
        <div className="w-full max-w-lg bg-white/90 backdrop-blur-3xl rounded-[3.5rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] p-12 border border-white/60 animate-in fade-in zoom-in-95 duration-700">
          <div className="flex flex-col items-center mb-12">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-blue-500/40 mb-8 transform hover:rotate-6 transition-transform">
              <ShoppingCart className="text-white w-12 h-12" />
            </div>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight text-center">OmniCRM</h1>
            <p className="text-slate-600 text-center mt-4 font-black uppercase text-[10px] tracking-[0.3em]">Administrator Command Center</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest ml-1">Admin Identity (Email)</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-blue-600 transition-colors" />
                <input 
                  type="email" 
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-3xl py-5 pl-14 pr-6 text-sm font-black text-slate-900 focus:bg-white focus:ring-2 ring-blue-500 outline-none transition-all placeholder:text-slate-500"
                  placeholder="admin@omnicrm.com"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest ml-1">Secure Passkey</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-blue-600 transition-colors" />
                <input 
                  type="password" 
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-3xl py-5 pl-14 pr-6 text-sm font-black text-slate-900 focus:bg-white focus:ring-2 ring-blue-500 outline-none transition-all placeholder:text-slate-500"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {loginError && (
              <div className="bg-red-50 text-red-600 text-[11px] font-black uppercase p-4 rounded-2xl border border-red-200 animate-pulse">
                {loginError}
              </div>
            )}

            <button 
              type="submit" 
              className="w-full py-5 px-6 bg-slate-900 hover:bg-black text-white font-black rounded-3xl transition-all flex items-center justify-center gap-3 shadow-2xl active:scale-[0.98] mt-8 uppercase text-[12px] tracking-widest"
            >
              Authorize Entry <ArrowRight size={18} />
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-200">
            <p className="text-center text-[10px] text-slate-600 font-black uppercase tracking-widest">Authorized Access Only:</p>
            <div className="flex flex-col items-center gap-2 mt-4">
              <div className="flex items-center gap-2">
                 <span className="text-[9px] font-black text-slate-500 uppercase tracking-tighter">Email:</span>
                 <span className="text-[10px] font-black text-blue-700">bayzidhasan547@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                 <span className="text-[9px] font-black text-slate-500 uppercase tracking-tighter">Password:</span>
                 <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">admin123</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <HashRouter>
      <div className="flex h-screen bg-[#F2F2F7] overflow-hidden">
        <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white/70 backdrop-blur-2xl border-r border-white/20 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:hidden'}`}>
          <div className="h-full flex flex-col">
            <div className="p-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <ShoppingCart className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-black tracking-tighter text-slate-900">Omni</span>
              </div>
              <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-slate-500"><X className="w-5 h-5" /></button>
            </div>
            <nav className="flex-1 px-6 py-2 space-y-1.5 overflow-y-auto">
              <NavItem to="/dashboard" icon={<LayoutDashboard />} label="Insights" hidden={currentUser.role !== UserRole.ADMIN} />
              <NavItem to="/sales-dashboard" icon={<BarChart3 />} label="My Desk" />
              <NavItem to="/orders" icon={<ShoppingCart />} label="Orders" />
              <NavItem to="/products" icon={<Package />} label="Inventory" hidden={currentUser.role !== UserRole.ADMIN} />
              <NavItem to="/customers" icon={<Users />} label="Audience" />
              <NavItem to="/expenses" icon={<Wallet />} label="Financials" hidden={currentUser.role !== UserRole.ADMIN} />
              <NavItem to="/settings" icon={<Settings />} label="Preferences" hidden={currentUser.role !== UserRole.ADMIN} />
            </nav>
            <div className="p-6">
              <div className="p-4 rounded-[2rem] bg-white/50 border border-white/40 shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-blue-500/20">{currentUser.full_name.charAt(0)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-black text-slate-900 truncate">{currentUser.full_name}</p>
                    <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest">{currentUser.role}</p>
                  </div>
                </div>
                <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-3 text-xs font-black text-red-500 hover:bg-red-50 rounded-xl transition-all">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <header className="h-24 bg-[#F2F2F7]/80 backdrop-blur-md flex items-center justify-between px-8 lg:px-12 shrink-0 z-10">
            <button onClick={() => setIsSidebarOpen(true)} className="p-3 bg-white rounded-2xl shadow-sm text-slate-500 lg:hidden border border-white"><Menu className="w-6 h-6" /></button>
            <div className="flex-1 max-w-xl hidden md:block">
              <div className="relative group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                <input type="text" placeholder="Search everything..." className="w-full bg-white border border-white rounded-[1.5rem] py-4 pl-14 pr-6 text-sm font-bold shadow-sm focus:shadow-xl focus:shadow-blue-500/5 focus:outline-none transition-all" />
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto px-8 pb-12 lg:px-12">
            <Routes>
              <Route path="/dashboard" element={currentUser.role === UserRole.ADMIN ? <AdminDashboard orders={orders} customers={customers} expenses={expenses} products={products} /> : <Navigate to="/sales-dashboard" />} />
              <Route path="/sales-dashboard" element={<SalesDashboard user={currentUser} orders={orders} products={products} />} />
              <Route path="/orders" element={<Orders user={currentUser} orders={orders} setOrders={handleUpdateOrders} />} />
              <Route path="/products" element={currentUser.role === UserRole.ADMIN ? <Products products={products} setProducts={setProducts} /> : <Navigate to="/orders" />} />
              <Route path="/customers" element={<Customers customers={customers} />} />
              <Route path="/expenses" element={currentUser.role === UserRole.ADMIN ? <Expenses expenses={expenses} setExpenses={setExpenses} categories={expenseCategories} /> : <Navigate to="/orders" />} />
              <Route path="/settings" element={currentUser.role === UserRole.ADMIN ? <SettingsPage categories={expenseCategories} setCategories={setExpenseCategories} users={users} setUsers={setUsers} /> : <Navigate to="/orders" />} />
              <Route path="*" element={<Navigate to={currentUser.role === UserRole.ADMIN ? "/dashboard" : "/sales-dashboard"} />} />
            </Routes>
          </main>
        </div>
      </div>
    </HashRouter>
  );
};

const NavItem: React.FC<{ to: string; icon: React.ReactNode; label: string; hidden?: boolean }> = ({ to, icon, label, hidden }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  if (hidden) return null;
  return (
    <Link to={to} className={`flex items-center gap-4 px-4 py-4 text-sm font-bold rounded-2xl transition-all ${isActive ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20 scale-[1.02]' : 'text-slate-500 hover:bg-white hover:text-slate-900 shadow-none'}`}>
      <span className={isActive ? 'text-white' : 'text-slate-400'}>
        {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement<any>, { size: 22 }) : icon}
      </span>
      {label}
    </Link>
  );
};

export default App;
