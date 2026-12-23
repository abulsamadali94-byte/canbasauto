import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppProvider, useApp } from './context';
import Layout from './components/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Training from './pages/Training';
import About from './pages/About';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Admin from './pages/Admin';

function Routed() {
  const { loading, error } = useApp();
  if (loading) return <div className="container" style={{padding:'80px 0'}}>Loading...</div>;
  if (error) return <div className="container" style={{padding:'80px 0'}}><div className="error">{error}</div></div>;
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/training" element={<Training />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return <AppProvider><Routed /></AppProvider>;
}
