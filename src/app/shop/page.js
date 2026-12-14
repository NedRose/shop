import Link from 'next/link';
import Pagination from '@/components/Pagination';
import SortSelect from '@/components/SortSelect';
import ProductSearch from '@/components/ProductSearch';
import ShopProductGrid from '@/components/ShopProductGrid';
import ShopCategoriesSidebar from '@/components/ShopCategoriesSidebar';
import { getProducts } from '@/lib/products-store';
import { getCategories } from '@/lib/categories-store';

export const dynamic = 'force-dynamic';

const PER_PAGE = 24;

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const categorySlug = params?.category;

  let categoryName = null;
  if (categorySlug) {
    const cats = getCategories();
    const found = cats.find((c) => c.slug === categorySlug);
    if (found?.name) categoryName = found.name;
  }

  const title = categoryName
    ? `${categoryName} — CLAWSIE ARCHIVE STORE`
    : 'Каталог одягу та взуття — CLAWSIE ARCHIVE STORE';

  const description = categoryName
    ? `Каталог «${categoryName}» в CLAWSIE. Ексклюзивний архівний одяг та взуття 1:1 в Україні.`
    : 'Каталог ексклюзивного одягу, світерів, курток та аксесуарів CLAWSIE ARCHIVE. Топ якість 1:1, швидка доставка по Україні.';

  const canonicalUrl = categorySlug ? `/category/${encodeURIComponent(categorySlug)}` : '/shop';

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function ShopPage({ searchParams }) {
  const params = await searchParams;
  const page = parseInt(params?.page) || 1;
  const sort = params?.sort || 'created_at';
  const category = params?.category || '';
  const q = params?.q || '';
  const inStock = params?.in_stock === '1';
  const minPrice = params?.min_price ? parseFloat(params.min_price) : null;
  const maxPrice = params?.max_price ? parseFloat(params.max_price) : null;

  const offset = (page - 1) * PER_PAGE;

  const categories = getCategories();
  let list = [...getProducts()];

  if (category) {
    const cat = categories.find((c) => c.slug === category);
    if (cat) {
      list = list.filter((p) => String(p.category_id) === String(cat.id) || p.category_slug === category);
    } else {
      list = [];
    }
  }

  if (minPrice !== null) list = list.filter((p) => p.price >= minPrice);
  if (maxPrice !== null) list = list.filter((p) => p.price <= maxPrice);
  if (inStock) list = list.filter((p) => p.status !== 'out_of_stock' && (p.stock > 0 || p.status === 'in_stock' || p.status === 'active' || !p.status));
  if (q) {
    const qLow = q.toLowerCase();
    list = list.filter((p) => 
      p.name?.toLowerCase().includes(qLow) || 
      p.description?.toLowerCase().includes(qLow) ||
      p.brand?.toLowerCase().includes(qLow)
    );
  }

  if (sort === 'recommended') {
    list = list.filter((p) => p.is_recommended);
  } else if (sort === 'bestseller') {
    list = list.filter((p) => p.is_bestseller);
  } else if (sort === 'price_asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === 'price_desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (sort === 'name') {
    list.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'uk'));
  } else {
    list.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
  }

  const count = list.length;
  const products = list.slice(offset, offset + PER_PAGE);
  const totalPages = Math.ceil(count / PER_PAGE);

  const currentParams = {};
  if (category) currentParams.category = category;
  if (inStock) currentParams.in_stock = '1';
  if (sort !== 'created_at') currentParams.sort = sort;
  if (q) currentParams.q = q;
  if (minPrice !== null) currentParams.min_price = minPrice;
  if (maxPrice !== null) currentParams.max_price = maxPrice;

  const currentCatObj = categories.find((c) => c.slug === category);

  return (
    <main>
      <div className="page-header" style={{ background: '#0D0D11', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="page-header__breadcrumb" style={{ marginBottom: 16 }}>
            <Link href="/">Головна</Link>
            <span>/</span>
            <Link href="/shop" style={{ color: category ? 'var(--text-muted)' : '#FFFFFF' }}>Каталог</Link>
            {currentCatObj && (
              <>
                <span>/</span>
                <span style={{ color: '#FFFFFF' }}>{currentCatObj.name}</span>
              </>
            )}
          </div>
          <h1 className="page-header__title" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: '#FFFFFF' }}>
            {currentCatObj ? currentCatObj.name : 'Каталог товарів'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, maxWidth: 600, marginTop: 8 }}>
            {currentCatObj?.description || 'Ексклюзивний вибір культового одягу, світерів, курток та аксесуарів у наявності в Україні.'}
          </p>
        </div>
      </div>

      <div className="container">
        <div className="shop-layout">
          <ShopCategoriesSidebar categories={categories} currentCategory={category} />

          <div className="shop-main-content">
            <div className="products-toolbar">
              <div className="products-toolbar__header">
                <span className="products-toolbar__count" style={{ fontWeight: 600, color: 'var(--text-2)' }}>
                  Знайдено {count} {count === 1 ? 'модель' : count >= 2 && count <= 4 ? 'моделі' : 'моделей'}
                </span>
                <Link
                  href={`/shop?${new URLSearchParams({ ...currentParams, in_stock: inStock ? undefined : '1', page: undefined }).toString()}`}
                  className={`filter-instock-chip ${inStock ? 'active' : ''}`}
                >
                  {inStock ? '✓ Тільки в наявності' : '📦 Всі товари'}
                </Link>
              </div>
              <div className="products-toolbar__sort">
                <ProductSearch currentQuery={q} />
                <SortSelect currentSort={sort} />
              </div>
            </div>

            <ShopProductGrid
              initialProducts={products}
              currentCategory={category}
              minPrice={minPrice}
              maxPrice={maxPrice}
            />

            <Pagination
              currentPage={page}
              totalPages={totalPages}
              basePath="/shop"
              searchParams={currentParams}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
