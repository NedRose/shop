import Link from 'next/link';
import Image from 'next/image';
import { getProducts } from '@/lib/products-store';
import { getCategories } from '@/lib/categories-store';
import ProductCard from '@/components/ProductCard';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const categories = getCategories();
  const allProducts = getProducts();
  const featuredProducts = allProducts.slice(0, 8);
  const bestsellers = allProducts.filter((p) => p.is_bestseller).slice(0, 4);

  // Category cover mapping with authentic product photos
  const categoryCovers = {
    'outerwear': '/products/moncler-alyx-1.jpg',
    'knitwear': '/products/saint-laurent-sweater-1.jpg',
    'shorts': '/products/margiela-shorts-1.jpg',
    't-shirts': '/products/vetements-rammstein-1.jpg',
    'accessories': '/products/y2k-beanie-1.jpg',
  };

  return (
    <main style={{ overflow: 'hidden' }}>
      {/* ═══════════════ HERO SECTION ═══════════════ */}
      <section
        style={{
          position: 'relative',
          minHeight: '92vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'clamp(120px, 16vh, 180px) 0 clamp(60px, 10vh, 100px)',
          background: '#0A0A0C',
          overflow: 'hidden',
        }}
      >
        {/* Background Editorial Image with Luxury Vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            opacity: 0.42,
          }}
        >
          <Image
            src="/brand/hero-editorial.jpg"
            alt="CLAWSIE ARCHIVE"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 25%' }}
          />
        </div>

        {/* Ambient Dark Gradients */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            background: 'radial-gradient(circle at 50% 40%, rgba(10,10,12,0.3) 0%, rgba(10,10,12,0.85) 70%, #0A0A0C 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '220px',
            zIndex: 2,
            background: 'linear-gradient(to top, #0A0A0C 0%, transparent 100%)',
          }}
        />

        {/* Hero Content */}
        <div className="container" style={{ position: 'relative', zIndex: 3, textAlign: 'center', maxWidth: 960 }}>
          {/* Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 20px',
              borderRadius: 40,
              background: 'rgba(255,255,255,0.06)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.18)',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#FFFFFF',
              marginBottom: 28,
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#D9F99D', boxShadow: '0 0 10px #D9F99D' }}></span>
            <span>CLAWSIE ARCHIVE • 2026 DROP 01</span>
          </div>

          {/* Main Title */}
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(38px, 6.5vw, 76px)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
              marginBottom: 24,
              textShadow: '0 4px 30px rgba(0,0,0,0.8)',
            }}
          >
            EXCLUSIVE ARCHIVE <br />
            <span style={{ color: 'rgba(255,255,255,0.75)', fontWeight: 700 }}>& STREETWEAR CULTURE</span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: 'clamp(15px, 1.8vw, 19px)',
              lineHeight: 1.6,
              color: 'var(--text-2)',
              marginBottom: 44,
              maxWidth: 680,
              margin: '0 auto 44px',
            }}
          >
            Знайдем все • Взуття • Одяг • Аксесуари. Топ якість 1:1, наявність в Україні, швидка відправка 1-3 дні та доставка по всьому світу.
          </p>

          {/* Hero CTAs */}
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/shop"
              prefetch={true}
              className="btn btn--primary"
              style={{ padding: '18px 40px', fontSize: 13, letterSpacing: '0.08em' }}
            >
              <span>ВЕСЬ КАТАЛОГ ДРОПУ →</span>
            </Link>
            <a
              href="https://www.instagram.com/clawsie.store/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
              style={{ padding: '18px 32px', fontSize: 13, letterSpacing: '0.08em' }}
            >
              <span>INSTAGRAM @CLAWSIE.STORE</span>
            </a>
          </div>

          {/* Quick Stats Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 20,
              maxWidth: 680,
              margin: '56px auto 0',
              paddingTop: 32,
              borderTop: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 800, color: '#FFFFFF' }}>
                100%
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>
                1:1 Виконання
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 800, color: '#FFFFFF' }}>
                1-3 ДНІ
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>
                Швидка доставка
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 800, color: '#FFFFFF' }}>
                ЗНАЙДЕМ ВСЕ
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>
                Пошук за фото
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ DESIGNER BRAND MARQUEE ═══════════════ */}
      <section
        style={{
          background: '#0D0D11',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
          padding: '16px 0',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 32,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
          }}
        >
          <span>MONCLER X ALYX</span>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
          <span>VETEMENTS</span>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
          <span>MAISON MARGIELA</span>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
          <span>CHROME HEARTS</span>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
          <span>BALENCIAGA</span>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
          <span>SAINT LAURENT</span>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
          <span>VALENTINO</span>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
          <span>BURBERRY</span>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
          <span>ENFANTS RICHES DÉPRIMÉS</span>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
          <span>GIVENCHY</span>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
          <span>ADIDAS ARCHIVE</span>
        </div>
      </section>

      {/* ═══════════════ CATEGORIES GRID ═══════════════ */}
      <section id="categories" style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: '#0A0A0C' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                РОЗДІЛИ МАГАЗИНУ
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(26px, 4vw, 42px)',
                  fontWeight: 800,
                  marginTop: 6,
                  color: '#FFFFFF',
                  letterSpacing: '-0.02em',
                }}
              >
                КАТЕГОРІЇ ДРОПУ
              </h2>
            </div>
            <Link href="/shop" className="btn btn--ghost" style={{ padding: '12px 24px', fontSize: 12 }}>
              <span>ВЕСЬ АСОРТИМЕНТ →</span>
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 20,
            }}
          >
            {categories.map((cat) => {
              const coverImg = categoryCovers[cat.slug] || '/products/moncler-alyx-puffer-1.jpg';
              return (
                <Link
                  key={cat.id || cat.slug}
                  href={`/shop?category=${encodeURIComponent(cat.slug)}`}
                  style={{
                    position: 'relative',
                    aspectRatio: '3/4',
                    borderRadius: 'var(--radius)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '24px 20px',
                    textDecoration: 'none',
                    border: '1px solid var(--border)',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'all 0.4s var(--ease-out)',
                  }}
                  className="category-card"
                >
                  <Image
                    src={coverImg}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    style={{ objectFit: 'cover', transition: 'transform 0.6s var(--ease-out)' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(10,10,12,0.95) 0%, rgba(10,10,12,0.3) 50%, rgba(10,10,12,0.1) 100%)',
                    }}
                  />
                  <div style={{ position: 'relative', zIndex: 2 }}>
                    <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', color: '#D9F99D', textTransform: 'uppercase' }}>
                      CLAWSIE COLLECTION
                    </span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 20,
                        fontWeight: 800,
                        color: '#FFFFFF',
                        marginTop: 4,
                        marginBottom: 6,
                      }}
                    >
                      {cat.name}
                    </h3>
                    <span style={{ fontSize: 12, color: 'var(--text-2)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      Переглянути товари →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════ NEW DROPS SHOWCASE ═══════════════ */}
      <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: '#0E0E12', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 44, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF4444', boxShadow: '0 0 10px #EF4444' }}></span>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  СВІЖІ НАДХОДЖЕННЯ
                </span>
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(28px, 4.5vw, 44px)',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: '-0.02em',
                }}
              >
                CLAWSIE / NEW DROPS
              </h2>
            </div>
            <Link href="/shop" prefetch={true} className="btn btn--primary" style={{ padding: '14px 28px', fontSize: 13 }}>
              <span>ВІДКРИТИ ПОВНИЙ КАТАЛОГ ({allProducts.length}) →</span>
            </Link>
          </div>

          <div className="products-grid">
            {allProducts.map((product) => (
              <ProductCard key={product.id || product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ EDITORIAL BRAND STORY ═══════════════ */}
      <section id="about" style={{ padding: 'clamp(70px, 9vw, 120px) 0', background: '#0A0A0C' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'clamp(36px, 6vw, 80px)',
              alignItems: 'center',
            }}
          >
            {/* Visual Editorial Image */}
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '4/5',
                  borderRadius: 'var(--radius)',
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-xl)',
                }}
              >
                <Image
                  src="/brand/about-editorial.jpg"
                  alt="CLAWSIE Philosophy"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(10,10,12,0.8) 0%, transparent 60%)',
                  }}
                />
              </div>

              {/* Floating Badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 24,
                  left: 24,
                  right: 24,
                  padding: '18px 24px',
                  borderRadius: 'var(--radius)',
                  background: 'rgba(17, 17, 21, 0.92)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.15)',
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', color: '#D9F99D', textTransform: 'uppercase' }}>
                  CLAWSIE IDENTITY
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, color: '#FFFFFF', marginTop: 4 }}>
                  ARCHIVE & STREETWEAR CULTURE
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 4 }}>
                  Кожна річ перевіряється на відповідність оригінальним лекалам, матеріалам та фурнітурі.
                </div>
              </div>
            </div>

            {/* Philosophy Text */}
            <div>
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#D9F99D' }}>
                ФІЛОСОФІЯ ТА СТИЛЬ
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(28px, 4vw, 44px)',
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  color: '#FFFFFF',
                  margin: '12px 0 24px',
                }}
              >
                CLAWSIE — БІЛЬШЕ, НІЖ ПРОСТО ОДЯГ
              </h2>

              <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--text-2)', marginBottom: 20 }}>
                Ми створили CLAWSIE для поціновувачів естетики сучасного стрітвіру, андеграунду та архівних силуетів. Ми не просто продаємо речі — ми відбираємо культові релізи, відомі колаборації та культові предмети гардеробу найвищого ґатунку 1:1.
              </p>

              <div
                style={{
                  padding: '24px',
                  borderRadius: 'var(--radius)',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--border-2)',
                  marginBottom: 32,
                }}
              >
                <h3 style={{ fontSize: 15, fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.04em', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span>🔍</span>
                  <span>СЕРВІС «ЗНАЙДЕМ ВСЕ»:</span>
                </h3>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                  Шукаєш конкретну пару кросівок, рідкісний світер чи куртку, якої немає в каталозі? Напиши нам в Direct або Telegram — знайдемо потрібну модель та розмір в найкоротший термін.
                </p>
              </div>

              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <a
                  href="https://t.me/clawsiestore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                  style={{ padding: '16px 32px' }}
                >
                  <span>НАПИСАТИ В TELEGRAM →</span>
                </a>
                <a
                  href="https://www.instagram.com/clawsie.store/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost"
                  style={{ padding: '16px 28px' }}
                >
                  <span>INSTAGRAM ПРОФІЛЬ</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ COMMUNITY FITS & REVIEWS ═══════════════ */}
      <section id="reviews" style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: '#0D0D11', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto 48px' }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              РЕАЛЬНІ ПОКУПЦІ
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(28px, 4vw, 42px)',
                fontWeight: 800,
                color: '#FFFFFF',
                marginTop: 8,
                marginBottom: 16,
              }}
            >
              COMMUNITY FITS & ВІДГУКИ
            </h2>
            <p style={{ fontSize: 15, color: 'var(--text-2)', lineHeight: 1.6 }}>
              Живі посадки, фотозвіти та відгуки наших клієнтів з офіційного Instagram{' '}
              <a href="https://www.instagram.com/clawsie.store/" target="_blank" rel="noopener noreferrer" style={{ color: '#FFFFFF', textDecoration: 'underline' }}>
                @clawsie.store
              </a>
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 24,
            }}
          >
            {/* Review 1 */}
            <div
              style={{
                background: '#131317',
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '4/5', background: '#111115' }}>
                <Image
                  src="/reviews/fit-review-1.jpg"
                  alt="CLAWSIE Fit Review"
                  fill
                  loading="eager"
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 25vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <p style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.5, margin: '0 0 12px' }}>
                  «Кофта просто космос! Матеріал дуже щільний, бірки один в один. Дякую команді CLAWSIE за швидку доставку!»
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>@vova_street</span>
                  <span style={{ color: '#F59E0B', fontSize: 14 }}>★★★★★</span>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div
              style={{
                background: '#131317',
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '4/5', background: '#111115' }}>
                <Image
                  src="/reviews/fit-review-2.jpg"
                  alt="CLAWSIE Delivery Review"
                  fill
                  loading="eager"
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 25vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <p style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.5, margin: '0 0 12px' }}>
                  «Забрав на Новій Пошті за 1 день. Посадка ідеальна оверсайз, фурнітура важка металева. Замовляю вже вдруге!»
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>@max_archive</span>
                  <span style={{ color: '#F59E0B', fontSize: 14 }}>★★★★★</span>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div
              style={{
                background: '#131317',
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '4/5', background: '#111115' }}>
                <Image
                  src="/reviews/chat-review-1.jpg"
                  alt="CLAWSIE Chrome Hearts Review"
                  fill
                  loading="eager"
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 25vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <p style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.5, margin: '0 0 12px' }}>
                  «Шорти та худі топ, гравіювання та принти бездоганні. Менеджер підібрав розмір ідеально під мій зріст.»
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>@artem_k</span>
                  <span style={{ color: '#F59E0B', fontSize: 14 }}>★★★★★</span>
                </div>
              </div>
            </div>

            {/* Review 4 */}
            <div
              style={{
                background: '#131317',
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '4/5', background: '#111115' }}>
                <Image
                  src="/reviews/chat-review-2.jpg"
                  alt="CLAWSIE Sourcing Review"
                  fill
                  loading="eager"
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 25vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <p style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.5, margin: '0 0 12px' }}>
                  «Знайшли мені рідкісну модель куртки за 2 дні через Telegram. Рівень сервісу та якість просто на висоті!»
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>@daria_m</span>
                  <span style={{ color: '#F59E0B', fontSize: 14 }}>★★★★★</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ TRUST & GUARANTEES ═══════════════ */}
      <section style={{ padding: 'clamp(50px, 7vw, 90px) 0', background: '#0A0A0C' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 24,
            }}
          >
            <div
              style={{
                padding: '32px 28px',
                borderRadius: 'var(--radius)',
                background: '#111115',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 16 }}>💎</div>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: '#FFFFFF', marginBottom: 8, letterSpacing: '0.02em' }}>
                ТОП ЯКІСТЬ 1:1
              </h3>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                Повна відповідність оригінальним лекалам, матеріалам, фурнітурі та бірочним номерам.
              </p>
            </div>

            <div
              style={{
                padding: '32px 28px',
                borderRadius: 'var(--radius)',
                background: '#111115',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 16 }}>🚚</div>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: '#FFFFFF', marginBottom: 8, letterSpacing: '0.02em' }}>
                НАЯВНІСТЬ В УКРАЇНІ
              </h3>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                Швидка відправка 1-3 дні Новою Поштою по всій Україні або курʼєром. Є міжнародна доставка.
              </p>
            </div>

            <div
              style={{
                padding: '32px 28px',
                borderRadius: 'var(--radius)',
                background: '#111115',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 16 }}>🔍</div>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: '#FFFFFF', marginBottom: 8, letterSpacing: '0.02em' }}>
                ЗНАЙДЕМ БУДЬ-ЯКУ РІЧ
              </h3>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                Персональний байїнг: надішліть нам фото потрібної пари або одягу в Telegram чи Direct.
              </p>
            </div>

            <div
              style={{
                padding: '32px 28px',
                borderRadius: 'var(--radius)',
                background: '#111115',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 16 }}>💬</div>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: '#FFFFFF', marginBottom: 8, letterSpacing: '0.02em' }}>
                КОНСУЛЬТАЦІЯ ТА ВИМІРИ
              </h3>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                Індивідуальний підбір розміру за параметрами зросту та ваги перед відправкою.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ FINAL CALL TO ACTION ═══════════════ */}
      <section
        style={{
          position: 'relative',
          padding: 'clamp(70px, 9vw, 110px) 0',
          background: 'linear-gradient(180deg, #0A0A0C 0%, #121218 50%, #070709 100%)',
          textAlign: 'center',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="container" style={{ maxWidth: 720 }}>
          <div
            style={{
              position: 'relative',
              width: 56,
              height: 56,
              borderRadius: '50%',
              overflow: 'hidden',
              margin: '0 auto 20px',
              border: '2px solid rgba(255,255,255,0.2)',
              boxShadow: '0 0 24px rgba(255,255,255,0.15)',
            }}
          >
            <Image src="/brand/clawsie-avatar.jpg" alt="CLAWSIE" fill sizes="56px" style={{ objectFit: 'cover' }} />
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 4.5vw, 48px)',
              fontWeight: 800,
              lineHeight: 1.15,
              marginBottom: 16,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
            }}
          >
            ГОТОВИЙ ОНОВИТИ СВІЙ ГАРДЕРОБ?
          </h2>

          <p
            style={{
              fontSize: 'clamp(15px, 1.8vw, 18px)',
              color: 'var(--text-2)',
              lineHeight: 1.6,
              marginBottom: 36,
              maxWidth: 580,
              margin: '0 auto 36px',
            }}
          >
            Обирай ексклюзивні речі з актуального каталогу або замовляй пошук потрібної моделі через Direct.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/shop"
              prefetch={true}
              className="btn btn--primary"
              style={{ padding: '18px 36px', fontSize: 13, letterSpacing: '0.08em' }}
            >
              <span>ПЕРЕЙТИ В КАТАЛОГ ТОВАРІВ →</span>
            </Link>
            <a
              href="https://t.me/clawsiestore"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
              style={{ padding: '18px 32px', fontSize: 13, letterSpacing: '0.08em' }}
            >
              <span>TELEGRAM МЕНЕДЖЕР</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
