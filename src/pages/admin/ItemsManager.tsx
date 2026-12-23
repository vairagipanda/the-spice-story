import React, { useState, useEffect, useRef } from 'react';
import { Plus, Edit2, Trash2, X, Save, Loader2, AlertTriangle, CheckCircle, Upload, ImageIcon } from 'lucide-react';
import { MenuItem } from '../../types';
import { getMenuItems, adminSaveItem, adminDeleteItem, uploadImageToDrive } from '../../services/sheetsApi';
import { useAdmin } from '../../context/AdminContext';

const CATEGORIES = ['Chicken', 'Mutton', 'Biryani', 'Seafood', 'Vegetarian', 'Starters', 'Desserts', 'Beverages'];

const emptyItem: Partial<MenuItem> = {
  name: '', category: 'Chicken', description: '', price: 0,
  originalPrice: undefined, imageUrl: '', isAvailable: true, isFeatured: false, isVeg: false, tags: [],
};

const ItemsManager: React.FC = () => {
  const { token } = useAdmin();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Partial<MenuItem>>(emptyItem);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [tagInput, setTagInput] = useState('');
  const [imagePreview, setImagePreview] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    getMenuItems().then(data => { setItems(data); setLoading(false); });
  }, []);

  const showToast = (msg: string, type: 'success' | 'error') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const openAdd = () => {
    setEditing({ ...emptyItem });
    setTagInput('');
    setImagePreview('');
    setShowForm(true);
  };

  const openEdit = (item: MenuItem) => {
    setEditing({ ...item });
    setTagInput('');
    setImagePreview(item.imageUrl || '');
    setShowForm(true);
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show local preview immediately
    const localUrl = URL.createObjectURL(file);
    setImagePreview(localUrl);

    setUploading(true);
    setUploadProgress('Resizing image...');

    try {
      setUploadProgress('Uploading to Google Drive...');
      const url = await uploadImageToDrive(token!, file);
      if (url) {
        setEditing(p => ({ ...p, imageUrl: url }));
        setImagePreview(url);
        showToast('Photo uploaded to Google Drive!', 'success');
      } else {
        showToast('Upload failed. Please try again.', 'error');
        setImagePreview('');
      }
    } catch {
      showToast('Upload failed. Please try again.', 'error');
    }

    setUploading(false);
    setUploadProgress('');
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSave = async () => {
    if (!editing.name || !editing.price) { showToast('Name and price are required.', 'error'); return; }
    if (!editing.imageUrl) { showToast('Please upload a photo first.', 'error'); return; }
    setSaving(true);

    const itemToSave = {
      ...editing,
      id: editing.id || String(Date.now()),
      price: Number(editing.price),
      originalPrice: editing.originalPrice ? Number(editing.originalPrice) : undefined,
    } as MenuItem;

    const ok = await adminSaveItem(token!, itemToSave);
    if (ok) {
      if (editing.id) {
        setItems(prev => prev.map(i => i.id === editing.id ? itemToSave : i));
      } else {
        setItems(prev => [...prev, itemToSave]);
      }
      showToast(`${itemToSave.name} saved!`, 'success');
      setShowForm(false);
    } else {
      showToast('Failed to save. Please try again.', 'error');
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    const ok = await adminDeleteItem(token!, id);
    if (ok) {
      setItems(prev => prev.filter(i => i.id !== id));
      showToast('Item deleted.', 'success');
    } else {
      showToast('Failed to delete.', 'error');
    }
    setDeleteConfirm(null);
  };

  const addTag = () => {
    const t = tagInput.trim();
    if (t && !editing.tags?.includes(t)) {
      setEditing(prev => ({ ...prev, tags: [...(prev.tags || []), t] }));
    }
    setTagInput('');
  };

  if (loading) return (
    <div className="flex items-center justify-center py-24">
      <Loader2 size={36} className="text-spice-gold animate-spin" />
    </div>
  );

  return (
    <div className="relative">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl font-body text-sm font-medium ${
          toast.type === 'success' ? 'bg-green-800 border border-green-500/40 text-green-200' : 'bg-red-900 border border-red-500/40 text-red-200'
        }`}>
          {toast.type === 'success' ? <CheckCircle size={16} /> : <AlertTriangle size={16} />}
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <p className="font-body text-white/40 text-sm">{items.length} dishes on menu</p>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-spice-gold hover:bg-spice-amber text-spice-darkbrown font-body font-bold text-sm px-5 py-2.5 rounded-xl transition-all hover:shadow-lg hover:shadow-spice-gold/30"
        >
          <Plus size={16} />
          Add New Dish
        </button>
      </div>

      {/* Items grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {items.map(item => (
          <div key={item.id} className="bg-spice-darkbrown/80 border border-spice-gold/10 rounded-2xl overflow-hidden hover:border-spice-gold/25 transition-all group">
            <div className="relative h-44 bg-spice-brown/50">
              <img
                src={item.imageUrl || '/images/full-menu-logo.jpg'}
                alt={item.name}
                onError={e => { (e.target as HTMLImageElement).src = '/images/full-menu-logo.jpg'; }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-spice-darkbrown/70 to-transparent" />
              <span className={`absolute top-2 right-2 text-xs font-body font-bold px-2 py-0.5 rounded-full ${item.isAvailable ? 'bg-green-600 text-white' : 'bg-red-800 text-white'}`}>
                {item.isAvailable ? '● Live' : '● Hidden'}
              </span>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="font-display font-bold text-white text-base leading-tight">{item.name}</h3>
                <span className="font-display font-bold text-spice-gold text-sm flex-shrink-0">₹{item.price}</span>
              </div>
              <p className="font-body text-white/35 text-xs mb-3 line-clamp-2">{item.description}</p>
              <div className="flex items-center justify-between">
                <span className="font-body text-white/30 text-xs bg-spice-brown/40 px-2 py-0.5 rounded-full">{item.category}</span>
                <div className="flex gap-2">
                  <button onClick={() => openEdit(item)} className="p-1.5 text-white/40 hover:text-spice-gold hover:bg-spice-gold/10 rounded-lg transition-all">
                    <Edit2 size={14} />
                  </button>
                  <button onClick={() => setDeleteConfirm(item.id)} className="p-1.5 text-white/40 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-all">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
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
              <h3 className="font-display font-bold text-white text-lg">Delete Dish?</h3>
            </div>
            <p className="font-body text-white/50 text-sm mb-5">This will permanently remove the dish from your menu.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 border border-white/20 text-white/60 font-body font-semibold py-2.5 rounded-xl transition-colors hover:text-white">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 bg-red-600 hover:bg-red-500 text-white font-body font-bold py-2.5 rounded-xl transition-colors">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 py-8 overflow-auto">
          <div className="bg-spice-darkbrown border border-spice-gold/15 rounded-3xl p-6 w-full max-w-2xl shadow-2xl my-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-white text-xl">{editing.id ? 'Edit Dish' : 'Add New Dish'}</h2>
              <button onClick={() => setShowForm(false)} className="text-white/40 hover:text-white p-2 hover:bg-spice-brown/40 rounded-xl transition-all">
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* ── PHOTO UPLOAD ── */}
              <div className="sm:col-span-2">
                <label className="font-body text-white/50 text-xs mb-2 block">Dish Photo *</label>
                <div
                  onClick={() => !uploading && fileInputRef.current?.click()}
                  className={`relative rounded-2xl overflow-hidden border-2 border-dashed transition-all duration-300 cursor-pointer group ${
                    imagePreview
                      ? 'border-spice-gold/40 h-52'
                      : 'border-spice-gold/20 hover:border-spice-gold/50 h-40 flex items-center justify-center bg-spice-brown/20'
                  }`}
                >
                  {imagePreview ? (
                    <>
                      <img src={imagePreview} alt="preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="text-center">
                          <Upload size={28} className="text-white mx-auto mb-1" />
                          <p className="font-body text-white text-sm font-semibold">Change Photo</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center px-6">
                      {uploading ? (
                        <>
                          <Loader2 size={32} className="text-spice-gold animate-spin mx-auto mb-2" />
                          <p className="font-body text-spice-gold text-sm font-semibold">{uploadProgress}</p>
                          <p className="font-body text-white/30 text-xs mt-1">Uploading to Google Drive...</p>
                        </>
                      ) : (
                        <>
                          <div className="w-14 h-14 rounded-2xl bg-spice-red/20 flex items-center justify-center mx-auto mb-3">
                            <Upload size={24} className="text-spice-gold" />
                          </div>
                          <p className="font-body text-white/60 text-sm font-semibold">Click to upload photo</p>
                          <p className="font-body text-white/30 text-xs mt-1">JPG, PNG — auto-saved to Google Drive</p>
                        </>
                      )}
                    </div>
                  )}

                  {/* Upload progress overlay */}
                  {uploading && imagePreview && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <div className="text-center">
                        <Loader2 size={32} className="text-spice-gold animate-spin mx-auto mb-2" />
                        <p className="font-body text-white text-sm font-semibold">{uploadProgress}</p>
                      </div>
                    </div>
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                {editing.imageUrl && (
                  <p className="font-body text-green-400/70 text-xs mt-1.5 flex items-center gap-1">
                    <CheckCircle size={11} /> Photo stored in Google Drive
                  </p>
                )}
              </div>

              {/* Name */}
              <div className="sm:col-span-2">
                <label className="font-body text-white/50 text-xs mb-1.5 block">Dish Name *</label>
                <input
                  value={editing.name || ''}
                  onChange={e => setEditing(p => ({ ...p, name: e.target.value }))}
                  className="w-full bg-spice-brown/40 border border-spice-gold/15 focus:border-spice-gold/50 text-white placeholder-white/25 rounded-xl px-4 py-3 font-body text-sm outline-none transition-colors"
                  placeholder="e.g. Butter Chicken"
                />
              </div>

              {/* Category */}
              <div>
                <label className="font-body text-white/50 text-xs mb-1.5 block">Category *</label>
                <select
                  value={editing.category || 'Chicken'}
                  onChange={e => setEditing(p => ({ ...p, category: e.target.value }))}
                  className="w-full bg-spice-brown/40 border border-spice-gold/15 focus:border-spice-gold/50 text-white rounded-xl px-4 py-3 font-body text-sm outline-none"
                >
                  {CATEGORIES.map(c => <option key={c} value={c} className="bg-spice-darkbrown">{c}</option>)}
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="font-body text-white/50 text-xs mb-1.5 block">Price (₹) *</label>
                <input
                  type="number" min="0"
                  value={editing.price || ''}
                  onChange={e => setEditing(p => ({ ...p, price: Number(e.target.value) }))}
                  className="w-full bg-spice-brown/40 border border-spice-gold/15 focus:border-spice-gold/50 text-white placeholder-white/25 rounded-xl px-4 py-3 font-body text-sm outline-none"
                  placeholder="280"
                />
              </div>

              {/* Original Price */}
              <div>
                <label className="font-body text-white/50 text-xs mb-1.5 block">Original Price (₹) — shows strikethrough</label>
                <input
                  type="number" min="0"
                  value={editing.originalPrice || ''}
                  onChange={e => setEditing(p => ({ ...p, originalPrice: e.target.value ? Number(e.target.value) : undefined }))}
                  className="w-full bg-spice-brown/40 border border-spice-gold/15 focus:border-spice-gold/50 text-white placeholder-white/25 rounded-xl px-4 py-3 font-body text-sm outline-none"
                  placeholder="320 (optional)"
                />
              </div>

              {/* Description */}
              <div className="sm:col-span-2">
                <label className="font-body text-white/50 text-xs mb-1.5 block">Description</label>
                <textarea
                  value={editing.description || ''}
                  onChange={e => setEditing(p => ({ ...p, description: e.target.value }))}
                  rows={3}
                  className="w-full bg-spice-brown/40 border border-spice-gold/15 focus:border-spice-gold/50 text-white placeholder-white/25 rounded-xl px-4 py-3 font-body text-sm outline-none resize-none"
                  placeholder="A mouthwatering description of this dish..."
                />
              </div>

              {/* Tags */}
              <div className="sm:col-span-2">
                <label className="font-body text-white/50 text-xs mb-1.5 block">Tags</label>
                <div className="flex gap-2 mb-2 flex-wrap">
                  {editing.tags?.map(tag => (
                    <span key={tag} className="inline-flex items-center gap-1 bg-spice-red/30 text-white text-xs font-body font-medium px-2.5 py-1 rounded-full">
                      {tag}
                      <button onClick={() => setEditing(p => ({ ...p, tags: p.tags?.filter(t => t !== tag) }))} className="hover:text-red-300">
                        <X size={10} />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    value={tagInput}
                    onChange={e => setTagInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())}
                    className="flex-1 bg-spice-brown/40 border border-spice-gold/15 focus:border-spice-gold/50 text-white placeholder-white/25 rounded-xl px-3 py-2 font-body text-xs outline-none"
                    placeholder="Bestseller · Spicy · Chef Special · Must Try"
                  />
                  <button onClick={addTag} className="bg-spice-brown/60 hover:bg-spice-gold/20 text-white/60 hover:text-spice-gold border border-spice-gold/15 font-body text-xs px-3 py-2 rounded-xl transition-all">
                    Add
                  </button>
                </div>
              </div>

              {/* Toggles */}
              {[
                { label: 'Available on menu', field: 'isAvailable', color: 'bg-green-500' },
                { label: 'Featured dish ★', field: 'isFeatured', color: 'bg-spice-gold' },
                { label: 'Vegetarian (🟢)', field: 'isVeg', color: 'bg-green-600' },
              ].map(({ label, field, color }) => (
                <div key={field} className="flex items-center justify-between bg-spice-brown/20 rounded-xl px-4 py-3 border border-spice-gold/10">
                  <span className="font-body text-white/60 text-sm">{label}</span>
                  <button
                    onClick={() => setEditing(p => ({ ...p, [field]: !p[field as keyof typeof p] }))}
                    className={`w-12 h-6 rounded-full transition-all duration-300 relative ${editing[field as keyof typeof editing] ? color : 'bg-white/20'}`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all duration-300 ${editing[field as keyof typeof editing] ? 'left-6' : 'left-0.5'}`} />
                  </button>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowForm(false)} className="flex-1 border border-white/20 text-white/60 hover:text-white font-body font-semibold py-3 rounded-xl transition-colors">
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving || uploading}
                className="flex-1 bg-spice-gold hover:bg-spice-amber disabled:opacity-60 disabled:cursor-not-allowed text-spice-darkbrown font-body font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                {saving ? 'Saving...' : uploading ? 'Uploading photo...' : 'Save Dish'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemsManager;
