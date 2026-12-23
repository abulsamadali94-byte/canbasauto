import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuid } from 'uuid';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DB_PATH = path.join(__dirname, 'db.json');
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'canbas-local-dev-secret-change-me';
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'abulsamadali94@gmail.com').toLowerCase();
const WHATSAPP = process.env.CANBAS_WHATSAPP_NUMBER || '+905526398783';

const defaultDb = {
  settings: {
    siteName: { en: 'Canbas Auto', ar: 'كانباس أوتو', tr: 'Canbas Auto' },
    tagline: { en: 'Advanced Automotive Technology, Tools & Professional Training', ar: 'تكنولوجيا سيارات متقدمة وأدوات وتدريب مهني', tr: 'Gelişmiş Otomotiv Teknolojisi, Araçlar ve Profesyonel Eğitim' },
    whatsapp: WHATSAPP,
    contactEmail: ADMIN_EMAIL,
    address: { en: 'Turkey (address to be confirmed)', ar: 'تركيا (العنوان سيتم تأكيده)', tr: 'Türkiye (adres doğrulanacak)' },
    currencyBase: 'USD',
    currencies: { USD: 1, TRY: 32.5, EUR: 0.92 },
    defaultLanguage: 'en',
    heroTitle: { en: 'Advanced Automotive Technology, Tools & Professional Training', ar: 'تكنولوجيا السيارات المتقدمة والأدوات والتدريب المهني', tr: 'Gelişmiş Otomotiv Teknolojisi, Araçlar ve Profesyonel Eğitim' },
    heroSubtitle: { en: 'Discover professional automotive solutions, advanced diagnostic equipment, key programming tools, and specialized technical training.', ar: 'اكتشف حلول السيارات الاحترافية ومعدات التشخيص المتقدمة وأدوات برمجة المفاتيح والتدريب الفني المتخصص.', tr: 'Profesyonel otomotiv çözümlerini, gelişmiş teşhis ekipmanlarını, anahtar programlama araçlarını ve uzman teknik eğitimi keşfedin.' },
    adBanner: {
      enabled: true,
      title: { en: 'Upgrade Your Automotive Skills', ar: 'طوّر مهاراتك في مجال السيارات', tr: 'Otomotiv Becerilerinizi Geliştirin' },
      text: { en: 'Join our professional automotive training programs and develop practical skills in modern vehicle technology.', ar: 'انضم إلى برامج التدريب المهنية في مجال السيارات وطور مهارات عملية في تكنولوجيا المركبات الحديثة.', tr: 'Profesyonel otomotiv eğitim programlarımıza katılın ve modern araç teknolojisinde pratik beceriler geliştirin.' },
      cta: { en: 'Discover Our Training Programs', ar: 'اكتشف برامجنا التدريبية', tr: 'Eğitim Programlarımızı Keşfedin' },
      link: '/training',
      image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1600&auto=format&fit=crop'
    },
    shipping: { en: 'We deliver everywhere. Shipping cost and timing are confirmed via WhatsApp before dispatch.', ar: 'نقوم بالتوصيل إلى كل مكان. يتم تأكيد تكلفة الشحن والوقت عبر واتساب قبل الإرسال.', tr: 'Her yere teslimat yapıyoruz. Kargo ücreti ve süresi gönderim öncesi WhatsApp üzerinden onaylanır.' },
    about: { en: 'Canbas Auto provides professional automotive products, diagnostic solutions, and specialized technical training for the automotive industry.', ar: 'توفر كانباس أوتو منتجات سيارات احترافية وحلول تشخيص وتدريبًا فنيًا متخصصًا لقطاع السيارات.', tr: 'Canbas Auto, otomotiv sektörü için profesyonel otomotiv ürünleri, teşhis çözümleri ve uzman teknik eğitim sunar.' }
  },
  users: [],
  categories: [
    { id: 'keys-remotes', name: { en: 'Keys & Remotes', ar: 'المفاتيح والريموتات', tr: 'Anahtarlar ve Kumandalar' }, image: 'https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=1200&auto=format&fit=crop' },
    { id: 'diagnostic-tools', name: { en: 'Diagnostic Tools', ar: 'أدوات التشخيص', tr: 'Teşhis Araçları' }, image: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?q=80&w=1200&auto=format&fit=crop' },
    { id: 'key-programming', name: { en: 'Key Programming Devices', ar: 'أجهزة برمجة المفاتيح', tr: 'Anahtar Programlama Cihazları' }, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop' },
    { id: 'ecu-tools', name: { en: 'ECU & Chip Tuning', ar: 'برمجة و صيانة وحدات ECU', tr: 'ECU ve Chip Tuning' }, image: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?q=80&w=1200&auto=format&fit=crop' }
  ],
  products: [
    { id: 'p1', name: { en: '2008-2015 Honda Accord/Pilot 4-Button Remote Head Key (Aftermarket)', ar: 'مفتاح ريموت هوندا أكورد/بايلوت 2008-2015 بأربعة أزرار (بديل)', tr: '2008-2015 Honda Accord/Pilot 4 Düğmeli Uzaktan Kumanda Kafa Anahtar (Aftermarket)' }, sku: 'RHK-HON-ACC2', brand: 'KeyFobs', category: 'keys-remotes', priceUSD: 11.5, stock: 25, status: 'active', image: 'https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=1200&auto=format&fit=crop', description: { en: 'Aftermarket remote head key. FCC ID: KR55WK49308. Frequency 314MHz. Chip Phillips 46. Battery CR1616.', ar: 'مفتاح ريموت بديل. FCC: KR55WK49308. تردد 314MHz. شريحة Phillips 46. بطارية CR1616.', tr: 'Aftermarket uzaktan kumanda kafa anahtar. FCC ID: KR55WK49308. Frekans 314MHz. Çip Phillips 46. Pil CR1616.' }, specs: { 'FCC ID': 'KR55WK49308', 'Chip': 'Phillips 46', 'Frequency': '314 MHz', 'Battery': 'CR1616', 'Buttons': 'Lock, Unlock, Trunk, Panic' }, compatibility: [{ make: 'Honda', model: 'Accord', yearFrom: 2008, yearTo: 2015, status: 'Compatible', source: 'Sample', checkedAt: '2026-05-13' }, { make: 'Honda', model: 'Pilot', yearFrom: 2009, yearTo: 2015, status: 'Compatible', source: 'Sample', checkedAt: '2026-05-13' }] },
    { id: 'p2', name: { en: 'Autel MaxiIM KM100 Universal Key Generator Kit', ar: 'جهاز Autel MaxiIM KM100 لتوليد وبرمجة المفاتيح', tr: 'Autel MaxiIM KM100 Evrensel Anahtar Üretici Kiti' }, sku: 'AUTEL-KM100', brand: 'Autel', category: 'key-programming', priceUSD: 455, stock: 8, status: 'active', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop', description: { en: 'Professional universal key generation and programming device. Specifications to be confirmed by admin.', ar: 'جهاز احترافي لتوليد وبرمجة المفاتيح. المواصفات يتم تأكيدها من قبل الإدارة.', tr: 'Profesyonel evrensel anahtar üretim ve programlama cihazı. Teknik özellikler yönetici tarafından doğrulanacaktır.' }, specs: { 'Type': 'Key Programmer', 'Brand': 'Autel' }, compatibility: [] },
    { id: 'p3', name: { en: 'OBD2 Diagnostic Scanner - Professional', ar: 'جهاز فحص وتشخيص أعطال OBD2 احترافي', tr: 'OBD2 Arıza Teşhis Cihazı - Profesyonel' }, sku: 'DIAG-OBD2-PRO', brand: 'Launch', category: 'diagnostic-tools', priceUSD: 299, stock: 12, status: 'active', image: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?q=80&w=1200&auto=format&fit=crop', description: { en: 'Professional diagnostic scanner for fault code reading, live data, and vehicle inspection.', ar: 'جهاز تشخيص احترافي لقراءة أكواد الأعطال والبيانات الحية وفحص المركبة.', tr: 'Arıza kodu okuma, canlı veri ve araç incelemesi için profesyonel teşhis cihazı.' }, specs: { 'Function': 'Diagnostics', 'Connection': 'OBD2' }, compatibility: [] }
  ],
  trainingDepartments: [
    { id: 'key-programming', name: { en: 'Key & Remote Programming', ar: 'قسم برمجة المفاتيح والريموتات', tr: 'Anahtar ve Kumanda Programlama' }, description: { en: 'Professional training in automotive key programming, remote programming, transponder technology, key identification, and related automotive key systems.', ar: 'تدريب احترافي على برمجة مفاتيح السيارات وبرمجة الريموت وتقنية الترانسبوندر وتحديد المفاتيح وأنظمة مفاتيح السيارات.', tr: 'Otomotiv anahtar programlama, kumanda programlama, transponder teknolojisi, anahtar tanımlama ve ilgili anahtar sistemlerinde profesyonel eğitim.' }, image: 'https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=1200&auto=format&fit=crop' },
    { id: 'diagnostics', name: { en: 'Automotive Programming, Inspection & Diagnostics', ar: 'قسم برمجة وفحص وتشخيص أعطال السيارات', tr: 'Araç Programlama, Kontrol ve Arıza Teşhisi' }, description: { en: 'Professional training in automotive diagnostics, vehicle inspection, electronic systems, and automotive programming.', ar: 'تدريب احترافي على تشخيص السيارات وفحص المركبات والأنظمة الإلكترونية وبرمجة السيارات.', tr: 'Otomotiv teşhisi, araç kontrolü, elektronik sistemler ve araç programlama konularında profesyonel eğitim.' }, image: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?q=80&w=1200&auto=format&fit=crop' },
    { id: 'ecu', name: { en: 'Automotive ECU Maintenance', ar: 'قسم صيانة عقول السيارات', tr: 'Araç Beyni (ECU) Bakımı ve Onarımı' }, description: { en: 'Specialized training in automotive electronic control units and their maintenance.', ar: 'تدريب متخصص على وحدات التحكم الإلكترونية في السيارات وصيانتها.', tr: 'Otomotiv elektronik kontrol üniteleri ve bakımları konusunda uzman eğitim.' }, image: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?q=80&w=1200&auto=format&fit=crop' },
    { id: 'ev', name: { en: 'Electric Vehicle Programming & Diagnostics', ar: 'قسم برمجة وفحص السيارات الكهربائية', tr: 'Elektrikli Araç Programlama ve Arıza Teşhisi' }, description: { en: 'Professional training focused on electric vehicle technology, inspection, diagnostics, and electronic systems. High-voltage safety prerequisites apply.', ar: 'تدريب احترافي يركز على تقنية المركبات الكهربائية والفحص والتشخيص والأنظمة الإلكترونية. تطبق متطلبات السلامة للجهد العالي.', tr: 'Elektrikli araç teknolojisi, kontrol, teşhis ve elektronik sistemlere odaklanan profesyonel eğitim. Yüksek gerilim güvenlik ön koşulları geçerlidir.' }, image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1200&auto=format&fit=crop' }
  ],
  courses: [
    { id: 'c1', departmentId: 'key-programming', title: { en: 'Automotive Key & Remote Programming Fundamentals', ar: 'أساسيات برمجة مفاتيح وريموت السيارات', tr: 'Otomotiv Anahtar ve Kumanda Programlama Temelleri' }, level: 'Beginner', duration: '16 hours', priceUSD: 350, seats: 10, status: 'published', description: { en: 'Hands-on fundamentals for key/remote programming, transponders, and safe workflows.', ar: 'أساسيات عملية لبرمجة المفاتيح والريموت والترانسبوندر وإجراءات العمل الآمنة.', tr: 'Anahtar/kumanda programlama, transponderlar ve güvenli iş akışları için uygulamalı temel eğitim.' } },
    { id: 'c2', departmentId: 'diagnostics', title: { en: 'OBD Diagnostics & Fault Code Analysis', ar: 'تشخيص OBD وتحليل أكواد الأعطال', tr: 'OBD Teşhis ve Arıza Kodu Analizi' }, level: 'Intermediate', duration: '20 hours', priceUSD: 420, seats: 10, status: 'published', description: { en: 'Diagnostic workflow, OBD scanners, live data, and fault-code troubleshooting.', ar: 'سير عمل التشخيص وأجهزة فحص OBD والبيانات الحية واستكشاف أكواد الأعطال.', tr: 'Teşhis iş akışı, OBD tarayıcılar, canlı veri ve arıza kodu giderme.' } }
  ],
  orders: [],
  registrations: [],
  analytics: { visits: 0, events: [] }
};

function loadDb() {
  if (!fs.existsSync(DB_PATH)) fs.writeFileSync(DB_PATH, JSON.stringify(defaultDb, null, 2));
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}
function saveDb(db) { fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2)); }
function ensureAdmin(db) {
  const exists = db.users.find(u => u.email.toLowerCase() === ADMIN_EMAIL);
  if (!exists) {
    const passwordHash = bcrypt.hashSync('ChangeMeNow!2026', 10);
    db.users.push({ id: uuid(), email: ADMIN_EMAIL, name: 'Owner Admin', role: 'admin', passwordHash, mustChangePassword: true, createdAt: new Date().toISOString() });
    saveDb(db);
    console.log('Admin bootstrap created for', ADMIN_EMAIL, 'temporary password: ChangeMeNow!2026 (change on first login)');
  }
}

const db = loadDb();
db.settings.whatsapp = db.settings.whatsapp || WHATSAPP;
db.settings.contactEmail = db.settings.contactEmail || ADMIN_EMAIL;
ensureAdmin(db);

const app = express();
app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());
app.use(cors());
app.use(express.json({ limit: '2mb' }));

function auth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try { req.user = jwt.verify(token, JWT_SECRET); next(); } catch { return res.status(401).json({ error: 'Invalid token' }); }
}
function adminOnly(req,res,next){ if(req.user?.role!=='admin') return res.status(403).json({error:'Forbidden'}); next(); }

app.get('/api/health', (_,res)=>res.json({ok:true}));
app.get('/api/public/bootstrap', (req,res)=>{
  const d = loadDb();
  d.analytics.visits = (d.analytics.visits||0) + 1;
  const ev = { id: uuid(), type:'visit', path:req.query.path || '/', ts:new Date().toISOString(), ua:String(req.headers['user-agent']||'').slice(0,120) };
  d.analytics.events = [ev, ...(d.analytics.events||[])].slice(0,500);
  saveDb(d);
  res.json({ settings:d.settings, categories:d.categories, products:d.products.filter(p=>p.status!=='hidden'), trainingDepartments:d.trainingDepartments, courses:d.courses.filter(c=>c.status==='published') });
});

app.post('/api/auth/login', (req,res)=>{
  const d=loadDb(); const {email,password}=req.body||{};
  const user=d.users.find(u=>u.email.toLowerCase()===String(email||'').toLowerCase());
  if(!user || !bcrypt.compareSync(String(password||''), user.passwordHash)) return res.status(401).json({error:'Invalid credentials'});
  const token = jwt.sign({id:user.id,email:user.email,role:user.role,name:user.name}, JWT_SECRET, {expiresIn:'7d'});
  res.json({token, user:{id:user.id,email:user.email,name:user.name,role:user.role,mustChangePassword:user.mustChangePassword}});
});
app.post('/api/auth/change-password', auth, (req,res)=>{
  const d=loadDb(); const user=d.users.find(u=>u.id===req.user.id);
  if(!user) return res.status(404).json({error:'Not found'});
  const {currentPassword,newPassword}=req.body||{};
  if(!bcrypt.compareSync(String(currentPassword||''), user.passwordHash)) return res.status(400).json({error:'Current password incorrect'});
  if(String(newPassword||'').length < 8) return res.status(400).json({error:'Password too short'});
  user.passwordHash=bcrypt.hashSync(String(newPassword),10); user.mustChangePassword=false; saveDb(d); res.json({ok:true});
});

app.get('/api/admin/overview', auth, adminOnly, (req,res)=>{
  const d=loadDb();
  res.json({
    counts:{ products:d.products.length, categories:d.categories.length, courses:d.courses.length, departments:d.trainingDepartments.length, orders:d.orders.length, registrations:d.registrations.length, visits:d.analytics.visits||0, users:d.users.length },
    recentOrders:d.orders.slice(0,8), recentRegistrations:d.registrations.slice(0,8), recentEvents:(d.analytics.events||[]).slice(0,15), users:d.users.map(u=>({id:u.id,email:u.email,name:u.name,role:u.role,createdAt:u.createdAt}))
  });
});

function crud(pathName, key) {
  app.get('/api/admin/' + pathName, auth, adminOnly, (req,res)=>{ const d=loadDb(); res.json(d[key]); });
  app.post('/api/admin/' + pathName, auth, adminOnly, (req,res)=>{ const d=loadDb(); const item={id:uuid(), ...req.body}; d[key].unshift(item); saveDb(d); res.json(item); });
  app.put('/api/admin/' + pathName + '/:id', auth, adminOnly, (req,res)=>{ const d=loadDb(); const i=d[key].findIndex(x=>x.id===req.params.id); if(i<0) return res.status(404).json({error:'Not found'}); d[key][i]={...d[key][i], ...req.body, id:d[key][i].id}; saveDb(d); res.json(d[key][i]); });
  app.delete('/api/admin/' + pathName + '/:id', auth, adminOnly, (req,res)=>{ const d=loadDb(); const before=d[key].length; d[key]=d[key].filter(x=>x.id!==req.params.id); saveDb(d); res.json({ok:true, removed: before-d[key].length}); });
}
crud('products','products');
crud('categories','categories');
crud('courses','courses');
crud('departments','trainingDepartments');
crud('orders','orders');
crud('registrations','registrations');

app.get('/api/admin/settings', auth, adminOnly, (req,res)=>{ res.json(loadDb().settings); });
app.put('/api/admin/settings', auth, adminOnly, (req,res)=>{ const d=loadDb(); d.settings={...d.settings, ...req.body}; saveDb(d); res.json(d.settings); });

app.post('/api/public/orders', (req,res)=>{
  const d=loadDb(); const order={ id:uuid(), status:'new', createdAt:new Date().toISOString(), ...req.body };
  order.items = Array.isArray(order.items)?order.items.slice(0,50):[];
  d.orders.unshift(order); d.analytics.events=[{id:uuid(),type:'order',ts:order.createdAt,meta:{totalUSD:order.totalUSD,items:order.items.length}}, ...(d.analytics.events||[])].slice(0,500);
  saveDb(d); res.json({ok:true, orderId:order.id});
});
app.post('/api/public/registrations', (req,res)=>{
  const d=loadDb(); const reg={ id:uuid(), status:'new', createdAt:new Date().toISOString(), ...req.body };
  d.registrations.unshift(reg); d.analytics.events=[{id:uuid(),type:'registration',ts:reg.createdAt,meta:{courseId:reg.courseId}}, ...(d.analytics.events||[])].slice(0,500);
  saveDb(d); res.json({ok:true, registrationId:reg.id});
});
app.post('/api/public/track', (req,res)=>{ const d=loadDb(); const ev={id:uuid(), type:req.body?.type||'event', path:req.body?.path||'/', ts:new Date().toISOString(), meta:req.body?.meta||{}}; d.analytics.events=[ev,...(d.analytics.events||[])].slice(0,500); saveDb(d); res.json({ok:true}); });

app.get('/api/public/sitemap.xml', (req,res)=>{
  const d=loadDb(); const base = process.env.PUBLIC_BASE_URL || 'http://184.94.215.132';
  const urls=['/','/products','/training','/contact','/about'];
  d.products.forEach(p=>urls.push('/product/' + p.id));
  d.courses.forEach(c=>urls.push('/training/course/' + c.id));
  const xml = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.map(u=>'<url><loc>' + base + u + '</loc></url>').join('') + '</urlset>';
  res.type('application/xml').send(xml);
});
app.get('/robots.txt', (req,res)=>{ const base=process.env.PUBLIC_BASE_URL||'http://184.94.215.132'; res.type('text/plain').send('User-agent: *\nAllow: /\nSitemap: ' + base + '/api/public/sitemap.xml\n'); });

const dist = path.join(ROOT, 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*path', (req,res)=> res.sendFile(path.join(dist,'index.html')));
}

app.listen(PORT, ()=> console.log('Canbas server running on http://localhost:' + PORT));
