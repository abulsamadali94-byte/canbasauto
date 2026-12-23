import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context';
import { t } from '../i18n';

export default function Home() {
  const { data, L, lang, formatPrice, addToCart } = useApp();
  const s = data.settings || {};
  const featured = data.products.slice(0, 3);
  const cats = data.categories.slice(0,4);
  const depts = data.trainingDepartments;

  return (
    <>
      <section className="hero">
        <img className="hero-bg" src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1800&auto=format&fit=crop" alt="Automotive technology" />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="eyebrow" style={{color:'#bde7c7'}}>CANBAS AUTO</div>
          <h1>{L(s.heroTitle) || t.home.finder[lang]}</h1>
          <p>{L(s.heroSubtitle)}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/products">{t.nav.exploreProducts[lang]}</Link>
            <Link className="btn btn-secondary" to="/training">{t.nav.exploreTraining[lang]}</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="eyebrow">Products</div>
          <h2>{t.home.categories[lang]}</h2>
          <div className="grid-4">
            {cats.map(c => (
              <Link key={c.id} to={'/products?category=' + c.id} className="card">
                <img className="cover" src={c.image} alt={L(c.name)} loading="lazy" />
                <div className="card-body"><h3 style={{marginBottom:6}}>{L(c.name)}</h3><span className="muted">Explore</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="eyebrow">Store</div>
          <h2>{t.home.featured[lang]}</h2>
          <div className="grid-3">
            {featured.map(p => (
              <div className="card product-card" key={p.id}>
                <Link to={'/product/' + p.id}><img className="cover" src={p.image} alt={L(p.name)} loading="lazy" /></Link>
                <div className="card-body">
                  <div className="badge">{p.brand || 'Canbas'}</div>
                  <h3 style={{margin:'12px 0 8px', fontSize:20}}>{L(p.name)}</h3>
                  <p className="muted" style={{minHeight:44}}>{L(p.description).slice(0,90)}...</p>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,marginTop:14}}>
                    <span className="price">{formatPrice(p.priceUSD)}</span>
                    <button className="btn btn-primary" onClick={()=>addToCart(p,1)}>{t.product.addToCart[lang]}</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="banner">
            <img src={s.adBanner?.image} alt={L(s.adBanner?.title)} loading="lazy" />
            <div className="banner-content">
              <div className="eyebrow" style={{color:'#bde7c7'}}>Promotion</div>
              <h2>{L(s.adBanner?.title)}</h2>
              <p>{L(s.adBanner?.text)}</p>
              <Link className="btn btn-primary" to={s.adBanner?.link || '/training'}>{L(s.adBanner?.cta)}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="eyebrow">Training</div>
          <h2>{t.home.departments[lang]}</h2>
          <div className="grid-4">
            {depts.map(d => (
              <div className="card" key={d.id}>
                <img className="cover" src={d.image} alt={L(d.name)} loading="lazy" />
                <div className="card-body">
                  <h3 style={{fontSize:20}}>{L(d.name)}</h3>
                  <p className="muted" style={{fontSize:14}}>{L(d.description).slice(0,110)}...</p>
                  <Link className="btn btn-outline" to="/training">{t.nav.exploreTraining[lang]}</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="eyebrow">Canbas Auto</div>
          <h2>{t.home.why[lang]}</h2>
          <div className="feature-list">
            {[
              {title:{en:'Professional Products',ar:'منتجات احترافية',tr:'Profesyonel Ürünler'}, text:{en:'Automotive tools, keys, diagnostics, and electronic solutions.',ar:'أدوات سيارات ومفاتيح وتشخيص وحلول إلكترونية.',tr:'Otomotiv araçları, anahtarlar, teşhis ve elektronik çözümler.'}},
              {title:{en:'Specialized Training',ar:'تدريب متخصص',tr:'Uzman Eğitim'}, text:{en:'Four practical training departments for modern vehicle technology.',ar:'أربعة أقسام تدريب عملية لتكنولوجيا المركبات الحديثة.',tr:'Modern araç teknolojisi için dört uygulamalı eğitim bölümü.'}},
              {title:{en:'Worldwide Delivery',ar:'توصيل حول العالم',tr:'Dünya Geneli Teslimat'}, text:{en:'We deliver everywhere. Order and shipping are confirmed on WhatsApp.',ar:'نوصل إلى كل مكان. يتم تأكيد الطلب والشحن عبر واتساب.',tr:'Her yere teslimat. Sipariş ve kargo WhatsApp üzerinden onaylanır.'}},
            ].map((f,i)=> (
              <div className="feature" key={i}><div className="icon">✓</div><h3>{L(f.title)}</h3><p>{L(f.text)}</p></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
