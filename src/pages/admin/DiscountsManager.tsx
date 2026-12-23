import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Save, Loader2, AlertTriangle, CheckCircle, Tag } from 'lucide-react';
import { DiscountCode } from '../../types';
import { adminGetDiscounts, adminSaveDiscount, adminDeleteDiscount } from '../../services/sheetsApi';
import { useAdmin } from '../../context/AdminContext';

const emptyDiscount: Partial<DiscountCode> = {
  code: '', discountType: 'percentage', discountValue: 10,
  minOrderAmount: 0, isActive: true, description: '', expiryDate: '',
};

const DiscountsManager: React.FC = () => {
  const { token } = useAdmin();
  const [discounts, setDiscounts] = useState<DiscountCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Partial<DiscountCode>>(emptyDiscount);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Default demo codes for local mode
  const defaultDiscounts: DiscountCode[] = [
    { id: '1', code: 'SPICE10', discountType: 'percentage', discountValue: 10, minOrderAmount: 200, isActive: true, description: '10% off on orders above ₹200' },
    { id: '2', code: 'WELCOME20', discountType: 'percentage', discountValue: 20, minOrderAmount: 300, isActive: true, description: '20% off for new customers' },
    { id: '3', code: 'FLAT50', discountType: 'fixed', discountValue: 50, minOrderAmount: 250, isActive: true, description: '₹50 flat off on orders above ₹250' },
  ];

  useEffect(() => {
    adminGetDiscounts(token!).then(data => {
      setDiscounts(data.length > 0 ? data : defaultDiscounts);
      setLoading(false);
    });
  }, []);

  const showToast = (msg: string, type: 'success' | 'error') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSave = async () => {
    if (!editing.code || !editing.discountValue) { showToast('Code and value are required.', 'error'); return; }
    setSaving(true);
    const toSave = {
      ...editing,
      id: editing.id || String(Date.now()),
      code: editing.code!.toUpperCase().trim(),
    } as DiscountCode;

    const ok = await adminSaveDiscount(token!, toSave);
    if (ok) {
      if (editing.id) {
        setDiscounts(prev => prev.map(d => d.id === editing.id ? toSave : d));
      } else {
        setDiscounts(prev => [...prev, toSave]);
      }
      showToast('Discount code saved!', 'success');
      setShowForm(false);
    } else {
      showToast('Failed to save.', 'error');
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    const ok = await adminDeleteDiscount(token!, id);
    if (ok) {
      setDiscounts(prev => prev.filter(d => d.id !== id));
      showToast('Discount deleted.', 'success');
    } else {
      showToast('Failed to delete.', 'error');
    }
    setDeleteConfirm(null);
  };

  if (loading) return (
    <div className="flex items-center justify-center py-24">
      <Loader2 size={36} className="text-spice-gold animate-spin" />
    </div>
  );

  return (
    <div className="relative">
      {toast && (
        <div className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl font-body text-sm font-medium ${
          toast.type === 'success' ? 'bg-green-800 border border-green-500/40 text-green-200' : 'bg-red-900 border border-red-500/40 text-red-200'
        }`}>
          {toast.type === 'success' ? <CheckCircle size={16} /> : <AlertTriangle size={16} />}
          {toast.msg}
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <p className="font-body text-white/40 text-sm">{discounts.length} discount codes</p>
        <button
          onClick={() => { setEditing({ ...emptyDiscount }); setShowForm(true); }}
          className="flex items-center gap-2 bg-spice-gold hover:bg-spice-amber text-spice-darkbrown font-body font-bold text-sm px-5 py-2.5 rounded-xl transition-all hover:shadow-lg hover:shadow-spice-gold/30"
        >
          <Plus size={16} />
          Add Code
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {discounts.map(d => (
          <div key={d.id} className="bg-spice-darkbrown/80 border border-spice-gold/10 rounded-2xl p-5 hover:border-spice-gold/25 transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-spice-red/20 flex items-center justify-center">
                  <Tag size={14} className="text-spice-gold" />
                </div>
                <div>
                  <p className="font-body font-bold text-white tracking-widest text-sm">{d.code}</p>
                  <span className={`text-xs font-body font-semibold ${d.isActive ? 'text-green-400' : 'text-red-400'}`}>
                    {d.isActive ? '● Active' : '● Inactive'}
                  </span>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => { setEditing({ ...d }); setShowForm(true); }} className="p-1.5 text-white/40 hover:text-spice-gold hover:bg-spice-gold/10 rounded-lg transition-all">
                  <Edit2 size={13} />
                </button>
                <button onClick={() => setDeleteConfirm(d.id)} className="p-1.5 text-white/40 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-all">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span className="font-body text-white/35 text-xs">Discount</span>
                <span className="font-body text-spice-gold text-xs font-semibold">
                  {d.discountType === 'percentage' ? `${d.discountValue}%` : `₹${d.discountValue}`} off
                </span>
              </div>
              {d.minOrderAmount > 0 && (
                <div className="flex justify-between">
                  <span className="font-body text-white/35 text-xs">Min order</span>
                  <span className="font-body text-white/50 text-xs">₹{d.minOrderAmount}</span>
                </div>
              )}
              {d.description && (
                <p className="font-body text-white/30 text-xs mt-2">{d.description}</p>
              )}
              {d.expiryDate && (
                <div className="flex justify-between">
                  <span className="font-body text-white/35 text-xs">Expires</span>
                  <span className="font-body text-white/50 text-xs">{d.expiryDate}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Delete confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="bg-spice-darkbrown border border-red-500/30 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle size={20} className="text-red-400" />
              <h3 className="font-display font-bold text-white text-lg">Delete Code?</h3>
            </div>
            <p className="font-body text-white/50 text-sm mb-5">This discount code will be permanently removed.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 border border-white/20 text-white/60 hover:text-white font-body font-semibold py-2.5 rounded-xl transition-colors">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 bg-red-600 hover:bg-red-500 text-white font-body font-bold py-2.5 rounded-xl transition-colors">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8 overflow-auto">
          <div className="bg-spice-darkbrown border border-spice-gold/15 rounded-3xl p-6 w-full max-w-lg shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-bold text-white text-xl">{editing.id ? 'Edit Code' : 'New Discount Code'}</h2>
              <button onClick={() => setShowForm(false)} className="text-white/40 hover:text-white p-2 hover:bg-spice-brown/40 rounded-xl transition-all"><X size={20} /></button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="font-body text-white/50 text-xs mb-1.5 block">Code *</label>
                <input
                  value={editing.code || ''}
                  onChange={e => setEditing(p => ({ ...p, code: e.target.value.toUpperCase() }))}
                  className="w-full bg-spice-brown/40 border border-spice-gold/15 focus:border-spice-gold/50 text-white placeholder-white/25 rounded-xl px-4 py-3 font-body text-sm outline-none tracking-widest uppercase"
                  placeholder="SPICE20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-body text-white/50 text-xs mb-1.5 block">Type</label>
                  <select
                    value={editing.discountType}
                    onChange={e => setEditing(p => ({ ...p, discountType: e.target.value as 'percentage' | 'fixed' }))}
                    className="w-full bg-spice-brown/40 border border-spice-gold/15 focus:border-spice-gold/50 text-white rounded-xl px-4 py-3 font-body text-sm outline-none"
                  >
                    <option value="percentage" className="bg-spice-darkbrown">Percentage (%)</option>
                    <option value="fixed" className="bg-spice-darkbrown">Fixed Amount (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="font-body text-white/50 text-xs mb-1.5 block">
                    Value ({editing.discountType === 'percentage' ? '%' : '₹'}) *
                  </label>
                  <input
                    type="number" min="0"
                    value={editing.discountValue || ''}
                    onChange={e => setEditing(p => ({ ...p, discountValue: Number(e.target.value) }))}
                    className="w-full bg-spice-brown/40 border border-spice-gold/15 focus:border-spice-gold/50 text-white placeholder-white/25 rounded-xl px-4 py-3 font-body text-sm outline-none"
                    placeholder="10"
                  />
                </div>
              </div>

              <div>
                <label className="font-body text-white/50 text-xs mb-1.5 block">Min Order Amount (₹)</label>
                <input
                  type="number" min="0"
                  value={editing.minOrderAmount || ''}
                  onChange={e => setEditing(p => ({ ...p, minOrderAmount: Number(e.target.value) }))}
                  className="w-full bg-spice-brown/40 border border-spice-gold/15 focus:border-spice-gold/50 text-white placeholder-white/25 rounded-xl px-4 py-3 font-body text-sm outline-none"
                  placeholder="200"
                />
              </div>

              <div>
                <label className="font-body text-white/50 text-xs mb-1.5 block">Description</label>
                <input
                  value={editing.description || ''}
                  onChange={e => setEditing(p => ({ ...p, description: e.target.value }))}
                  className="w-full bg-spice-brown/40 border border-spice-gold/15 focus:border-spice-gold/50 text-white placeholder-white/25 rounded-xl px-4 py-3 font-body text-sm outline-none"
                  placeholder="e.g. 10% off for first-time orders"
                />
              </div>

              <div>
                <label className="font-body text-white/50 text-xs mb-1.5 block">Expiry Date (optional)</label>
                <input
                  type="date"
                  value={editing.expiryDate || ''}
                  onChange={e => setEditing(p => ({ ...p, expiryDate: e.target.value }))}
                  className="w-full bg-spice-brown/40 border border-spice-gold/15 focus:border-spice-gold/50 text-white rounded-xl px-4 py-3 font-body text-sm outline-none"
                />
              </div>

              <div className="flex items-center justify-between bg-spice-brown/20 rounded-xl px-4 py-3 border border-spice-gold/10">
                <span className="font-body text-white/60 text-sm">Active (visible to customers)</span>
                <button
                  onClick={() => setEditing(p => ({ ...p, isActive: !p.isActive }))}
                  className={`w-12 h-6 rounded-full transition-all duration-300 relative ${editing.isActive ? 'bg-green-500' : 'bg-white/20'}`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all duration-300 ${editing.isActive ? 'left-6' : 'left-0.5'}`} />
                </button>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowForm(false)} className="flex-1 border border-white/20 text-white/60 hover:text-white font-body font-semibold py-3 rounded-xl transition-colors">Cancel</button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 bg-spice-gold hover:bg-spice-amber disabled:opacity-60 text-spice-darkbrown font-body font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                {saving ? 'Saving...' : 'Save Code'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiscountsManager;
