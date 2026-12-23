import React, { useState } from 'react';
import { useApp } from '../context';
import { t } from '../i18n';

export default function Contact() {
  const { data, L, lang } = useApp();
  const [form, setForm] = useState({name:'', phone:'', message:''});
  const wa = (data.settings?.whatsapp||'+905526398783').replace(/[^0-9]/g,'');
  const send = (e)=>{ e.preventDefault(); const msg = encodeURIComponent('Hello Canbas Auto,\nName: '+form.name+'\nPhone: '+form.phone+'\nMessage: '+form.message); window.open('https://wa.me/'+wa+'?text='+msg,'_blank'); };
  return (
    <>
      <div className="page-hero"><div className="container"><h1>{t.contact.title[lang]}</h1><p>{L(data.settings?.shipping)}</p></div></div>
      <section className="section"><div className="container grid-2">
        <div className="card"><div className="card-body">
          <h2>WhatsApp</h2>
          <p>For orders and information, contact us directly on WhatsApp.</p>
          <p><strong>WhatsApp:</strong> <a href={'https://wa.me/'+wa} target="_blank" rel="noreferrer">{data.settings?.whatsapp}</a></p>
          <p><strong>Email:</strong> {data.settings?.contactEmail}</p>
          <p><strong>Address:</strong> {L(data.settings?.address)}</p>
        </div></div>
        <div className="card"><div className="card-body">
          <h2>{t.contact.send[lang]}</h2>
          <form onSubmit={send}>
            <div className="form-group"><label>Name</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
            <div className="form-group"><label>Phone</label><input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} /></div>
            <div className="form-group"><label>{t.contact.message[lang]}</label><textarea className="input" rows="5" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} required /></div>
            <button className="btn btn-primary" type="submit">{t.contact.send[lang]}</button>
          </form>
        </div></div>
      </div></section>
    </>
  );
}
