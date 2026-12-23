import React from 'react';
import { useApp } from '../context';

export default function About() {
  const { L, data } = useApp();
  return (
    <>
      <div className="page-hero"><div className="container"><div className="eyebrow">About Canbas Auto</div><h1>Automotive Technology & Training</h1></div></div>
      <section className="section"><div className="container grid-2">
        <div>
          <h2>Who we are</h2>
          <p style={{fontSize:18}}>{L(data.settings?.about)}</p>
          <p>We combine professional automotive products with hands-on technical training: key programming, diagnostics, ECU maintenance, and electric vehicle systems.</p>
          <p><strong>Delivery:</strong> {L(data.settings?.shipping)}</p>
        </div>
        <div className="card"><img className="cover" style={{height:420}} src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=1400&auto=format&fit=crop" alt="Automotive workshop" /></div>
      </div></section>
    </>
  );
}
