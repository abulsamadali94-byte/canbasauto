import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../context';
import { t } from '../i18n';

export default function Products() {
  const { data, L, lang, formatPrice, addToCart } = useApp();
  const [sp, setSp] = useSearchParams();
  const [q, setQ] = useState(sp.get('q') || '');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const category = sp.get('category') || '';

  const makes = useMemo(()=>[...new Set(data.products.flatMap(p=>(p.compatibility||[]).map(c=>c.make)).filter(Boolean))], [data.products]);
  const models = useMemo(()=>[...new Set(data.products.flatMap(p=>(p.compatibility||[]).filter(c=>!make||c.make===make).map(c=>c.model)).filter(Boolean))], [data.products, make]);
  const years = useMemo(()=>{ const s=new Set(); data.products.forEach(p=>(p.compatibility||[]).forEach(c=>{ for(let y=c.yearFrom;y<=c.yearTo;y++) s.add(String(y)); })); return [...s].sort().reverse(); },[data.products]);

  const filtered = data.products.filter(p => {
    if (category && p.category !== category) return false;
    const hay = (L(p.name)+' '+p.sku+' '+(p.brand||'')+' '+L(p.description)).toLowerCase();
    if (q && !hay.includes(q.toLowerCase())) return false;
    const comp = p.compatibility || [];
    if (make && !comp.some(c=>c.make===make)) return false;
    if (model && !comp.some(c=>c.model===model)) return false;
    if (year && !comp.some(c=>Number(year)>=c.yearFrom && Number(year)<=c.yearTo)) return false;
    return true;
  });

  return (
    <>
      <div className="page-hero"><div className="container"><div className="eyebrow">Catalog</div><h1>{t.nav.products[lang]}</h1><p>Professional automotive products, keys, diagnostics, and ECU solutions.</p></div></div>
      <section className="section">
        <div className="container">
          <div className="filters">
            <input className="input" style={{maxWidth:260}} placeholder={t.home.search[lang]} value={q} onChange={e=>setQ(e.target.value)} />
            <select className="input" style={{maxWidth:220}} value={category} onChange={e=>setSp(v=>{ if(e.target.value) v.set('category',e.target.value); else v.delete('category'); return v; })}>
              <option value="">{t.home.all[lang]} Categories</option>
              {data.categories.map(c=><option key={c.id} value={c.id}>{L(c.name)}</option>)}
            </select>
            <select className="input" style={{maxWidth:180}} value={make} onChange={e=>{setMake(e.target.value); setModel('');}}><option value="">{t.home.make[lang]}</option>{makes.map(m=><option key={m} value={m}>{m}</option>)}</select>
            <select className="input" style={{maxWidth:180}} value={model} onChange={e=>setModel(e.target.value)}><option value="">{t.home.model[lang]}</option>{models.map(m=><option key={m} value={m}>{m}</option>)}</select>
            <select className="input" style={{maxWidth:140}} value={year} onChange={e=>setYear(e.target.value)}><option value="">{t.home.year[lang]}</option>{years.map(y=><option key={y} value={y}>{y}</option>)}</select>
          </div>
          <div className="muted" style={{marginBottom:18}}>{filtered.length} products</div>
          <div className="grid-3">
            {filtered.map(p => (
              <div className="card product-card" key={p.id}>
                <Link to={'/product/'+p.id}><img className="cover" src={p.image} alt={L(p.name)} loading="lazy" /></Link>
                <div className="card-body">
                  <div style={{display:'flex',justifyContent:'space-between',gap:8}}><span className="badge">{p.brand||'Brand'}</span><span className="muted" style={{fontSize:12}}>{p.sku}</span></div>
                  <h3 style={{margin:'12px 0 8px',fontSize:20}}><Link to={'/product/'+p.id}>{L(p.name)}</Link></h3>
                  <p className="muted" style={{minHeight:44}}>{L(p.description).slice(0,100)}...</p>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,marginTop:14}}>
                    <div><div className="price">{formatPrice(p.priceUSD)}</div><div className="muted" style={{fontSize:12}}>{p.stock>0?('In stock ('+p.stock+')'):'Out of stock'}</div></div>
                    <button className="btn btn-primary" onClick={()=>addToCart(p,1)}>{t.product.addToCart[lang]}</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
