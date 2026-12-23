import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context';
import { t } from '../i18n';

export default function ProductDetail() {
  const { id } = useParams();
  const { data, L, lang, formatPrice, addToCart } = useApp();
  const p = data.products.find(x=>x.id===id);
  if (!p) return <div className="container section"><p>Product not found.</p></div>;
  const wa = (data.settings?.whatsapp||'+905526398783').replace(/[^0-9]/g,'');
  const msg = encodeURIComponent('Hello Canbas Auto, I want to order: ' + L(p.name) + ' (SKU: ' + p.sku + ').');
  return (
    <>
      <div className="page-hero"><div className="container"><div className="eyebrow"><Link to="/products">{t.nav.products[lang]}</Link></div><h1 style={{fontSize:'clamp(30px,4vw,52px)'}}>{L(p.name)}</h1></div></div>
      <section className="section">
        <div className="container grid-2" style={{alignItems:'start'}}>
          <div className="card"><img src={p.image} alt={L(p.name)} style={{width:'100%',height:460,objectFit:'cover'}} /></div>
          <div>
            <div className="badge">{p.brand}</div>
            <p style={{marginTop:16}}>{L(p.description)}</p>
            <div className="price" style={{fontSize:34, margin:'18px 0'}}>{formatPrice(p.priceUSD)}</div>
            <p className="muted"><strong>{t.product.sku[lang]}:</strong> {p.sku} &nbsp; | &nbsp; <strong>{t.product.stock[lang]}:</strong> {p.stock}</p>
            <div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:18}}>
              <button className="btn btn-primary" onClick={()=>addToCart(p,1)}>{t.product.addToCart[lang]}</button>
              <a className="btn btn-outline" href={'https://wa.me/' + wa + '?text=' + msg} target="_blank" rel="noreferrer">{t.product.whatsapp[lang]}</a>
            </div>
            <div style={{marginTop:28}}>
              <h3>{t.product.specs[lang]}</h3>
              <div className="table-wrap"><table><tbody>{Object.entries(p.specs||{}).map(([k,v])=>(<tr key={k}><th style={{width:220}}>{k}</th><td>{String(v)}</td></tr>))}</tbody></table></div>
            </div>
          </div>
        </div>
        <div className="container" style={{marginTop:28}}>
          <h3>{t.product.compatibility[lang]}</h3>
          <div className="table-wrap"><table><thead><tr><th>Make</th><th>Model</th><th>Year</th><th>Status</th><th>Source</th><th>Checked</th></tr></thead><tbody>
            {(p.compatibility||[]).length ? (p.compatibility||[]).map((c,i)=>(<tr key={i}><td>{c.make}</td><td>{c.model}</td><td>{c.yearFrom}-{c.yearTo}</td><td>{c.status}</td><td>{c.source||'-'}</td><td>{c.checkedAt||'-'}</td></tr>)) : <tr><td colSpan="6">Compatibility not confirmed. Contact us on WhatsApp.</td></tr>}
          </tbody></table></div>
        </div>
      </section>
    </>
  );
}
