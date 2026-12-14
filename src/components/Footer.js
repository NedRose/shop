'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;

  return (
    <footer className="footer" id="footer" style={{ background: '#070709', borderTop: '1px solid var(--border)' }}>
      <div className="container">
        {/* Top Section */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 40,
            paddingBottom: 48,
            borderBottom: '1px solid var(--border)',
          }}
        >
          {/* Brand Info */}
          <div>
            <Link href="/" className="footer__logo" aria-label="CLAWSIE" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ position: 'relative', width: 36, height: 36, borderRadius: '50%', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.2)' }}>
                <Image src="/brand/clawsie-avatar.jpg" alt="CLAWSIE" fill sizes="36px" style={{ objectFit: 'cover' }} />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, letterSpacing: '0.08em', color: '#FFFFFF' }}>
                CLAWSIE
              </span>
            </Link>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 20 }}>
              Ексклюзивний онлайн-магазин архівного одягу, взуття та аксесуарів. Топ якість 1:1, наявність в Україні та пошук будь-яких речей під замовлення.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <a
                href="https://www.instagram.com/clawsie.store/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 14px',
                  borderRadius: 20,
                  fontSize: 12,
                  fontWeight: 600,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--border-2)',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                }}
              >
                <span>Instagram</span>
              </a>
              <a
                href="https://t.me/clawsiestore"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 14px',
                  borderRadius: 20,
                  fontSize: 12,
                  fontWeight: 600,
                  background: 'rgba(34, 158, 217, 0.15)',
                  border: '1px solid rgba(34, 158, 217, 0.3)',
                  color: '#229ED9',
                  textDecoration: 'none',
                }}
              >
                <span>Telegram</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#FFFFFF', marginBottom: 18 }}>
              Каталог
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <li><Link href="/shop" style={{ fontSize: 13, color: 'var(--text-2)', transition: 'color 0.2s' }}>Весь каталог</Link></li>
              <li><Link href="/shop?category=outerwear" style={{ fontSize: 13, color: 'var(--text-2)' }}>Верхній одяг / Пуховики</Link></li>
              <li><Link href="/shop?category=knitwear" style={{ fontSize: 13, color: 'var(--text-2)' }}>Світери та кофти</Link></li>
              <li><Link href="/shop?category=t-shirts" style={{ fontSize: 13, color: 'var(--text-2)' }}>Футболки</Link></li>
              <li><Link href="/shop?category=shorts" style={{ fontSize: 13, color: 'var(--text-2)' }}>Шорти та штани</Link></li>
              <li><Link href="/shop?category=accessories" style={{ fontSize: 13, color: 'var(--text-2)' }}>Аксесуари</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#FFFFFF', marginBottom: 18 }}>
              Клієнтам
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <li><Link href="/cart" style={{ fontSize: 13, color: 'var(--text-2)' }}>Кошик замовлень</Link></li>
              <li><a href="#about" style={{ fontSize: 13, color: 'var(--text-2)' }}>Про CLAWSIE STORE</a></li>
              <li><a href="#reviews" style={{ fontSize: 13, color: 'var(--text-2)' }}>Відгуки покупців</a></li>
              <li><span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Доставка Новою Поштою 1-3 дні</span></li>
              <li><span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Накладений платіж / Оплата картою</span></li>
            </ul>
          </div>

          {/* Sourcing / Direct Order */}
          <div>
            <h4 style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#FFFFFF', marginBottom: 18 }}>
              Пошук речей
            </h4>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 16 }}>
              Шукаєш конкретну річ або розмір? Напиши нам в Direct або Telegram — знайдемо будь-яку модель за фото:
            </p>
            <a
              href="https://t.me/clawsiestore"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
              style={{ padding: '10px 20px', fontSize: 12, width: '100%', justifyContent: 'center' }}
            >
              <span>Замовити пошук речі →</span>
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 28,
            fontSize: 12,
            color: 'var(--text-dim)',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <span>© {new Date().getFullYear()} CLAWSIE ARCHIVE STORE. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <span>🇺🇦 Наявність в Україні</span>
            <span>🌍 Worldwide Shipping</span>
            <Link href="/admin" style={{ color: 'var(--text-dim)', fontSize: 11 }}>
              Панель керування
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
