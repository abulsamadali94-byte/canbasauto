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
    siteName: { en: 'Canbas Auto', ar: 'ÙƒØ§Ù†Ø¨Ø§Ø³ Ø£ÙˆØªÙˆ', tr: 'Canbas Auto' },
    tagline: { en: 'Advanced Automotive Technology, Tools & Professional Training', ar: 'ØªÙƒÙ†ÙˆÙ„ÙˆØ¬ÙŠØ§ Ø³ÙŠØ§Ø±Ø§Øª Ù…ØªÙ‚Ø¯Ù…Ø© ÙˆØ£Ø¯ÙˆØ§Øª ÙˆØªØ¯Ø±ÙŠØ¨ Ù…Ù‡Ù†ÙŠ', tr: 'GeliÅŸmiÅŸ Otomotiv Teknolojisi, AraÃ§lar ve Profesyonel EÄŸitim' },
    whatsapp: WHATSAPP,
    contactEmail: ADMIN_EMAIL,
    address: { en: 'Turkey (address to be confirmed)', ar: 'ØªØ±ÙƒÙŠØ§ (Ø§Ù„Ø¹Ù†ÙˆØ§Ù† Ø³ÙŠØªÙ… ØªØ£ÙƒÙŠØ¯Ù‡)', tr: 'TÃ¼rkiye (adres doÄŸrulanacak)' },
    currencyBase: 'USD',
    currencies: { USD: 1, TRY: 32.5, EUR: 0.92 },
    defaultLanguage: 'en',
    heroTitle: { en: 'Advanced Automotive Technology, Tools & Professional Training', ar: 'ØªÙƒÙ†ÙˆÙ„ÙˆØ¬ÙŠØ§ Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª Ø§Ù„Ù…ØªÙ‚Ø¯Ù…Ø© ÙˆØ§Ù„Ø£Ø¯ÙˆØ§Øª ÙˆØ§Ù„ØªØ¯Ø±ÙŠØ¨ Ø§Ù„Ù…Ù‡Ù†ÙŠ', tr: 'GeliÅŸmiÅŸ Otomotiv Teknolojisi, AraÃ§lar ve Profesyonel EÄŸitim' },
    heroSubtitle: { en: 'Discover professional automotive solutions, advanced diagnostic equipment, key programming tools, and specialized technical training.', ar: 'Ø§ÙƒØªØ´Ù Ø­Ù„ÙˆÙ„ Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª Ø§Ù„Ø§Ø­ØªØ±Ø§ÙÙŠØ© ÙˆÙ…Ø¹Ø¯Ø§Øª Ø§Ù„ØªØ´Ø®ÙŠØµ Ø§Ù„Ù…ØªÙ‚Ø¯Ù…Ø© ÙˆØ£Ø¯ÙˆØ§Øª Ø¨Ø±Ù…Ø¬Ø© Ø§Ù„Ù…ÙØ§ØªÙŠØ­ ÙˆØ§Ù„ØªØ¯Ø±ÙŠØ¨ Ø§Ù„ÙÙ†ÙŠ Ø§Ù„Ù…ØªØ®ØµØµ.', tr: 'Profesyonel otomotiv Ã§Ã¶zÃ¼mlerini, geliÅŸmiÅŸ teÅŸhis ekipmanlarÄ±nÄ±, anahtar programlama araÃ§larÄ±nÄ± ve uzman teknik eÄŸitimi keÅŸfedin.' },
    adBanner: {
      enabled: true,
      title: { en: 'Upgrade Your Automotive Skills', ar: 'Ø·ÙˆÙ‘Ø± Ù…Ù‡Ø§Ø±Ø§ØªÙƒ ÙÙŠ Ù…Ø¬Ø§Ù„ Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª', tr: 'Otomotiv Becerilerinizi GeliÅŸtirin' },
      text: { en: 'Join our professional automotive training programs and develop practical skills in modern vehicle technology.', ar: 'Ø§Ù†Ø¶Ù… Ø¥Ù„Ù‰ Ø¨Ø±Ø§Ù…Ø¬ Ø§Ù„ØªØ¯Ø±ÙŠØ¨ Ø§Ù„Ù…Ù‡Ù†ÙŠØ© ÙÙŠ Ù…Ø¬Ø§Ù„ Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª ÙˆØ·ÙˆØ± Ù…Ù‡Ø§Ø±Ø§Øª Ø¹Ù…Ù„ÙŠØ© ÙÙŠ ØªÙƒÙ†ÙˆÙ„ÙˆØ¬ÙŠØ§ Ø§Ù„Ù…Ø±ÙƒØ¨Ø§Øª Ø§Ù„Ø­Ø¯ÙŠØ«Ø©.', tr: 'Profesyonel otomotiv eÄŸitim programlarÄ±mÄ±za katÄ±lÄ±n ve modern araÃ§ teknolojisinde pratik beceriler geliÅŸtirin.' },
      cta: { en: 'Discover Our Training Programs', ar: 'Ø§ÙƒØªØ´Ù Ø¨Ø±Ø§Ù…Ø¬Ù†Ø§ Ø§Ù„ØªØ¯Ø±ÙŠØ¨ÙŠØ©', tr: 'EÄŸitim ProgramlarÄ±mÄ±zÄ± KeÅŸfedin' },
      link: '/training',
      image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1600&auto=format&fit=crop'
    },
    shipping: { en: 'We deliver everywhere. Shipping cost and timing are confirmed via WhatsApp before dispatch.', ar: 'Ù†Ù‚ÙˆÙ… Ø¨Ø§Ù„ØªÙˆØµÙŠÙ„ Ø¥Ù„Ù‰ ÙƒÙ„ Ù…ÙƒØ§Ù†. ÙŠØªÙ… ØªØ£ÙƒÙŠØ¯ ØªÙƒÙ„ÙØ© Ø§Ù„Ø´Ø­Ù† ÙˆØ§Ù„ÙˆÙ‚Øª Ø¹Ø¨Ø± ÙˆØ§ØªØ³Ø§Ø¨ Ù‚Ø¨Ù„ Ø§Ù„Ø¥Ø±Ø³Ø§Ù„.', tr: 'Her yere teslimat yapÄ±yoruz. Kargo Ã¼creti ve sÃ¼resi gÃ¶nderim Ã¶ncesi WhatsApp Ã¼zerinden onaylanÄ±r.' },
    about: { en: 'Canbas Auto provides professional automotive products, diagnostic solutions, and specialized technical training for the automotive industry.', ar: 'ØªÙˆÙØ± ÙƒØ§Ù†Ø¨Ø§Ø³ Ø£ÙˆØªÙˆ Ù…Ù†ØªØ¬Ø§Øª Ø³ÙŠØ§Ø±Ø§Øª Ø§Ø­ØªØ±Ø§ÙÙŠØ© ÙˆØ­Ù„ÙˆÙ„ ØªØ´Ø®ÙŠØµ ÙˆØªØ¯Ø±ÙŠØ¨Ù‹Ø§ ÙÙ†ÙŠÙ‹Ø§ Ù…ØªØ®ØµØµÙ‹Ø§ Ù„Ù‚Ø·Ø§Ø¹ Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª.', tr: 'Canbas Auto, otomotiv sektÃ¶rÃ¼ iÃ§in profesyonel otomotiv Ã¼rÃ¼nleri, teÅŸhis Ã§Ã¶zÃ¼mleri ve uzman teknik eÄŸitim sunar.' }
  },
  users: [],
  categories: [
    { id: 'keys-remotes', name: { en: 'Keys & Remotes', ar: 'Ø§Ù„Ù…ÙØ§ØªÙŠØ­ ÙˆØ§Ù„Ø±ÙŠÙ…ÙˆØªØ§Øª', tr: 'Anahtarlar ve Kumandalar' }, image: 'https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=1200&auto=format&fit=crop' },
    { id: 'diagnostic-tools', name: { en: 'Diagnostic Tools', ar: 'Ø£Ø¯ÙˆØ§Øª Ø§Ù„ØªØ´Ø®ÙŠØµ', tr: 'TeÅŸhis AraÃ§larÄ±' }, image: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?q=80&w=1200&auto=format&fit=crop' },
    { id: 'key-programming', name: { en: 'Key Programming Devices', ar: 'Ø£Ø¬Ù‡Ø²Ø© Ø¨Ø±Ù…Ø¬Ø© Ø§Ù„Ù…ÙØ§ØªÙŠØ­', tr: 'Anahtar Programlama CihazlarÄ±' }, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop' },
    { id: 'ecu-tools', name: { en: 'ECU & Chip Tuning', ar: 'Ø¨Ø±Ù…Ø¬Ø© Ùˆ ØµÙŠØ§Ù†Ø© ÙˆØ­Ø¯Ø§Øª ECU', tr: 'ECU ve Chip Tuning' }, image: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?q=80&w=1200&auto=format&fit=crop' }
  ],
  products: [
    { id: 'p1', name: { en: '2008-2015 Honda Accord/Pilot 4-Button Remote Head Key (Aftermarket)', ar: 'Ù…ÙØªØ§Ø­ Ø±ÙŠÙ…ÙˆØª Ù‡ÙˆÙ†Ø¯Ø§ Ø£ÙƒÙˆØ±Ø¯/Ø¨Ø§ÙŠÙ„ÙˆØª 2008-2015 Ø¨Ø£Ø±Ø¨Ø¹Ø© Ø£Ø²Ø±Ø§Ø± (Ø¨Ø¯ÙŠÙ„)', tr: '2008-2015 Honda Accord/Pilot 4 DÃ¼ÄŸmeli Uzaktan Kumanda Kafa Anahtar (Aftermarket)' }, sku: 'RHK-HON-ACC2', brand: 'KeyFobs', category: 'keys-remotes', priceUSD: 11.5, stock: 25, status: 'active', image: 'https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=1200&auto=format&fit=crop', description: { en: 'Aftermarket remote head key. FCC ID: KR55WK49308. Frequency 314MHz. Chip Phillips 46. Battery CR1616.', ar: 'Ù…ÙØªØ§Ø­ Ø±ÙŠÙ…ÙˆØª Ø¨Ø¯ÙŠÙ„. FCC: KR55WK49308. ØªØ±Ø¯Ø¯ 314MHz. Ø´Ø±ÙŠØ­Ø© Phillips 46. Ø¨Ø·Ø§Ø±ÙŠØ© CR1616.', tr: 'Aftermarket uzaktan kumanda kafa anahtar. FCC ID: KR55WK49308. Frekans 314MHz. Ã‡ip Phillips 46. Pil CR1616.' }, specs: { 'FCC ID': 'KR55WK49308', 'Chip': 'Phillips 46', 'Frequency': '314 MHz', 'Battery': 'CR1616', 'Buttons': 'Lock, Unlock, Trunk, Panic' }, compatibility: [{ make: 'Honda', model: 'Accord', yearFrom: 2008, yearTo: 2015, status: 'Compatible', source: 'Sample', checkedAt: '2026-05-13' }, { make: 'Honda', model: 'Pilot', yearFrom: 2009, yearTo: 2015, status: 'Compatible', source: 'Sample', checkedAt: '2026-05-13' }] },
    { id: 'p2', name: { en: 'Autel MaxiIM KM100 Universal Key Generator Kit', ar: 'Ø¬Ù‡Ø§Ø² Autel MaxiIM KM100 Ù„ØªÙˆÙ„ÙŠØ¯ ÙˆØ¨Ø±Ù…Ø¬Ø© Ø§Ù„Ù…ÙØ§ØªÙŠØ­', tr: 'Autel MaxiIM KM100 Evrensel Anahtar Ãœretici Kiti' }, sku: 'AUTEL-KM100', brand: 'Autel', category: 'key-programming', priceUSD: 455, stock: 8, status: 'active', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop', description: { en: 'Professional universal key generation and programming device. Specifications to be confirmed by admin.', ar: 'Ø¬Ù‡Ø§Ø² Ø§Ø­ØªØ±Ø§ÙÙŠ Ù„ØªÙˆÙ„ÙŠØ¯ ÙˆØ¨Ø±Ù…Ø¬Ø© Ø§Ù„Ù…ÙØ§ØªÙŠØ­. Ø§Ù„Ù…ÙˆØ§ØµÙØ§Øª ÙŠØªÙ… ØªØ£ÙƒÙŠØ¯Ù‡Ø§ Ù…Ù† Ù‚Ø¨Ù„ Ø§Ù„Ø¥Ø¯Ø§Ø±Ø©.', tr: 'Profesyonel evrensel anahtar Ã¼retim ve programlama cihazÄ±. Teknik Ã¶zellikler yÃ¶netici tarafÄ±ndan doÄŸrulanacaktÄ±r.' }, specs: { 'Type': 'Key Programmer', 'Brand': 'Autel' }, compatibility: [] },
    { id: 'p3', name: { en: 'OBD2 Diagnostic Scanner - Professional', ar: 'Ø¬Ù‡Ø§Ø² ÙØ­Øµ ÙˆØªØ´Ø®ÙŠØµ Ø£Ø¹Ø·Ø§Ù„ OBD2 Ø§Ø­ØªØ±Ø§ÙÙŠ', tr: 'OBD2 ArÄ±za TeÅŸhis CihazÄ± - Profesyonel' }, sku: 'DIAG-OBD2-PRO', brand: 'Launch', category: 'diagnostic-tools', priceUSD: 299, stock: 12, status: 'active', image: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?q=80&w=1200&auto=format&fit=crop', description: { en: 'Professional diagnostic scanner for fault code reading, live data, and vehicle inspection.', ar: 'Ø¬Ù‡Ø§Ø² ØªØ´Ø®ÙŠØµ Ø§Ø­ØªØ±Ø§ÙÙŠ Ù„Ù‚Ø±Ø§Ø¡Ø© Ø£ÙƒÙˆØ§Ø¯ Ø§Ù„Ø£Ø¹Ø·Ø§Ù„ ÙˆØ§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø­ÙŠØ© ÙˆÙØ­Øµ Ø§Ù„Ù…Ø±ÙƒØ¨Ø©.', tr: 'ArÄ±za kodu okuma, canlÄ± veri ve araÃ§ incelemesi iÃ§in profesyonel teÅŸhis cihazÄ±.' }, specs: { 'Function': 'Diagnostics', 'Connection': 'OBD2' }, compatibility: [] }
  ],
  trainingDepartments: [
    { id: 'key-programming', name: { en: 'Key & Remote Programming', ar: 'Ù‚Ø³Ù… Ø¨Ø±Ù…Ø¬Ø© Ø§Ù„Ù…ÙØ§ØªÙŠØ­ ÙˆØ§Ù„Ø±ÙŠÙ…ÙˆØªØ§Øª', tr: 'Anahtar ve Kumanda Programlama' }, description: { en: 'Professional training in automotive key programming, remote programming, transponder technology, key identification, and related automotive key systems.', ar: 'ØªØ¯Ø±ÙŠØ¨ Ø§Ø­ØªØ±Ø§ÙÙŠ Ø¹Ù„Ù‰ Ø¨Ø±Ù…Ø¬Ø© Ù…ÙØ§ØªÙŠØ­ Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª ÙˆØ¨Ø±Ù…Ø¬Ø© Ø§Ù„Ø±ÙŠÙ…ÙˆØª ÙˆØªÙ‚Ù†ÙŠØ© Ø§Ù„ØªØ±Ø§Ù†Ø³Ø¨ÙˆÙ†Ø¯Ø± ÙˆØªØ­Ø¯ÙŠØ¯ Ø§Ù„Ù…ÙØ§ØªÙŠØ­ ÙˆØ£Ù†Ø¸Ù…Ø© Ù…ÙØ§ØªÙŠØ­ Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª.', tr: 'Otomotiv anahtar programlama, kumanda programlama, transponder teknolojisi, anahtar tanÄ±mlama ve ilgili anahtar sistemlerinde profesyonel eÄŸitim.' }, image: 'https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=1200&auto=format&fit=crop' },
    { id: 'diagnostics', name: { en: 'Automotive Programming, Inspection & Diagnostics', ar: 'Ù‚Ø³Ù… Ø¨Ø±Ù…Ø¬Ø© ÙˆÙØ­Øµ ÙˆØªØ´Ø®ÙŠØµ Ø£Ø¹Ø·Ø§Ù„ Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª', tr: 'AraÃ§ Programlama, Kontrol ve ArÄ±za TeÅŸhisi' }, description: { en: 'Professional training in automotive diagnostics, vehicle inspection, electronic systems, and automotive programming.', ar: 'ØªØ¯Ø±ÙŠØ¨ Ø§Ø­ØªØ±Ø§ÙÙŠ Ø¹Ù„Ù‰ ØªØ´Ø®ÙŠØµ Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª ÙˆÙØ­Øµ Ø§Ù„Ù…Ø±ÙƒØ¨Ø§Øª ÙˆØ§Ù„Ø£Ù†Ø¸Ù…Ø© Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠØ© ÙˆØ¨Ø±Ù…Ø¬Ø© Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª.', tr: 'Otomotiv teÅŸhisi, araÃ§ kontrolÃ¼, elektronik sistemler ve araÃ§ programlama konularÄ±nda profesyonel eÄŸitim.' }, image: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?q=80&w=1200&auto=format&fit=crop' },
    { id: 'ecu', name: { en: 'Automotive ECU Maintenance', ar: 'Ù‚Ø³Ù… ØµÙŠØ§Ù†Ø© Ø¹Ù‚ÙˆÙ„ Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª', tr: 'AraÃ§ Beyni (ECU) BakÄ±mÄ± ve OnarÄ±mÄ±' }, description: { en: 'Specialized training in automotive electronic control units and their maintenance.', ar: 'ØªØ¯Ø±ÙŠØ¨ Ù…ØªØ®ØµØµ Ø¹Ù„Ù‰ ÙˆØ­Ø¯Ø§Øª Ø§Ù„ØªØ­ÙƒÙ… Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠØ© ÙÙŠ Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª ÙˆØµÙŠØ§Ù†ØªÙ‡Ø§.', tr: 'Otomotiv elektronik kontrol Ã¼niteleri ve bakÄ±mlarÄ± konusunda uzman eÄŸitim.' }, image: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?q=80&w=1200&auto=format&fit=crop' },
    { id: 'ev', name: { en: 'Electric Vehicle Programming & Diagnostics', ar: 'Ù‚Ø³Ù… Ø¨Ø±Ù…Ø¬Ø© ÙˆÙØ­Øµ Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª Ø§Ù„ÙƒÙ‡Ø±Ø¨Ø§Ø¦ÙŠØ©', tr: 'Elektrikli AraÃ§ Programlama ve ArÄ±za TeÅŸhisi' }, description: { en: 'Professional training focused on electric vehicle technology, inspection, diagnostics, and electronic systems. High-voltage safety prerequisites apply.', ar: 'ØªØ¯Ø±ÙŠØ¨ Ø§Ø­ØªØ±Ø§ÙÙŠ ÙŠØ±ÙƒØ² Ø¹Ù„Ù‰ ØªÙ‚Ù†ÙŠØ© Ø§Ù„Ù…Ø±ÙƒØ¨Ø§Øª Ø§Ù„ÙƒÙ‡Ø±Ø¨Ø§Ø¦ÙŠØ© ÙˆØ§Ù„ÙØ­Øµ ÙˆØ§Ù„ØªØ´Ø®ÙŠØµ ÙˆØ§Ù„Ø£Ù†Ø¸Ù…Ø© Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠØ©. ØªØ·Ø¨Ù‚ Ù…ØªØ·Ù„Ø¨Ø§Øª Ø§Ù„Ø³Ù„Ø§Ù…Ø© Ù„Ù„Ø¬Ù‡Ø¯ Ø§Ù„Ø¹Ø§Ù„ÙŠ.', tr: 'Elektrikli araÃ§ teknolojisi, kontrol, teÅŸhis ve elektronik sistemlere odaklanan profesyonel eÄŸitim. YÃ¼ksek gerilim gÃ¼venlik Ã¶n koÅŸullarÄ± geÃ§erlidir.' }, image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1200&auto=format&fit=crop' }
  ],
  courses: [
    { id: 'c1', departmentId: 'key-programming', title: { en: 'Automotive Key & Remote Programming Fundamentals', ar: 'Ø£Ø³Ø§Ø³ÙŠØ§Øª Ø¨Ø±Ù…Ø¬Ø© Ù…ÙØ§ØªÙŠØ­ ÙˆØ±ÙŠÙ…ÙˆØª Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª', tr: 'Otomotiv Anahtar ve Kumanda Programlama Temelleri' }, level: 'Beginner', duration: '16 hours', priceUSD: 350, seats: 10, status: 'published', description: { en: 'Hands-on fundamentals for key/remote programming, transponders, and safe workflows.', ar: 'Ø£Ø³Ø§Ø³ÙŠØ§Øª Ø¹Ù…Ù„ÙŠØ© Ù„Ø¨Ø±Ù…Ø¬Ø© Ø§Ù„Ù…ÙØ§ØªÙŠØ­ ÙˆØ§Ù„Ø±ÙŠÙ…ÙˆØª ÙˆØ§Ù„ØªØ±Ø§Ù†Ø³Ø¨ÙˆÙ†Ø¯Ø± ÙˆØ¥Ø¬Ø±Ø§Ø¡Ø§Øª Ø§Ù„Ø¹Ù…Ù„ Ø§Ù„Ø¢Ù…Ù†Ø©.', tr: 'Anahtar/kumanda programlama, transponderlar ve gÃ¼venli iÅŸ akÄ±ÅŸlarÄ± iÃ§in uygulamalÄ± temel eÄŸitim.' } },
    { id: 'c2', departmentId: 'diagnostics', title: { en: 'OBD Diagnostics & Fault Code Analysis', ar: 'ØªØ´Ø®ÙŠØµ OBD ÙˆØªØ­Ù„ÙŠÙ„ Ø£ÙƒÙˆØ§Ø¯ Ø§Ù„Ø£Ø¹Ø·Ø§Ù„', tr: 'OBD TeÅŸhis ve ArÄ±za Kodu Analizi' }, level: 'Intermediate', duration: '20 hours', priceUSD: 420, seats: 10, status: 'published', description: { en: 'Diagnostic workflow, OBD scanners, live data, and fault-code troubleshooting.', ar: 'Ø³ÙŠØ± Ø¹Ù…Ù„ Ø§Ù„ØªØ´Ø®ÙŠØµ ÙˆØ£Ø¬Ù‡Ø²Ø© ÙØ­Øµ OBD ÙˆØ§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø­ÙŠØ© ÙˆØ§Ø³ØªÙƒØ´Ø§Ù Ø£ÙƒÙˆØ§Ø¯ Ø§Ù„Ø£Ø¹Ø·Ø§Ù„.', tr: 'TeÅŸhis iÅŸ akÄ±ÅŸÄ±, OBD tarayÄ±cÄ±lar, canlÄ± veri ve arÄ±za kodu giderme.' } }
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
    const temp = process.env.ADMIN_INITIAL_PASSWORD;
    if (!temp) { console.log('Set ADMIN_INITIAL_PASSWORD env for first admin bootstrap, then restart.'); return; }
    const passwordHash = bcrypt.hashSync(String(temp), 10);
    db.users.push({ id: uuid(), email: ADMIN_EMAIL, name: 'Owner Admin', role: 'admin', passwordHash, mustChangePassword: true, createdAt: new Date().toISOString() });
    saveDb(db);
    console.log('Admin bootstrap created for', ADMIN_EMAIL, '(change password after first login)');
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
  const events = d.analytics.events || [];
  const byType = events.reduce((a,e)=>{ a[e.type]=(a[e.type]||0)+1; return a; }, {});
  const last7 = {};
  for (let i=6;i>=0;i--){ const day=new Date(Date.now()-i*86400000).toISOString().slice(0,10); last7[day]=0; }
  events.forEach(e=>{ const day=String(e.ts||'').slice(0,10); if(day in last7) last7[day]++; });
  const topPages = {};
  events.filter(e=>e.type==='visit').forEach(e=>{ const p=e.path||'/'; topPages[p]=(topPages[p]||0)+1; });
  res.json({
    counts:{ products:d.products.length, categories:d.categories.length, courses:d.courses.length, departments:d.trainingDepartments.length, orders:d.orders.length, registrations:d.registrations.length, visits:d.analytics.visits||0, users:d.users.length },
    recentOrders:d.orders.slice(0,20), recentRegistrations:d.registrations.slice(0,20), recentEvents:events.slice(0,30),
    users:d.users.map(u=>({id:u.id,email:u.email,name:u.name,role:u.role,createdAt:u.createdAt})),
    analytics:{ byType, last7Days:last7, topPages }
  });
});

app.get('/api/admin/users', auth, adminOnly, (req,res)=>{ const d=loadDb(); res.json(d.users.map(u=>({id:u.id,email:u.email,name:u.name,role:u.role,createdAt:u.createdAt}))); });
app.post('/api/admin/users', auth, adminOnly, (req,res)=>{
  const d=loadDb(); const {name,email,password,role} = req.body||{};
  if(!email || !password) return res.status(400).json({error:'Email and password required'});
  if(String(password).length < 8) return res.status(400).json({error:'Password must be at least 8 characters'});
  if(d.users.find(u=>u.email.toLowerCase()===String(email).toLowerCase())) return res.status(400).json({error:'User exists'});
  const user={id:uuid(), name:name||'User', email:String(email).toLowerCase(), role: role==='admin'?'admin':'user', passwordHash:bcrypt.hashSync(String(password),10), mustChangePassword:true, createdAt:new Date().toISOString()};
  d.users.push(user); saveDb(d); res.json({id:user.id,email:user.email,name:user.name,role:user.role});
});
app.delete('/api/admin/users/:id', auth, adminOnly, (req,res)=>{
  const d=loadDb(); if(req.params.id===req.user.id) return res.status(400).json({error:'Cannot delete yourself'});
  d.users=d.users.filter(u=>u.id!==req.params.id); saveDb(d); res.json({ok:true});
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


