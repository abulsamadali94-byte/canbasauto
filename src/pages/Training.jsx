import React, { useState } from 'react';
import { useApp } from '../context';
import { t } from '../i18n';

export default function Training() {
  const { data, L, lang, formatPrice } = useApp();
  const [form, setForm] = useState({name:'',email:'',phone:'',country:'',courseId:'',level:'Beginner',message:''});
  const [sent, setSent] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/public/registrations', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(form)});
    const d = await res.json();
    if (d.ok) { setSent('Registration received. We will contact you on WhatsApp/email.'); setForm({name:'',email:'',phone:'',country:'',courseId:'',level:'Beginner',message:''}); }
  };

  return (
    <>
      <div className="page-hero"><div className="container"><div className="eyebrow">Canbas Academy</div><h1>{t.training.departments[lang]}</h1><p>{L(data.settings?.about)}</p></div></div>
      <section className="section">
        <div className="container grid-4">
          {data.trainingDepartments.map(d => (
            <div className="card" key={d.id}><img className="cover" src={d.image} alt={L(d.name)} loading="lazy" /><div className="card-body"><h3 style={{fontSize:20}}>{L(d.name)}</h3><p className="muted" style={{fontSize:14}}>{L(d.description)}</p></div></div>
          ))}
        </div>
      </section>
      <section className="section section-muted">
        <div className="container grid-2" style={{alignItems:'start'}}>
          <div>
            <div className="eyebrow">Courses</div>
            <h2>{lang==='ar'?'الدورات المتاحة':'Available Courses'}</h2>
            <div style={{display:'grid',gap:16}}>
              {data.courses.map(c => (
                <div className="card" key={c.id}><div className="card-body">
                  <div className="badge">{c.level}</div>
                  <h3 style={{marginTop:10}}>{L(c.title)}</h3>
                  <p className="muted">{L(c.description)}</p>
                  <p className="muted"><strong>{t.training.duration[lang]}:</strong> {c.duration} &nbsp; | &nbsp; <strong>{t.training.seats[lang]}:</strong> {c.seats} &nbsp; | &nbsp; <strong>{t.product.price[lang]}:</strong> {formatPrice(c.priceUSD)}</p>
                </div></div>
              ))}
            </div>
          </div>
          <div className="card"><div className="card-body">
            <h2 style={{fontSize:32}}>{t.training.register[lang]}</h2>
            {sent && <div className="notice">{sent}</div>}
            <form onSubmit={submit}>
              <div className="form-group"><label>Full name</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
              <div className="form-group"><label>Email</label><input className="input" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required /></div>
              <div className="form-grid">
                <div className="form-group"><label>Phone / WhatsApp</label><input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required /></div>
                <div className="form-group"><label>Country</label><input className="input" value={form.country} onChange={e=>setForm({...form,country:e.target.value})} /></div>
              </div>
              <div className="form-group"><label>Course</label><select className="input" value={form.courseId} onChange={e=>setForm({...form,courseId:e.target.value})} required><option value="">Select course</option>{data.courses.map(c=><option key={c.id} value={c.id}>{L(c.title)}</option>)}</select></div>
              <div className="form-group"><label>Level</label><select className="input" value={form.level} onChange={e=>setForm({...form,level:e.target.value})}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div>
              <div className="form-group"><label>Message</label><textarea className="input" rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} /></div>
              <button className="btn btn-primary" type="submit">{t.training.register[lang]}</button>
            </form>
          </div></div>
        </div>
      </section>
    </>
  );
}
