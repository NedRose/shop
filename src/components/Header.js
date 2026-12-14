'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useCart } from './CartProvider';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { totalItems } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (pathname?.startsWith('/admin')) return;
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }, [pathname]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 80);
    }
  }, [searchOpen]);

  // Don't show public header on admin pages
  if (pathname?.startsWith('/admin')) return null;

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    if (next) setSearchOpen(false);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = next ? 'hidden' : '';
    }
  };

  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
    if (!searchOpen) {
      setMenuOpen(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { href: '/', label: 'Головна' },
    { href: '/shop', label: 'Весь каталог' },
    { href: '/shop?category=outerwear', label: 'Куртки' },
    { href: '/shop?category=knitwear', label: 'Світери' },
    { href: '/shop?category=shorts', label: 'Шорти' },
    { href: '/#about', label: 'Про бренд' },
    { href: '/#reviews', label: 'Відгуки' },
  ];

  return (
    <>
      <div className={`site-header-wrapper ${scrolled ? 'scrolled' : ''}`}>
        {/* ─── Running Announcement Ticker ─── */}
        <div className="announcement-bar">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 18, whiteSpace: 'nowrap' }}>
            <span>CLAWSIE ARCHIVE</span>
            <span className="announcement-bar__dot"></span>
            <span>ТОП ЯКІСТЬ 1:1</span>
            <span className="announcement-bar__dot"></span>
            <span>В НАЯВНОСТІ В УКРАЇНІ</span>
            <span className="announcement-bar__dot"></span>
            <span>ШВИДКА ДОСТАВКА 1-3 ДНІ</span>
            <span className="announcement-bar__dot"></span>
            <span>INSTAGRAM: @CLAWSIE.STORE</span>
            <span className="announcement-bar__dot"></span>
            <span>ЗНАЙДЕМ БУДЬ-ЯКУ РІЧ ПІД ЗАМОВЛЕННЯ</span>
            <span className="announcement-bar__dot"></span>
            <span>WORLDWIDE SHIPPING</span>
          </div>
        </div>

      <header className={`header ${scrolled ? 'scrolled' : ''}`} id="header">
        <div className="header__inner">
          {/* Logo with Brand Avatar */}
          <Link href="/" className="header__logo" aria-label="CLAWSIE STORE — на головну">
            <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  position: 'relative',
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '1.5px solid rgba(255,255,255,0.2)',
                  flexShrink: 0,
                  boxShadow: '0 0 16px rgba(255,255,255,0.1)',
                }}
              >
                <Image
                  src="/brand/clawsie-avatar.jpg"
                  alt="CLAWSIE"
                  fill
                  sizes="40px"
                  style={{ objectFit: 'cover' }}
                  priority
                />
              </div>
              <div className="logo__info" style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  className="logo__name"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(18px, 2.2vw, 22px)',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    color: '#FFFFFF',
                    textTransform: 'uppercase',
                    lineHeight: 1,
                  }}
                >
                  CLAWSIE
                </span>
                <span
                  className="logo__subtitle"
                  style={{
                    fontSize: 9,
                    letterSpacing: '0.22em',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    marginTop: 3,
                    fontWeight: 600,
                  }}
                >
                  Archive & Streetwear
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="header__nav header__nav--desktop" id="nav">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={true}
                className={`header__link ${pathname === link.href ? 'active' : ''}`}
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Header Right Actions */}
          <div className="header__right">
            {/* Instagram Link */}
            <a
              href="https://www.instagram.com/clawsie.store/"
              target="_blank"
              rel="noopener noreferrer"
              className="header__social"
              title="Instagram @clawsie.store"
              aria-label="Instagram @clawsie.store"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 100,
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--text)',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--border-2)',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              <span className="hide-on-mobile">@clawsie.store</span>
            </a>

            {/* Search Toggle */}
            <button
              type="button"
              className="header__search-btn"
              onClick={toggleSearch}
              aria-label="Пошук товарів"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--border-2)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
                color: 'var(--text)',
                borderRadius: '50%',
                transition: 'all 0.2s ease',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>

            {/* Cart Icon with Counter */}
            <Link
              href="/cart"
              className="header__cart"
              aria-label="Кошик"
              style={{
                width: 40,
                height: 40,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid var(--border-2)',
                borderRadius: '50%',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {totalItems > 0 && (
                <span
                  className="header__cart-count"
                  style={{
                    background: '#FFFFFF',
                    color: '#0A0A0C',
                    fontWeight: 800,
                  }}
                >
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Burger Button */}
            <button
              type="button"
              className={`header__burger ${menuOpen ? 'active' : ''}`}
              onClick={toggleMenu}
              aria-label={menuOpen ? "Закрити меню" : "Відкрити меню"}
              aria-expanded={menuOpen}
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>

        {/* Search Bar Dropdown */}
        {searchOpen && (
          <div
            style={{
              background: '#111115',
              borderTop: '1px solid var(--border)',
              borderBottom: '1px solid var(--border)',
              padding: '16px 20px',
              boxShadow: '0 12px 30px rgba(0,0,0,0.8)',
            }}
          >
            <form onSubmit={handleSearchSubmit} className="container" style={{ display: 'flex', gap: 12, maxWidth: 640 }}>
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Пошук: Vetements, Moncler, Chrome Hearts, пуховик..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  padding: '12px 18px',
                  borderRadius: 'var(--radius)',
                  border: '1px solid var(--border-2)',
                  fontSize: 14,
                  outline: 'none',
                  background: '#181820',
                  color: '#FFFFFF',
                }}
              />
              <button
                type="submit"
                className="btn btn--primary"
                style={{ padding: '0 24px', fontSize: 13, letterSpacing: '0.06em' }}
              >
                Знайти
              </button>
            </form>
          </div>
        )}
      </header>
    </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-drawer-backdrop ${menuOpen ? 'open' : ''}`} onClick={toggleMenu} aria-hidden="true" />
      <div
        className={`mobile-drawer ${menuOpen ? 'open' : ''}`}
        style={{
          background: '#0D0D11',
          borderLeft: '1px solid var(--border)',
        }}
      >
        <div className="mobile-drawer__header" style={{ padding: '24px 20px', borderBottom: '1px solid var(--border)' }}>
          <div className="logo logo--drawer" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ position: 'relative', width: 32, height: 32, borderRadius: '50%', overflow: 'hidden' }}>
              <Image src="/brand/clawsie-avatar.jpg" alt="CLAWSIE" fill sizes="32px" style={{ objectFit: 'cover' }} />
            </div>
            <span className="logo__name" style={{ fontSize: 18, fontWeight: 800, letterSpacing: '0.08em', color: '#FFFFFF' }}>CLAWSIE</span>
          </div>
          <button
            type="button"
            onClick={toggleMenu}
            className="mobile-drawer__close"
            aria-label="Закрити меню"
            style={{ color: '#FFFFFF', fontSize: 20 }}
          >
            ✕
          </button>
        </div>

        <nav className="mobile-drawer__nav" style={{ padding: '20px' }}>
          <Link
            href="/"
            className={`mobile-drawer__link ${pathname === '/' ? 'active' : ''}`}
            onClick={() => { setMenuOpen(false); if (typeof document !== 'undefined') document.body.style.overflow = ''; }}
          >
            <span className="mobile-drawer__label">Головна</span>
            <span className="mobile-drawer__arrow">→</span>
          </Link>
          <Link
            href="/shop"
            prefetch={true}
            className={`mobile-drawer__link ${pathname === '/shop' ? 'active' : ''}`}
            onClick={() => { setMenuOpen(false); if (typeof document !== 'undefined') document.body.style.overflow = ''; }}
          >
            <span className="mobile-drawer__label">Весь каталог</span>
            <span className="mobile-drawer__arrow">→</span>
          </Link>
          <Link
            href="/shop?category=outerwear"
            className="mobile-drawer__link"
            onClick={() => { setMenuOpen(false); if (typeof document !== 'undefined') document.body.style.overflow = ''; }}
          >
            <span className="mobile-drawer__label">Верхній одяг / Куртки</span>
            <span className="mobile-drawer__arrow">→</span>
          </Link>
          <Link
            href="/shop?category=knitwear"
            className="mobile-drawer__link"
            onClick={() => { setMenuOpen(false); if (typeof document !== 'undefined') document.body.style.overflow = ''; }}
          >
            <span className="mobile-drawer__label">Світери та кофти</span>
            <span className="mobile-drawer__arrow">→</span>
          </Link>
          <Link
            href="/shop?category=shorts"
            className="mobile-drawer__link"
            onClick={() => { setMenuOpen(false); if (typeof document !== 'undefined') document.body.style.overflow = ''; }}
          >
            <span className="mobile-drawer__label">Шорти та штани</span>
            <span className="mobile-drawer__arrow">→</span>
          </Link>
          <Link
            href="/cart"
            className={`mobile-drawer__link ${pathname === '/cart' ? 'active' : ''}`}
            onClick={() => { setMenuOpen(false); if (typeof document !== 'undefined') document.body.style.overflow = ''; }}
          >
            <span className="mobile-drawer__label">Кошик {totalItems > 0 ? `(${totalItems})` : ''}</span>
            <span className="mobile-drawer__arrow">→</span>
          </Link>

          <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--border)' }}>
            <a
              href="https://www.instagram.com/clawsie.store/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                padding: '14px',
                borderRadius: 'var(--radius)',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid var(--border-2)',
                color: '#FFFFFF',
                fontWeight: 600,
                fontSize: 14,
                marginBottom: 12,
              }}
            >
              <span>Instagram @clawsie.store</span>
            </a>
            <a
              href="https://t.me/clawsiestore"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                padding: '14px',
                borderRadius: 'var(--radius)',
                background: '#229ED9',
                color: '#FFFFFF',
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              <span>Telegram Канал</span>
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
