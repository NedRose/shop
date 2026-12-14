'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from './CartProvider';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const inStock = product.status !== 'out_of_stock' && (product.stock > 0 || product.status === 'pre_order' || product.status === 'active' || !product.status);
  const imageUrl = product.images?.[0] || product.image || null;
  const numPrice = Number(product.price || 0);
  const displayPrice = numPrice % 1 === 0 ? numPrice : numPrice.toFixed(2);
  const numOldPrice = product.old_price ? Number(product.old_price) : null;

  return (
    <div className="product-card">
      <Link href={`/product/${product.slug || product.id}`} className="product-card__image">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            style={{ objectFit: 'cover' }}
          />
        ) : (
          <div className="no-image">Немає фото</div>
        )}

        {/* Badges */}
        {product.is_bestseller ? (
          <span className="product-card__badge product-card__badge--bestseller">ХІТ</span>
        ) : product.is_new ? (
          <span className="product-card__badge product-card__badge--new">NEW DROP</span>
        ) : !inStock ? (
          <span className="product-card__badge product-card__badge--out">Немає</span>
        ) : product.status === 'pre_order' ? (
          <span className="product-card__badge" style={{ background: '#d97706', color: '#fff' }}>Замовлення</span>
        ) : null}

        {/* Sizes preview */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="product-card__sizes">
            {product.sizes.map((s, idx) => (
              <span key={idx} className="product-card__size-chip">{s}</span>
            ))}
          </div>
        )}
      </Link>

      <div className="product-card__body">
        {product.category_name && (
          <span className="product-card__category">{product.category_name}</span>
        )}
        <Link href={`/product/${product.slug || product.id}`} className="product-card__title-link">
          <h3 className="product-card__name">{product.name}</h3>
        </Link>
        {product.brand && (
          <span className="product-card__sku" style={{ textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, color: 'var(--text-muted)' }}>
            {product.brand}
          </span>
        )}
        <div className="product-card__bottom">
          <div className="product-card__price-box">
            <span className="product-card__price">{displayPrice} ₴</span>
            {numOldPrice && numOldPrice > numPrice && (
              <span style={{ fontSize: 13, textDecoration: 'line-through', color: 'var(--text-muted)' }}>
                {numOldPrice} ₴
              </span>
            )}
          </div>
          <button
            className="product-card__add-btn"
            onClick={(e) => {
              e.preventDefault();
              if (inStock) addItem(product);
            }}
            disabled={!inStock}
            aria-label="Додати в кошик"
            title={inStock ? "Додати в кошик" : "Немає в наявності"}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
