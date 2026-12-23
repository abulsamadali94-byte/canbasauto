export const LANGS = [
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'tr', label: 'Türkçe', dir: 'ltr' },
];

export const t = {
  nav: { products:{en:'Products',ar:'المنتجات',tr:'Ürünler'}, training:{en:'Training',ar:'التدريب',tr:'Eğitim'}, about:{en:'About',ar:'من نحن',tr:'Hakkımızda'}, contact:{en:'Contact',ar:'اتصل بنا',tr:'İletişim'}, admin:{en:'Admin',ar:'لوحة الإدارة',tr:'Yönetim'}, cart:{en:'Cart',ar:'السلة',tr:'Sepet'}, exploreProducts:{en:'Explore Products',ar:'استكشف المنتجات',tr:'Ürünleri Keşfet'}, exploreTraining:{en:'Explore Training',ar:'استكشف التدريب',tr:'Eğitimi Keşfet'} },
  home: { categories:{en:'Product Categories',ar:'فئات المنتجات',tr:'Ürün Kategorileri'}, featured:{en:'Featured Products',ar:'منتجات مميزة',tr:'Öne Çıkan Ürünler'}, departments:{en:'Training Departments',ar:'أقسام التدريب',tr:'Eğitim Bölümleri'}, why:{en:'Why Choose Us?',ar:'لماذا تختارنا؟',tr:'Neden Bizi Seçmelisiniz?'}, finder:{en:'Find the Right Product for Your Vehicle',ar:'اعثر على المنتج المناسب لمركبتك',tr:'Aracınız İçin Doğru Ürünü Bulun'}, make:{en:'Car Make',ar:'الشركة المصنعة',tr:'Marka'}, model:{en:'Car Model',ar:'الموديل',tr:'Model'}, year:{en:'Year',ar:'السنة',tr:'Yıl'}, search:{en:'Search',ar:'بحث',tr:'Ara'}, all:{en:'All',ar:'الكل',tr:'Tümü'} },
  product: { addToCart:{en:'Add to Cart',ar:'أضف إلى السلة',tr:'Sepete Ekle'}, whatsapp:{en:'Order on WhatsApp',ar:'اطلب عبر واتساب',tr:'WhatsApp ile Sipariş Ver'}, specs:{en:'Technical Specifications',ar:'المواصفات الفنية',tr:'Teknik Özellikler'}, compatibility:{en:'Vehicle Compatibility',ar:'توافق المركبات',tr:'Araç Uyumluluğu'}, price:{en:'Price',ar:'السعر',tr:'Fiyat'}, stock:{en:'Stock',ar:'المخزون',tr:'Stok'}, brand:{en:'Brand',ar:'العلامة التجارية',tr:'Marka'}, sku:{en:'SKU',ar:'رمز المنتج',tr:'SKU'}, details:{en:'View Details',ar:'عرض التفاصيل',tr:'Detayları Gör'} },
  cart: { title:{en:'Your Cart',ar:'سلة التسوق',tr:'Sepetiniz'}, empty:{en:'Your cart is empty.',ar:'سلتك فارغة.',tr:'Sepetiniz boş.'}, total:{en:'Total',ar:'الإجمالي',tr:'Toplam'}, checkout:{en:'Checkout via WhatsApp',ar:'إتمام الطلب عبر واتساب',tr:'WhatsApp ile Sipariş'}, name:{en:'Full name',ar:'الاسم الكامل',tr:'Ad Soyad'}, phone:{en:'Phone',ar:'الهاتف',tr:'Telefon'}, address:{en:'Address / Country',ar:'العنوان / الدولة',tr:'Adres / Ülke'}, note:{en:'Order note',ar:'ملاحظة الطلب',tr:'Sipariş notu'}, place:{en:'Send Order on WhatsApp',ar:'إرسال الطلب عبر واتساب',tr:'Siparişi WhatsApp ile Gönder'}, remove:{en:'Remove',ar:'إزالة',tr:'Kaldır'} },
  training: { register:{en:'Register',ar:'سجل الآن',tr:'Kayıt Ol'}, level:{en:'Level',ar:'المستوى',tr:'Seviye'}, duration:{en:'Duration',ar:'المدة',tr:'Süre'}, seats:{en:'Seats',ar:'المقاعد',tr:'Kontenjan'}, departments:{en:'Professional Training Departments',ar:'أقسام التدريب المهني',tr:'Profesyonel Eğitim Bölümleri'} },
  contact: { title:{en:'Contact Us',ar:'اتصل بنا',tr:'Bize Ulaşın'}, send:{en:'Send on WhatsApp',ar:'إرسال عبر واتساب',tr:'WhatsApp ile Gönder'}, message:{en:'Message',ar:'الرسالة',tr:'Mesaj'} },
  admin: { dashboard:{en:'Dashboard',ar:'لوحة التحكم',tr:'Panel'}, login:{en:'Admin Login',ar:'دخول الإدارة',tr:'Yönetici Girişi'}, email:{en:'Email',ar:'البريد الإلكتروني',tr:'E-posta'}, password:{en:'Password',ar:'كلمة المرور',tr:'Şifre'}, signIn:{en:'Sign in',ar:'تسجيل الدخول',tr:'Giriş Yap'}, logout:{en:'Logout',ar:'تسجيل الخروج',tr:'Çıkış'}, save:{en:'Save',ar:'حفظ',tr:'Kaydet'}, add:{en:'Add',ar:'إضافة',tr:'Ekle'}, delete:{en:'Delete',ar:'حذف',tr:'Sil'}, settings:{en:'Settings',ar:'الإعدادات',tr:'Ayarlar'}, analytics:{en:'Analytics',ar:'التحليلات',tr:'Analitik'}, visitors:{en:'Visitors',ar:'الزوار',tr:'Ziyaretçiler'} },
};

export function pick(obj, lang) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.en || obj.tr || obj.ar || '';
}
