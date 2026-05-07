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
    description: 'A key to the boldest dreams. Imagination is the spirit of a traveler who explores the unknown. An oversized dose of Ambrox, the white gold of perfumery, combined with black tea from China.',
  },
  {
    id: 2,
    name: 'Afternoon Swim',
    size: '100ml',
    price: '$345 - $350',
    image: '/images/afternoon.png',
    description: 'A plunge into an ocean of sensations. Feeling all the energy of the waves washing over the skin on a hot summer day. Master Perfumer Jacques Cavallier Belletrud pays homage to the citruses he loves so much.',
  },
  {
    id: 3,
    name: 'L\'Immensité',
    size: '100ml',
    price: '$345 - $350',
    image: '/images/limmensite.png',
    description: 'A whisper of ginger, a touch of grapefruit. L\'Immensité is a fresh, sharp fragrance that captures the infinite horizon. A combination of ginger, grapefruit, and labdanum.',
  },
  {
    id: 4,
    name: 'Sun Song',
    size: '100ml',
    price: '$345 - $350',
    image: '/images/sun_song.png',
    description: 'The euphoria of summer. A ray of sun on a beautiful day. Sun Song is a bright, floral fragrance that evokes the warmth of the sun on your skin with orange blossom and lemon.',
  },
  {
    id: 5,
    name: 'eLVes',
    size: '100ml',
    price: '$345 - $350',
    image: '/images/elves.png',
    description: 'A celebration of femininity and elegance. eLVes is a delicate yet powerful scent that combines floral notes with a touch of modern sophistication, highlighting the brand\'s timeless legacy.',
  },
  {
    id: 6,
    name: 'Symphony',
    size: '100ml',
    price: '$595 - $600',
    image: 'https://la.louisvuitton.com/images/is/image/lv/1/PP_VP_L/louis-vuitton-perfume-symphony--LP0249_PM2_Front%20view.png?wid=1000&hei=1000',
    description: 'An extraordinary olfactory landscape. Part of the Les Extraits Collection, Symphony is a high-concentration fragrance that explores the boundaries of perfume. A radiant blend of ginger, grapefruit, and bergamot.',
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

    const text = `📬 *New Message from Parfume Store*\n\n👤 *Name:* ${data.name}\n📞 *Phone:* ${data.phone}\n💬 *Message:* ${data.message}`;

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
                <button className={styles.modalBuyButton} onClick={() => setSelectedProduct(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <div className={styles.navLinks}>
            <a href="#">Fragrances</a>
            <a href="#">Maison</a>
          </div>
          <div className={styles.logo}>
            LOUIS VUITTON
          </div>
          <div className={styles.navLinks}>
            <a href="#">Search</a>
            <a href="#contact">Contact</a>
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
          <h1 className="animate-fade-in">Les Parfums</h1>
          <p className="animate-fade-in">A journey through the senses, crafted with the finest essences.</p>
          <button className={styles.heroButton} onClick={() => {
            const el = document.getElementById('collection');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}>Explore the Collection</button>
        </div>
      </section>

      {/* Product Grid */}
      <section id="collection" className={styles.productsSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>The Collection</h2>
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
                  <p className={styles.productSize}>{product.size}</p>
                  <p className={styles.productPrice}>{product.price}</p>
                  <button className={styles.buyButton} onClick={() => setSelectedProduct(product)}>Discover</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact/Message Section */}
      <section id="contact" className={styles.contactSection}>
        <div className={styles.contactContainer}>
          <h2>Personalize Your Journey</h2>
          <p>Send us a message to inquire about exclusive scents or private consultations.</p>
          <form className={styles.contactForm} onSubmit={handleContactSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" placeholder="E.g. John Doe" required />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="phone">Phone Number</label>
              <input type="tel" id="phone" name="phone" placeholder="E.g. +1 234 567 8900" required />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="message">How can we assist you?</label>
              <textarea id="message" name="message" placeholder="Your message here..." rows={4} required></textarea>
            </div>
            <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
            {submitStatus === 'success' && <p className={styles.successMessage}>Message sent successfully!</p>}
            {submitStatus === 'error' && <p className={styles.errorMessage}>Failed to send message. Please try again.</p>}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerContent}>
            <div className={styles.footerLogo}>LOUIS VUITTON</div>
            <div className={styles.footerLinks}>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Follow Us</a>
            </div>
          </div>
          <div className={styles.copyright}>
            © {new Date().getFullYear()} LOUIS VUITTON. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
