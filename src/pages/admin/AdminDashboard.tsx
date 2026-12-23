import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, UtensilsCrossed, Tag, Home, Menu, X } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import ItemsManager from './ItemsManager';
import DiscountsManager from './DiscountsManager';

type Tab = 'items' | 'discounts';

const AdminDashboard: React.FC = () => {
  const { logout } = useAdmin();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('items');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  const tabs = [
    { id: 'items' as Tab, label: 'Menu Items', icon: UtensilsCrossed },
    { id: 'discounts' as Tab, label: 'Discount Codes', icon: Tag },
  ];

  return (
    <div className="min-h-screen bg-spice-gradient flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-spice-darkbrown/95 backdrop-blur-md border-r border-spice-gold/10 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {/* Logo */}
        <div className="p-6 border-b border-spice-gold/10">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="TSS" className="h-10 w-10 object-contain rounded-full ring-1 ring-spice-gold/30" />
            <div>
              <p className="font-display font-bold text-spice-gold text-sm">The Spice Story</p>
              <p className="font-body text-white/30 text-xs">Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setActiveTab(id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-body font-medium text-sm transition-all duration-200 ${
                activeTab === id
                  ? 'bg-spice-gold text-spice-darkbrown shadow-lg shadow-spice-gold/20'
                  : 'text-white/50 hover:text-white hover:bg-spice-brown/40'
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>

        {/* Bottom links */}
        <div className="p-4 space-y-1 border-t border-spice-gold/10">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl font-body font-medium text-sm text-white/40 hover:text-white hover:bg-spice-brown/40 transition-all"
          >
            <Home size={18} />
            View Website
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-body font-medium text-sm text-red-400/70 hover:text-red-400 hover:bg-red-900/20 transition-all"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-spice-darkbrown/80 backdrop-blur-md border-b border-spice-gold/10 px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-white/60 hover:text-white transition-colors"
          >
            <Menu size={22} />
          </button>
          <div>
            <h1 className="font-display font-bold text-white text-xl">
              {tabs.find(t => t.id === activeTab)?.label}
            </h1>
            <p className="font-body text-white/30 text-xs">Manage your {activeTab === 'items' ? 'menu dishes' : 'promo codes'}</p>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">
          {activeTab === 'items' && <ItemsManager />}
          {activeTab === 'discounts' && <DiscountsManager />}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
