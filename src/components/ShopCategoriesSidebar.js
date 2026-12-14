'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ShopCategoriesSidebar({ categories = [], currentCategory = '' }) {
  const [isOpen, setIsOpen] = useState(false);

  // Find active category display name
  const activeCategory = (categories || []).find((c) => c.slug === currentCategory);
  const activeLabel = activeCategory ? activeCategory.name : 'Усі товари';

  const rootCategories = (categories || []).filter((c) => !c.parent_id);

  return (
    <aside className="shop-sidebar">
      {/* ─── MOBILE: Single Collapsible Categories Bar (Hidden on Desktop) ─── */}
      <div className="shop-mobile-category-bar">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className={`shop-mobile-category-trigger ${isOpen ? 'is-open' : ''} ${currentCategory ? 'has-filter' : ''}`}
          aria-expanded={isOpen}
          aria-label="Обрати категорію"
        >
          <div className="shop-mobile-category-trigger__left">
            <span className="shop-mobile-category-trigger__icon">🏷️</span>
            <div className="shop-mobile-category-trigger__text">
              <span className="shop-mobile-category-trigger__title">Категорії:</span>
              <span className="shop-mobile-category-trigger__val">{activeLabel}</span>
            </div>
          </div>
          <div className="shop-mobile-category-trigger__right">
            {currentCategory && (
              <span className="shop-mobile-cat-badge">Фільтр</span>
            )}
            <span className={`shop-mobile-category-trigger__arrow ${isOpen ? 'open' : ''}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </span>
          </div>
        </button>

        {/* Collapsible Category Drawer */}
        {isOpen && (
          <div className="shop-mobile-category-dropdown">
            <div className="shop-mobile-category-header">
              <span className="shop-mobile-category-header__title">Оберіть категорію</span>
              {currentCategory && (
                <Link
                  href="/shop"
                  className="shop-mobile-category-reset"
                  onClick={() => setIsOpen(false)}
                >
                  Скинути всі ✕
                </Link>
              )}
            </div>

            <div className="shop-mobile-category-list">
              <Link
                href="/shop"
                className={`shop-mobile-category-item ${!currentCategory ? 'active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                <span className="shop-mobile-category-item__name">Усі товари</span>
                {!currentCategory && <span className="shop-mobile-category-item__check">✓</span>}
              </Link>

              {rootCategories.map((cat) => {
                const subcategories = (categories || []).filter((c) => c.parent_id === cat.id);
                const isActive = currentCategory === cat.slug;

                return (
                  <div key={cat.id} className="shop-mobile-category-group">
                    <Link
                      href={`/shop?category=${cat.slug}`}
                      className={`shop-mobile-category-item ${isActive ? 'active' : ''}`}
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="shop-mobile-category-item__name">{cat.name}</span>
                      {isActive && <span className="shop-mobile-category-item__check">✓</span>}
                    </Link>

                    {subcategories.length > 0 && (
                      <div className="shop-mobile-category-sublist">
                        {subcategories.map((sub) => {
                          const isSubActive = currentCategory === sub.slug;
                          return (
                            <Link
                              key={sub.id}
                              href={`/shop?category=${sub.slug}`}
                              className={`shop-mobile-category-item shop-mobile-category-item--sub ${isSubActive ? 'active' : ''}`}
                              onClick={() => setIsOpen(false)}
                            >
                              <span className="shop-mobile-category-item__name">{sub.name}</span>
                              {isSubActive && <span className="shop-mobile-category-item__check">✓</span>}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ─── DESKTOP: Static Sidebar (Hidden on Mobile/Tablet) ─── */}
      <div className="shop-desktop-sidebar">
        <div className="shop-sidebar__section" style={{ background: '#111115', padding: '24px', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
          <h3 className="shop-sidebar__title" style={{ color: '#FFFFFF', letterSpacing: '0.12em', fontSize: 13, textTransform: 'uppercase', marginBottom: 20 }}>
            Категорії одягу
          </h3>
          <ul className="shop-sidebar__list" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <li>
              <Link
                href="/shop"
                className={!currentCategory ? 'active' : ''}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                  background: !currentCategory ? 'rgba(255,255,255,0.08)' : 'transparent',
                  color: !currentCategory ? '#FFFFFF' : 'var(--text-2)',
                  fontWeight: !currentCategory ? 700 : 500,
                  fontSize: 13,
                  transition: 'all 0.2s ease',
                }}
              >
                <span>Усі товари дропу</span>
              </Link>
            </li>
            {rootCategories.map((cat) => {
              const isActive = currentCategory === cat.slug;
              return (
                <li key={cat.id}>
                  <Link
                    href={`/shop?category=${cat.slug}`}
                    className={isActive ? 'active' : ''}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '10px 14px',
                      borderRadius: 'var(--radius-sm)',
                      background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent',
                      color: isActive ? '#FFFFFF' : 'var(--text-2)',
                      fontWeight: isActive ? 700 : 500,
                      fontSize: 13,
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <span>{cat.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Sourcing Banner in Sidebar */}
        <div
          style={{
            marginTop: 20,
            background: 'linear-gradient(135deg, rgba(217, 249, 157, 0.08) 0%, rgba(17, 17, 21, 0.9) 100%)',
            padding: '24px 20px',
            borderRadius: 'var(--radius)',
            border: '1px solid rgba(217, 249, 157, 0.2)',
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', color: '#D9F99D', textTransform: 'uppercase', marginBottom: 6 }}>
            ЗНАЙДЕМ ВСЕ
          </div>
          <h4 style={{ fontSize: 15, fontWeight: 700, color: '#FFFFFF', marginBottom: 8 }}>
            Шукаєш конкретну річ?
          </h4>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: 16 }}>
            Надішли фото потрібної пари або одягу — знайдемо будь-яку модель за запитом.
          </p>
          <a
            href="https://t.me/clawsiestore"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
            style={{ width: '100%', padding: '10px 16px', fontSize: 12, justifyContent: 'center' }}
          >
            <span>Написати в Telegram →</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
