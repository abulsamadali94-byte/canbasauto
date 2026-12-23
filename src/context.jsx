import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { LANGS, pick } from './i18n';

const Ctx = createContext(null);
const api = async (url, opts={}) => {
  const token = localStorage.getItem('cb_token');
  const headers = { 'Content-Type': 'application/json', ...(opts.headers||{}) };
  if (token) headers.Authorization = 'Bearer ' + token;
  const res = await fetch(url, { ...opts, headers });
  const data = await res.json().catch(()=> ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
};

export function AppProvider({children}) {
  const [lang, setLang] = useState(localStorage.getItem('cb_lang') || 'en');
  const [currency, setCurrency] = useState(localStorage.getItem('cb_currency') || 'USD');
  const [data, setData] = useState({ settings:null, categories:[], products:[], trainingDepartments:[], courses:[] });
  const [cart, setCart] = useState(()=> JSON.parse(localStorage.getItem('cb_cart')||'[]'));
  const [user, setUser] = useState(()=> JSON.parse(localStorage.getItem('cb_user')||'null'));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(()=>{ localStorage.setItem('cb_lang', lang); const l = LANGS.find(x=>x.code===lang)||LANGS[0]; document.documentElement.lang=lang; document.documentElement.dir=l.dir; },[lang]);
  useEffect(()=>{ localStorage.setItem('cb_currency', currency); },[currency]);
  useEffect(()=>{ localStorage.setItem('cb_cart', JSON.stringify(cart)); },[cart]);
  useEffect(()=>{ localStorage.setItem('cb_user', JSON.stringify(user)); },[user]);

  const load = async () => {
    try { setLoading(true); const d = await api('/api/public/bootstrap?path=' + encodeURIComponent(location.pathname)); setData(d); setError(''); }
    catch(e){ setError(e.message); } finally { setLoading(false); }
  };
  useEffect(()=>{ load(); },[]);

  const rates = data.settings?.currencies || { USD:1, TRY:32.5, EUR:0.92 };
  const formatPrice = (usd) => {
    const rate = rates[currency] || 1;
    const val = Number(usd||0) * rate;
    return new Intl.NumberFormat(lang==='ar'?'ar-EG':lang==='tr'?'tr-TR':'en-US', {style:'currency', currency}).format(val);
  };
  const L = (obj)=> pick(obj, lang);
  const addToCart = (product, qty=1) => {
    setCart(prev=>{
      const f = prev.find(i=>i.id===product.id);
      if (f) return prev.map(i=>i.id===product.id?{...i, qty:i.qty+qty}:i);
      return [...prev, {id:product.id, name:product.name, priceUSD:product.priceUSD, image:product.image, sku:product.sku, qty}];
    });
  };
  const removeFromCart = (id)=> setCart(prev=>prev.filter(i=>i.id!==id));
  const updateQty = (id, qty)=> setCart(prev=>prev.map(i=>i.id===id?{...i, qty:Math.max(1,qty)}:i));
  const clearCart = ()=> setCart([]);
  const cartTotalUSD = cart.reduce((s,i)=>s + (Number(i.priceUSD)||0)*i.qty, 0);

  const login = async (email,password) => {
    const d = await api('/api/auth/login', {method:'POST', body:JSON.stringify({email,password})});
    localStorage.setItem('cb_token', d.token); setUser(d.user); return d.user;
  };
  const logout = ()=> { localStorage.removeItem('cb_token'); setUser(null); };
  const adminFetch = (url, opts={}) => api(url, opts);

  const value = useMemo(()=>({ lang,setLang,currency,setCurrency,data,setData,cart,addToCart,removeFromCart,updateQty,clearCart,cartTotalUSD,formatPrice,L,user,setUser,login,logout,adminFetch,loading,error,load, rates }), [lang,currency,data,cart,user,loading,error]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useApp = ()=> useContext(Ctx);
