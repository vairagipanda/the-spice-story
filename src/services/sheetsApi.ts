import { MenuItem, DiscountCode } from '../types';

const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || '';

// ── FALLBACK MENU (used only when API is unreachable) ────
export const FALLBACK_MENU: MenuItem[] = [
  { id:'1', name:'Butter Chicken',    category:'Chicken',    description:'Tender chicken in a rich, creamy tomato-based sauce with aromatic spices.',                          price:280, originalPrice:320, imageUrl:'/images/butter-chicken.jpg',    isAvailable:true, isFeatured:true,  isVeg:false, tags:['Bestseller','Must Try'] },
  { id:'2', name:'Chicken Biryani',   category:'Biryani',    description:'Fragrant basmati rice slow-cooked with juicy chicken, saffron, and whole spices.',                   price:260,                   imageUrl:'/images/chicken-biryani.jpg',   isAvailable:true, isFeatured:true,  isVeg:false, tags:['Bestseller'] },
  { id:'3', name:'Daab Chingri',      category:'Seafood',    description:"Bengal's crown jewel — succulent prawns in fresh tender coconut with mustard and green chili.",     price:450,                   imageUrl:'/images/daab-chingri.jpg',      isAvailable:true, isFeatured:true,  isVeg:false, tags:['Chef Special','Signature'] },
  { id:'4', name:'Mutton Champaran',  category:'Mutton',     description:'Slow-cooked mutton in a sealed handi with earthy spices from the hills of Champaran.',              price:420,                   imageUrl:'/images/mutton-champaran.jpg',  isAvailable:true, isFeatured:true,  isVeg:false, tags:['Chef Special'] },
  { id:'5', name:'Mutton Kalabhuna',  category:'Mutton',     description:'Dark, intense, and boldly spiced — mutton bhuna the Bengali way.',                                  price:400,                   imageUrl:'/images/mutton-kalabhuna.jpg',  isAvailable:true, isFeatured:false, isVeg:false, tags:['Spicy'] },
  { id:'6', name:'Shahi Paneer',      category:'Vegetarian', description:'Royal cottage cheese in a luscious cream and cashew gravy with fragrant spices.',                   price:240,                   imageUrl:'/images/shahi-paneer.jpg',      isAvailable:true, isFeatured:false, isVeg:true,  tags:['Veg','Creamy'] },
];

// ── CORE: ALL API calls use GET (avoids Apps Script POST redirect bug) ──
const apiGet = async (params: Record<string, string>): Promise<any> => {
  if (!APPS_SCRIPT_URL) throw new Error('API_NOT_CONFIGURED');
  const url = new URL(APPS_SCRIPT_URL);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString(), { redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
};

// ── PUBLIC ───────────────────────────────────────────────
export const getMenuItems = async (): Promise<MenuItem[]> => {
  try {
    if (!APPS_SCRIPT_URL) return FALLBACK_MENU;
    const data = await apiGet({ action: 'getMenu' });
    const items: MenuItem[] = (data.items || []).map((i: any) => ({
      ...i,
      price: Number(i.price),
      originalPrice: i.originalPrice ? Number(i.originalPrice) : undefined,
      isAvailable: i.isAvailable === true || i.isAvailable === 'TRUE',
      isFeatured:  i.isFeatured  === true || i.isFeatured  === 'TRUE',
      isVeg:       i.isVeg       === true || i.isVeg       === 'TRUE',
      tags: i.tags ? String(i.tags).split(',').filter(Boolean) : [],
    }));
    return items.length > 0 ? items : FALLBACK_MENU;
  } catch { return FALLBACK_MENU; }
};

export const validateDiscount = async (code: string): Promise<DiscountCode | null> => {
  try {
    if (!APPS_SCRIPT_URL) return null;
    const data = await apiGet({ action: 'validateDiscount', code });
    return data.valid ? { ...data.discount, discountValue: Number(data.discount.discountValue), minOrderAmount: Number(data.discount.minOrderAmount) } : null;
  } catch { return null; }
};

// ── ADMIN: all writes go through GET params ──────────────
export const adminLogin = async (password: string): Promise<string | null> => {
  try {
    if (!APPS_SCRIPT_URL) {
      return password === (import.meta.env.VITE_ADMIN_PASSWORD || 'SpiceStory@2024!') ? 'local-token' : null;
    }
    const data = await apiGet({ action: 'login', password });
    return data.token || null;
  } catch { return null; }
};

export const adminGetDiscounts = async (token: string): Promise<DiscountCode[]> => {
  try {
    if (!APPS_SCRIPT_URL) return [];
    const data = await apiGet({ action: 'getDiscounts', token });
    return (data.discounts || []).map((d: any) => ({
      ...d,
      discountValue: Number(d.discountValue),
      minOrderAmount: Number(d.minOrderAmount),
      isActive: d.isActive === true || d.isActive === 'TRUE',
    }));
  } catch { return []; }
};

export const adminSaveItem = async (token: string, item: Partial<MenuItem>): Promise<boolean> => {
  try {
    if (!APPS_SCRIPT_URL) return true;
    const data = await apiGet({
      action: item.id ? 'updateItem' : 'addItem',
      token,
      data: JSON.stringify(item),
    });
    return data.success === true;
  } catch { return false; }
};

export const adminDeleteItem = async (token: string, id: string): Promise<boolean> => {
  try {
    if (!APPS_SCRIPT_URL) return true;
    const data = await apiGet({ action: 'deleteItem', token, id });
    return data.success === true;
  } catch { return false; }
};

export const adminSaveDiscount = async (token: string, discount: Partial<DiscountCode>): Promise<boolean> => {
  try {
    if (!APPS_SCRIPT_URL) return true;
    const data = await apiGet({
      action: discount.id ? 'updateDiscount' : 'addDiscount',
      token,
      data: JSON.stringify(discount),
    });
    return data.success === true;
  } catch { return false; }
};

export const adminDeleteDiscount = async (token: string, id: string): Promise<boolean> => {
  try {
    if (!APPS_SCRIPT_URL) return true;
    const data = await apiGet({ action: 'deleteDiscount', token, id });
    return data.success === true;
  } catch { return false; }
};

// ── IMAGE UPLOAD ─────────────────────────────────────────
export const resizeAndEncodeImage = (file: File, maxPx = 1200): Promise<{ base64: string; mimeType: string; fileName: string }> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxPx / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve({ base64: canvas.toDataURL('image/jpeg', 0.85).split(',')[1], mimeType: 'image/jpeg', fileName: file.name.replace(/\.[^.]+$/, '') + '.jpg' });
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export const uploadImageToDrive = async (token: string, file: File): Promise<string | null> => {
  try {
    if (!APPS_SCRIPT_URL) return URL.createObjectURL(file);
    const { base64, mimeType, fileName } = await resizeAndEncodeImage(file);
    // Image upload still uses GET with base64 in params (Apps Script handles it)
    const data = await apiGet({ action: 'uploadImage', token, imageData: base64, mimeType, fileName });
    return data.success ? data.url : null;
  } catch { return null; }
};
