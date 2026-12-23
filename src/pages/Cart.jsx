import React, { useState } from 'react';
import { useApp } from '../context';
import { t } from '../i18n';

export default function Cart() {
  const { cart, removeFromCart, updateQty, cartTotalUSD, formatPrice, L, lang, data, clearCart } = useApp();
  const [form, setForm] = useState({name:'', phone:'', address:'', note:''});
  const [sent, setSent] = useState('');

  const place = async (e) => {
    e.preventDefault();
    const order = { ...form, items: cart, totalUSD: cartTotalUSD, currency: 'USD' };
    const res = await fetch('/api/public/orders', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(order)});
    const d = await res.json();
    if (d.ok) {
      const lines = cart.map(i => '- ' + L(i.name) + ' x' + i.qty + ' (SKU:' + (i.sku||'') + ')').join('\n');
      const msg = encodeURIComponent('Hello Canbas Auto, I want to place an order:\n' + lines + '\nTotal: ' + formatPrice(cartTotalUSD) + '\nName: ' + form.name + '\nPhone: ' + form.phone + '\nAddress: ' + form.address + '\nNote: ' + form.note + '\nOrder ID: ' + d.orderId);
      const wa = (data.settings?.whatsapp||'+905526398783').replace(/[^0-9]/g,'');
      window.open('https://wa.me/' + wa + '?text=' + msg, '_blank');
      setSent('Order saved. WhatsApp opened to confirm your order.');
      clearCart();
    }
  };

  return (
    <>
      <div className="page-hero"><div className="container"><h1>{t.cart.title[lang]}</h1></div></div>
      <section className="section"><div className="container grid-2" style={{alignItems:'start'}}>
        <div>
          {cart.length===0 ? <p>{t.cart.empty[lang]}</p> : cart.map(i => (
            <div className="card" key={i.id} style={{marginBottom:14}}><div className="card-body" style={{display:'flex',gap:16,alignItems:'center'}}>
              <img src={i.image} alt={L(i.name)} style={{width:90,height:90,objectFit:'cover',borderRadius:12}} />
              <div style={{flex:1}}>
                <h3 style={{marginBottom:6,fontSize:18}}>{L(i.name)}</h3>
                <div className="muted">{formatPrice(i.priceUSD)}</div>
              </div>
              <input className="input" type="number" min="1" value={i.qty} onChange={e=>updateQty(i.id, Number(e.target.value))} style={{width:80}} />
              <button className="btn btn-outline" onClick={()=>removeFromCart(i.id)}>{t.cart.remove[lang]}</button>
            </div></div>
          ))}
          {cart.length>0 && <div style={{textAlign:'right',marginTop:16}}><h3>{t.cart.total[lang]}: {formatPrice(cartTotalUSD)}</h3></div>}
        </div>
        <div className="card"><div className="card-body">
          <h2 style={{fontSize:30}}>{t.cart.checkout[lang]}</h2>
          {sent && <div className="notice">{sent}</div>}
          <form onSubmit={place}>
            <div className="form-group"><label>{t.cart.name[lang]}</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
            <div className="form-group"><label>{t.cart.phone[lang]}</label><input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required /></div>
            <div className="form-group"><label>{t.cart.address[lang]}</label><input className="input" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} required /></div>
            <div className="form-group"><label>{t.cart.note[lang]}</label><textarea className="input" rows="4" value={form.note} onChange={e=>setForm({...form,note:e.target.value})} /></div>
            <button className="btn btn-primary" type="submit" disabled={!cart.length}>{t.cart.place[lang]}</button>
          </form>
          <p className="muted" style={{marginTop:14,fontSize:13}}>{L(data.settings?.shipping)}</p>
        </div></div>
      </div></section>
    </>
  );
}
