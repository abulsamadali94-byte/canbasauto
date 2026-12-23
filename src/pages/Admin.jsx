import React, { useEffect, useState } from 'react';
import { useApp } from '../context';

const emptyProduct = { name:{en:'',ar:'',tr:''}, sku:'', brand:'', category:'keys-remotes', priceUSD:0, stock:0, status:'active', image:'', description:{en:'',ar:'',tr:''}, specs:{}, compatibility:[] };
const emptyCourse = { departmentId:'key-programming', title:{en:'',ar:'',tr:''}, level:'Beginner', duration:'', priceUSD:0, seats:10, status:'published', description:{en:'',ar:'',tr:''} };
const emptyCategory = { id:'', name:{en:'',ar:'',tr:''}, image:'' };
const emptyDept = { id:'', name:{en:'',ar:'',tr:''}, description:{en:'',ar:'',tr:''}, image:'' };

export default function Admin() {
  const { user, login, logout, adminFetch, L } = useApp();
  const [email,setEmail]=useState('abulsamadali94@gmail.com');
  const [password,setPassword]=useState('');
  const [err,setErr]=useState('');
  const [tab,setTab]=useState('overview');
  const [overview,setOverview]=useState(null);
  const [products,setProducts]=useState([]);
  const [courses,setCourses]=useState([]);
  const [categories,setCategories]=useState([]);
  const [departments,setDepartments]=useState([]);
  const [settings,setSettings]=useState(null);
  const [users,setUsers]=useState([]);
  const [newP,setNewP]=useState(emptyProduct);
  const [newC,setNewC]=useState(emptyCourse);
  const [newCat,setNewCat]=useState(emptyCategory);
  const [newDept,setNewDept]=useState(emptyDept);
  const [newUser,setNewUser]=useState({name:'',email:'',password:'',role:'admin'});
  const [pw,setPw]=useState({currentPassword:'',newPassword:''});

  const loadAll = async () => {
    const [o,p,c,cat,dep,s,u] = await Promise.all([
      adminFetch('/api/admin/overview'), adminFetch('/api/admin/products'), adminFetch('/api/admin/courses'), adminFetch('/api/admin/categories'), adminFetch('/api/admin/departments'), adminFetch('/api/admin/settings'), adminFetch('/api/admin/users')
    ]);
    setOverview(o); setProducts(p); setCourses(c); setCategories(cat); setDepartments(dep); setSettings(s); setUsers(u);
  };
  useEffect(()=>{ if(user?.role==='admin') loadAll().catch(e=>setErr(e.message)); },[user]);

  const doLogin = async (e)=>{ e.preventDefault(); try{ setErr(''); await login(email,password);}catch(e){ setErr(e.message);} };
  const saveSettings = async ()=>{ await adminFetch('/api/admin/settings',{method:'PUT', body:JSON.stringify(settings)}); alert('Settings saved'); };
  const addProduct = async ()=>{ await adminFetch('/api/admin/products',{method:'POST', body:JSON.stringify(newP)}); setNewP(emptyProduct); loadAll(); };
  const delProduct = async (id)=>{ if(!confirm('Delete product?')) return; await adminFetch('/api/admin/products/'+id,{method:'DELETE'}); loadAll(); };
  const addCourse = async ()=>{ await adminFetch('/api/admin/courses',{method:'POST', body:JSON.stringify(newC)}); setNewC(emptyCourse); loadAll(); };
  const delCourse = async (id)=>{ if(!confirm('Delete course?')) return; await adminFetch('/api/admin/courses/'+id,{method:'DELETE'}); loadAll(); };
  const addCategory = async ()=>{ await adminFetch('/api/admin/categories',{method:'POST', body:JSON.stringify(newCat)}); setNewCat(emptyCategory); loadAll(); };
  const delCategory = async (id)=>{ if(!confirm('Delete category?')) return; await adminFetch('/api/admin/categories/'+id,{method:'DELETE'}); loadAll(); };
  const addDept = async ()=>{ await adminFetch('/api/admin/departments',{method:'POST', body:JSON.stringify(newDept)}); setNewDept(emptyDept); loadAll(); };
  const delDept = async (id)=>{ if(!confirm('Delete department?')) return; await adminFetch('/api/admin/departments/'+id,{method:'DELETE'}); loadAll(); };
  const addUser = async ()=>{ await adminFetch('/api/admin/users',{method:'POST', body:JSON.stringify(newUser)}); setNewUser({name:'',email:'',password:'',role:'admin'}); loadAll(); };
  const delUser = async (id)=>{ if(!confirm('Delete user?')) return; await adminFetch('/api/admin/users/'+id,{method:'DELETE'}); loadAll(); };
  const changePassword = async ()=>{ await adminFetch('/api/auth/change-password',{method:'POST', body:JSON.stringify(pw)}); setPw({currentPassword:'',newPassword:''}); alert('Password changed'); };

  if (!user || user.role!=='admin') {
    return <section className="section"><div className="container" style={{maxWidth:520}}><div className="card"><div className="card-body">
      <h1>Admin Login</h1>
      <p className="muted">Owner admin is created from <code>ADMIN_EMAIL</code> env. For first local bootstrap set <code>ADMIN_INITIAL_PASSWORD</code> env before first run, then change password here after login.</p>
      {err && <div className="error">{err}</div>}
      <form onSubmit={doLogin}>
        <div className="form-group"><label>Email</label><input className="input" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div className="form-group"><label>Password</label><input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <button className="btn btn-primary" type="submit">Sign in</button>
      </form>
    </div></div></div></section>;
  }

  return (
    <div className="admin-layout">
      <aside className="admin-side">
        <h3 style={{marginTop:0}}>Canbas Admin</h3>
        {['overview','products','categories','courses','departments','orders','registrations','users','settings'].map(x=> (
          <button key={x} className={tab===x?'active':''} onClick={()=>setTab(x)}>{x[0].toUpperCase()+x.slice(1)}</button>
        ))}
        <div style={{marginTop:20}}><button onClick={logout}>Logout</button></div>
      </aside>
      <main className="admin-main">
        {err && <div className="error">{err}</div>}
        {tab==='overview' && overview && (
          <>
            <h1>Dashboard</h1>
            <div className="kpis">
              {Object.entries(overview.counts).map(([k,v])=>(<div className="kpi" key={k}><div className="muted">{k}</div><div className="n">{v}</div></div>))}
            </div>
            <div className="grid-2">
              <div className="card"><div className="card-body"><h3>Visits (last 7 days)</h3><div className="table-wrap"><table><thead><tr><th>Day</th><th>Events</th></tr></thead><tbody>{Object.entries(overview.analytics?.last7Days||{}).map(([d,v])=><tr key={d}><td>{d}</td><td>{v}</td></tr>)}</tbody></table></div></div></div>
              <div className="card"><div className="card-body"><h3>Top Pages / Event Types</h3><div className="table-wrap"><table><thead><tr><th>Key</th><th>Count</th></tr></thead><tbody>{Object.entries({...(overview.analytics?.byType||{}), ...(overview.analytics?.topPages||{})}).slice(0,12).map(([k,v])=><tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody></table></div></div></div>
            </div>
            <div className="grid-2" style={{marginTop:16}}>
              <div className="card"><div className="card-body"><h3>Recent Orders</h3><div className="table-wrap"><table><thead><tr><th>ID</th><th>Name</th><th>Total USD</th><th>Status</th></tr></thead><tbody>{overview.recentOrders.map(o=><tr key={o.id}><td>{o.id.slice(0,8)}</td><td>{o.name}</td><td>{o.totalUSD}</td><td>{o.status}</td></tr>)}</tbody></table></div></div></div>
              <div className="card"><div className="card-body"><h3>Recent Analytics</h3><div className="table-wrap"><table><thead><tr><th>Type</th><th>Path</th><th>Time</th></tr></thead><tbody>{overview.recentEvents.map(ev=><tr key={ev.id}><td>{ev.type}</td><td>{ev.path||'-'}</td><td>{new Date(ev.ts).toLocaleString()}</td></tr>)}</tbody></table></div></div></div>
            </div>
          </>
        )}

        {tab==='products' && (
          <>
            <div className="toolbar"><h1>Products</h1></div>
            <div className="card" style={{marginBottom:20}}><div className="card-body">
              <h3>Add Product</h3>
              <div className="form-grid">
                <div className="form-group"><label>Name (EN)</label><input className="input" value={newP.name.en} onChange={e=>setNewP({...newP,name:{...newP.name,en:e.target.value}})} /></div>
                <div className="form-group"><label>SKU</label><input className="input" value={newP.sku} onChange={e=>setNewP({...newP,sku:e.target.value})} /></div>
                <div className="form-group"><label>Brand</label><input className="input" value={newP.brand} onChange={e=>setNewP({...newP,brand:e.target.value})} /></div>
                <div className="form-group"><label>Category ID</label><input className="input" value={newP.category} onChange={e=>setNewP({...newP,category:e.target.value})} /></div>
                <div className="form-group"><label>Price USD</label><input className="input" type="number" value={newP.priceUSD} onChange={e=>setNewP({...newP,priceUSD:Number(e.target.value)})} /></div>
                <div className="form-group"><label>Stock</label><input className="input" type="number" value={newP.stock} onChange={e=>setNewP({...newP,stock:Number(e.target.value)})} /></div>
              </div>
              <div className="form-group"><label>Image URL</label><input className="input" value={newP.image} onChange={e=>setNewP({...newP,image:e.target.value})} /></div>
              <div className="form-group"><label>Description (EN)</label><textarea className="input" value={newP.description.en} onChange={e=>setNewP({...newP,description:{...newP.description,en:e.target.value}})} /></div>
              <button className="btn btn-primary" onClick={addProduct}>Add Product</button>
            </div></div>
            <div className="table-wrap"><table><thead><tr><th>SKU</th><th>Name</th><th>Brand</th><th>USD</th><th>Stock</th><th></th></tr></thead><tbody>
              {products.map(p=><tr key={p.id}><td>{p.sku}</td><td>{L(p.name)}</td><td>{p.brand}</td><td>{p.priceUSD}</td><td>{p.stock}</td><td><button className="btn btn-outline" onClick={()=>delProduct(p.id)}>Delete</button></td></tr>)}
            </tbody></table></div>
          </>
        )}

        {tab==='courses' && (
          <>
            <div className="toolbar"><h1>Courses</h1></div>
            <div className="card" style={{marginBottom:20}}><div className="card-body">
              <h3>Add Course</h3>
              <div className="form-grid">
                <div className="form-group"><label>Title (EN)</label><input className="input" value={newC.title.en} onChange={e=>setNewC({...newC,title:{...newC.title,en:e.target.value}})} /></div>
                <div className="form-group"><label>Department ID</label><select className="input" value={newC.departmentId} onChange={e=>setNewC({...newC,departmentId:e.target.value})}>{departments.map(d=><option key={d.id} value={d.id}>{L(d.name)}</option>)}</select></div>
                <div className="form-group"><label>Level</label><input className="input" value={newC.level} onChange={e=>setNewC({...newC,level:e.target.value})} /></div>
                <div className="form-group"><label>Duration</label><input className="input" value={newC.duration} onChange={e=>setNewC({...newC,duration:e.target.value})} /></div>
                <div className="form-group"><label>Price USD</label><input className="input" type="number" value={newC.priceUSD} onChange={e=>setNewC({...newC,priceUSD:Number(e.target.value)})} /></div>
                <div className="form-group"><label>Seats</label><input className="input" type="number" value={newC.seats} onChange={e=>setNewC({...newC,seats:Number(e.target.value)})} /></div>
              </div>
              <div className="form-group"><label>Description (EN)</label><textarea className="input" value={newC.description.en} onChange={e=>setNewC({...newC,description:{...newC.description,en:e.target.value}})} /></div>
              <button className="btn btn-primary" onClick={addCourse}>Add Course</button>
            </div></div>
            <div className="table-wrap"><table><thead><tr><th>Title</th><th>Department</th><th>Level</th><th>USD</th><th></th></tr></thead><tbody>
              {courses.map(c=><tr key={c.id}><td>{L(c.title)}</td><td>{c.departmentId}</td><td>{c.level}</td><td>{c.priceUSD}</td><td><button className="btn btn-outline" onClick={()=>delCourse(c.id)}>Delete</button></td></tr>)}
            </tbody></table></div>
          </>
        )}

        {tab==='settings' && settings && (
          <>
            <h1>Settings</h1>
            <div className="card"><div className="card-body">
              <div className="form-grid">
                <div className="form-group"><label>WhatsApp number</label><input className="input" value={settings.whatsapp||''} onChange={e=>setSettings({...settings,whatsapp:e.target.value})} /></div>
                <div className="form-group"><label>Contact email</label><input className="input" value={settings.contactEmail||''} onChange={e=>setSettings({...settings,contactEmail:e.target.value})} /></div>
                <div className="form-group"><label>Hero title (EN)</label><input className="input" value={settings.heroTitle?.en||''} onChange={e=>setSettings({...settings,heroTitle:{...settings.heroTitle,en:e.target.value}})} /></div>
                <div className="form-group"><label>Hero title (AR)</label><input className="input" value={settings.heroTitle?.ar||''} onChange={e=>setSettings({...settings,heroTitle:{...settings.heroTitle,ar:e.target.value}})} /></div>
              </div>
              <div className="form-group"><label>Hero subtitle (EN)</label><textarea className="input" value={settings.heroSubtitle?.en||''} onChange={e=>setSettings({...settings,heroSubtitle:{...settings.heroSubtitle,en:e.target.value}})} /></div>
              <div className="form-group"><label>About (EN)</label><textarea className="input" value={settings.about?.en||''} onChange={e=>setSettings({...settings,about:{...settings.about,en:e.target.value}})} /></div>
              <div className="form-grid">
                <div className="form-group"><label>USD->TRY rate</label><input className="input" type="number" value={settings.currencies?.TRY||0} onChange={e=>setSettings({...settings,currencies:{...settings.currencies,TRY:Number(e.target.value)}})} /></div>
                <div className="form-group"><label>USD->EUR rate</label><input className="input" type="number" value={settings.currencies?.EUR||0} onChange={e=>setSettings({...settings,currencies:{...settings.currencies,EUR:Number(e.target.value)}})} /></div>
              </div>
              <div className="form-group"><label>Ad banner title (EN)</label><input className="input" value={settings.adBanner?.title?.en||''} onChange={e=>setSettings({...settings,adBanner:{...settings.adBanner,title:{...settings.adBanner?.title,en:e.target.value}}})} /></div>
              <div className="form-group"><label>Ad banner link</label><input className="input" value={settings.adBanner?.link||''} onChange={e=>setSettings({...settings,adBanner:{...settings.adBanner,link:e.target.value}})} /></div>
              <button className="btn btn-primary" onClick={saveSettings}>Save Settings</button>
            </div></div>
          </>
        )}

        {tab==='categories' && (
          <><div className="toolbar"><h1>Categories</h1></div>
          <div className="card" style={{marginBottom:20}}><div className="card-body"><h3>Add Category</h3>
            <div className="form-grid">
              <div className="form-group"><label>ID (slug)</label><input className="input" value={newCat.id} onChange={e=>setNewCat({...newCat,id:e.target.value})} /></div>
              <div className="form-group"><label>Image URL</label><input className="input" value={newCat.image} onChange={e=>setNewCat({...newCat,image:e.target.value})} /></div>
              <div className="form-group"><label>Name EN</label><input className="input" value={newCat.name.en} onChange={e=>setNewCat({...newCat,name:{...newCat.name,en:e.target.value}})} /></div>
              <div className="form-group"><label>Name AR</label><input className="input" value={newCat.name.ar} onChange={e=>setNewCat({...newCat,name:{...newCat.name,ar:e.target.value}})} /></div>
            </div><button className="btn btn-primary" onClick={addCategory}>Add Category</button></div></div>
          <div className="table-wrap"><table><thead><tr><th>ID</th><th>Name</th><th></th></tr></thead><tbody>{categories.map(c=><tr key={c.id}><td>{c.id}</td><td>{L(c.name)}</td><td><button className="btn btn-outline" onClick={()=>delCategory(c.id)}>Delete</button></td></tr>)}</tbody></table></div></>
        )}

        {tab==='departments' && (
          <><div className="toolbar"><h1>Training Departments</h1></div>
          <div className="card" style={{marginBottom:20}}><div className="card-body"><h3>Add Department</h3>
            <div className="form-grid">
              <div className="form-group"><label>ID (slug)</label><input className="input" value={newDept.id} onChange={e=>setNewDept({...newDept,id:e.target.value})} /></div>
              <div className="form-group"><label>Image URL</label><input className="input" value={newDept.image} onChange={e=>setNewDept({...newDept,image:e.target.value})} /></div>
              <div className="form-group"><label>Name EN</label><input className="input" value={newDept.name.en} onChange={e=>setNewDept({...newDept,name:{...newDept.name,en:e.target.value}})} /></div>
            </div>
            <div className="form-group"><label>Description EN</label><textarea className="input" value={newDept.description.en} onChange={e=>setNewDept({...newDept,description:{...newDept.description,en:e.target.value}})} /></div>
            <button className="btn btn-primary" onClick={addDept}>Add Department</button></div></div>
          <div className="table-wrap"><table><thead><tr><th>ID</th><th>Name</th><th></th></tr></thead><tbody>{departments.map(d=><tr key={d.id}><td>{d.id}</td><td>{L(d.name)}</td><td><button className="btn btn-outline" onClick={()=>delDept(d.id)}>Delete</button></td></tr>)}</tbody></table></div></>
        )}

        {tab==='users' && (
          <><div className="toolbar"><h1>Users / Admins</h1></div>
          <div className="card" style={{marginBottom:20}}><div className="card-body"><h3>Add User</h3>
            <div className="form-grid">
              <div className="form-group"><label>Name</label><input className="input" value={newUser.name} onChange={e=>setNewUser({...newUser,name:e.target.value})} /></div>
              <div className="form-group"><label>Email</label><input className="input" value={newUser.email} onChange={e=>setNewUser({...newUser,email:e.target.value})} /></div>
              <div className="form-group"><label>Password</label><input className="input" type="password" value={newUser.password} onChange={e=>setNewUser({...newUser,password:e.target.value})} /></div>
              <div className="form-group"><label>Role</label><select className="input" value={newUser.role} onChange={e=>setNewUser({...newUser,role:e.target.value})}><option value="admin">admin</option><option value="user">user</option></select></div>
            </div><button className="btn btn-primary" onClick={addUser}>Add User</button></div></div>
          <div className="card" style={{marginBottom:20}}><div className="card-body"><h3>Change My Password</h3>
            <div className="form-grid">
              <div className="form-group"><label>Current password</label><input className="input" type="password" value={pw.currentPassword} onChange={e=>setPw({...pw,currentPassword:e.target.value})} /></div>
              <div className="form-group"><label>New password</label><input className="input" type="password" value={pw.newPassword} onChange={e=>setPw({...pw,newPassword:e.target.value})} /></div>
            </div><button className="btn btn-primary" onClick={changePassword}>Change Password</button></div></div>
          <div className="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th></th></tr></thead><tbody>{users.map(u=><tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td><td><button className="btn btn-outline" onClick={()=>delUser(u.id)}>Delete</button></td></tr>)}</tbody></table></div></>
        )}
        {tab==='orders' && overview && (
          <><h1>Orders (WhatsApp)</h1><div className="table-wrap"><table><thead><tr><th>Date</th><th>Name</th><th>Phone</th><th>Total USD</th><th>Items</th></tr></thead><tbody>{overview.recentOrders.map(o=><tr key={o.id}><td>{new Date(o.createdAt).toLocaleString()}</td><td>{o.name}</td><td>{o.phone}</td><td>{o.totalUSD}</td><td>{(o.items||[]).length}</td></tr>)}</tbody></table></div></>
        )}
        {tab==='registrations' && overview && (
          <><h1>Training Registrations</h1><div className="table-wrap"><table><thead><tr><th>Date</th><th>Name</th><th>Phone</th><th>Course</th><th>Status</th></tr></thead><tbody>{overview.recentRegistrations.map(r=><tr key={r.id}><td>{new Date(r.createdAt).toLocaleString()}</td><td>{r.name}</td><td>{r.phone}</td><td>{r.courseId}</td><td>{r.status}</td></tr>)}</tbody></table></div></>
        )}
      </main>
    </div>
  );
}

