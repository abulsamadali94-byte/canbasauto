import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../context';
import { LANGS, t } from '../i18n';

export default function Layout({children}) {
  const { lang, setLang, currency, setCurrency, data, cart } = useApp();
  const [open, setOpen] = useState(false);
  const s = data.settings || {};
  const wa = (s.whatsapp || '+905526398783').replace(/[^0-9]/g,'');
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Link className="brand" to="/">
            <img src="/logo.png" alt="Canbas Auto logo" />
            <span>Canbas Auto</span>
          </Link>
          <button className="btn btn-outline mobile-toggle" onClick={()=>setOpen(v=>!v)}>☰</button>
          <nav className={'nav ' + (open ? 'open':'')}>
            <NavLink to="/products" onClick={()=>setOpen(false)}>{t.nav.products[lang]}</NavLink>
            <NavLink to="/training" onClick={()=>setOpen(false)}>{t.nav.training[lang]}</NavLink>
            <NavLink to="/about" onClick={()=>setOpen(false)}>{t.nav.about[lang]}</NavLink>
            <NavLink to="/contact" onClick={()=>setOpen(false)}>{t.nav.contact[lang]}</NavLink>
            <NavLink to="/admin" onClick={()=>setOpen(false)}>{t.nav.admin[lang]}</NavLink>
          </nav>
          <div className="header-actions">
            <select className="select" value={lang} onChange={e=>setLang(e.target.value)} aria-label="Language">
              {LANGS.map(l=><option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
            <select className="select" value={currency} onChange={e=>setCurrency(e.target.value)} aria-label="Currency">
              {Object.keys(s.currencies || {USD:1,TRY:32.5,EUR:0.92}).map(c=><option key={c} value={c}>{c}</option>)}
            </select>
            <Link className="btn btn-outline" to="/cart">{t.nav.cart[lang]} ({cart.reduce((a,i)=>a+i.qty,0)})</Link>
          </div>
        </div>
      </header>
      {children}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="brand" style={{color:'#fff', marginBottom:12}}><img src="/logo.png" alt="Canbas Auto" /><span>Canbas Auto</span></div>
            <p>{s.about?.[lang] || s.about?.en}</p>
            <p>{t.contact.title[lang]}: <a href={'https://wa.me/' + wa} target="_blank" rel="noreferrer">{s.whatsapp}</a></p>
          </div>
          <div><h4>{t.nav.products[lang]}</h4><ul><li><Link to="/products">Keys & Remotes</Link></li><li><Link to="/products">Diagnostic Tools</Link></li><li><Link to="/products">ECU Tools</Link></li></ul></div>
          <div><h4>{t.nav.training[lang]}</h4><ul><li><Link to="/training">{lang==='ar'?'برمجة المفاتيح':'Key Programming'}</Link></li><li><Link to="/training">{lang==='ar'?'تشخيص الأعطال':'Diagnostics'}</Link></li><li><Link to="/training">ECU / EV</Link></li></ul></div>
          <div><h4>{t.contact.title[lang]}</h4><ul><li>{s.address?.[lang] || s.address?.en}</li><li><a href={'mailto:' + (s.contactEmail||'')}>{s.contactEmail}</a></li><li><a href={'https://wa.me/' + wa} target="_blank" rel="noreferrer">WhatsApp: {s.whatsapp}</a></li></ul></div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Canbas Auto. All rights reserved.</span>
          <span>USD base pricing • Worldwide delivery • WhatsApp ordering</span>
        </div>
      </footer>
      <a className="whatsapp-float" href={'https://wa.me/' + wa} target="_blank" rel="noreferrer" aria-label="WhatsApp">✆</a>
    </>
  );
}
