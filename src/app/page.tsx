'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './page.module.css';

// Telegram Bot Configuration
const TELEGRAM_BOT_TOKEN = '8741738828:AAG5CzsW2bNxbr4xIq2cCWDVVv_aBT4jkGk';
const TELEGRAM_CHAT_ID = '-1003833403329';

const products = [
  {
    id: 1,
    name: 'Imagination',
    size: '100ml',
    price: '$345 - $350',
    image: '/images/imagination.png',
    description: 'Eng jur\'atli orzular kaliti. Imagination — noma\'lumlikni o\'rganuvchi sayohatchining ruhi. Parfumeriyaning "oq oltini" bo\'lgan Ambroksning katta dozasi va Xitoyning qora choyi bilan uyg\'unligi.',
  },
  {
    id: 2,
    name: 'Afternoon Swim',
    size: '100ml',
    price: '$345 - $350',
    image: '/images/afternoon.png',
    description: 'Tuyg\'ular okeaniga sho\'ng\'ish. Issiq yoz kunida terida to\'lqinlar energiyasini his qilish. Master-parfumer Jak Kavallie Beltrud o\'zi juda yaxshi ko\'radigan sitrus mevalariga hurmat bajo keltirmoqda.',
  },
  {
    id: 3,
    name: 'L\'Immensité',
    size: '100ml',
    price: '$345 - $350',
    image: '/images/limmensite.png',
    description: 'Zanjabil pichirlashi va greypfrut nafasi. L\'Immensité — cheksiz ufqni qamrab oluvchi tetiklantiruvchi va o\'tkir hid. Zanjabil, greypfrut va labdanumning ajoyib kombinatsiyasi.',
  },
  {
    id: 4,
    name: 'Sun Song',
    size: '100ml',
    price: '$345 - $350',
    image: '/images/sun_song.png',
    description: 'Yozgi eyforiya. Go\'zal kundagi quyosh nuri. Sun Song — apelsin guli va limon yordamida quyoshning teringizdagi issiqligini eslatuvchi yorqin va gulli atir.',
  },
  {
    id: 5,
    name: 'eLVes',
    size: '100ml',
    price: '$345 - $350',
    image: '/images/elves.png',
    description: 'Nafosat va nafislik bayrami. eLVes — brendning abadiy merosini ta\'kidlovchi, gulli notalarni zamonaviy murakkablik bilan birlashtirgan nozik, ammo kuchli hid.',
  },
  {
    id: 6,
    name: 'Symphony',
    size: '100ml',
    price: '$595 - $600',
    image: 'https://la.louisvuitton.com/images/is/image/lv/1/PP_VP_L/louis-vuitton-perfume-symphony--LP0249_PM2_Front%20view.png?wid=1000&hei=1000',
    description: 'G\'ayritabiiy hidlar landshafti. Les Extraits to\'plamining bir qismi bo\'lgan Symphony — atir chegaralarini o\'rganuvchi yuqori konsentratsiyali hid. Zanjabil, greypfrut va bergamotning yorqin uyg\'unligi.',
  },
];

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      message: formData.get('message'),
    };

    const text = `📬 *Atirlar do'konidan yangi xabar*\n\n👤 *Ism:* ${data.name}\n📞 *Telefon:* ${data.phone}\n💬 *Xabar:* ${data.message}`;

    try {
      const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: text,
          parse_mode: 'Markdown',
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  return (
    <main className={styles.main}>
      {/* Discover Modal */}
      {selectedProduct && (
        <div className={styles.modalOverlay} onClick={() => setSelectedProduct(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeModal} onClick={() => setSelectedProduct(null)}>×</button>
            <div className={styles.modalBody}>
              <div className={styles.modalImageWrapper}>
                <Image src={selectedProduct.image} alt={selectedProduct.name} fill style={{ objectFit: 'contain' }} />
              </div>
              <div className={styles.modalInfo}>
                <h2>{selectedProduct.name}</h2>
                <p className={styles.modalPrice}>{selectedProduct.price}</p>
                <div className={styles.modalDescription}>
                  <p>{selectedProduct.description}</p>
                </div>
                <button className={styles.modalBuyButton} onClick={() => setSelectedProduct(null)}>Yopish</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <div className={styles.navLinks}>
            <a href="#">Atirlar</a>
            <a href="#">Maison</a>
          </div>
          <div className={styles.logo}>
            LOUIS VUITTON
          </div>
          <div className={styles.navLinks}>
            <a href="#">Qidiruv</a>
            <a href="#contact">Bog'lanish</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroImageWrapper}>
          <Image 
            src="/images/hero.png" 
            alt="Luxury Perfume" 
            fill 
            sizes="100vw"
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>
        <div className={styles.heroContent}>
          <h1 className="animate-fade-in">Atirlar To'plami</h1>
          <p className="animate-fade-in">Eng sara essensiyalardan yaratilgan tuyg'ular bo'ylab sayohat.</p>
          <button className={styles.heroButton} onClick={() => {
            const el = document.getElementById('collection');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}>To'plamni Ko'rish</button>
        </div>
      </section>

      {/* Product Grid */}
      <section id="collection" className={styles.productsSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Eksklyuziv To'plam</h2>
          <div className={styles.productGrid}>
            {products.map((product) => (
              <div key={product.id} className={styles.productCard}>
                <div className={styles.productImageWrapper}>
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={styles.productImage}
                  />
                </div>
                <div className={styles.productInfo}>
                  <h3>{product.name}</h3>
                  <p className={styles.productSize}>Hajmi: {product.size}</p>
                  <p className={styles.productPrice}>{product.price}</p>
                  <button className={styles.buyButton} onClick={() => setSelectedProduct(product)}>Batafsil</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact/Message Section */}
      <section id="contact" className={styles.contactSection}>
        <div className={styles.contactContainer}>
          <h2>Shaxsiy Maslahat Oling</h2>
          <p>Eksklyuziv hidlar yoki shaxsiy maslahatlar haqida ma'lumot olish uchun bizga xabar yuboring.</p>
          <form className={styles.contactForm} onSubmit={handleContactSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="name">To'liq Ismingiz</label>
              <input type="text" id="name" name="name" placeholder="Masalan: Ali Valiyev" required />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="phone">Telefon Raqamingiz</label>
              <input type="tel" id="phone" name="phone" placeholder="Masalan: +998 90 123 45 67" required />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="message">Sizga qanday yordam bera olamiz?</label>
              <textarea id="message" name="message" placeholder="Xabaringizni bu yerga yozing..." rows={4} required></textarea>
            </div>
            <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
              {isSubmitting ? 'Yuborilmoqda...' : 'Xabar Yuborish'}
            </button>
            {submitStatus === 'success' && <p className={styles.successMessage}>Xabar muvaffaqiyatli yuborildi!</p>}
            {submitStatus === 'error' && <p className={styles.errorMessage}>Xabar yuborishda xatolik yuz berdi. Iltimos, qaytadan urunib ko'ring.</p>}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerContent}>
            <div className={styles.footerLogo}>LOUIS VUITTON</div>
            <div className={styles.footerLinks}>
              <a href="#">Maxfiylik Siyosati</a>
              <a href="#">Foydalanish Shartlari</a>
              <a href="#">Bizni Kuzatib Boring</a>
            </div>
          </div>
          <div className={styles.copyright}>
            © {new Date().getFullYear()} LOUIS VUITTON. Barcha huquqlar himoyalangan.
          </div>
        </div>
      </footer>
    </main>
  );
}
