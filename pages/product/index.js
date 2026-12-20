import './product.css';
import { getProduct } from '@/data/products.js';
import { addToCart } from '@/store/cart.js';
import { createBreadcrumbs } from '@pages/shared/components/breadcrumbs/index.js';
import { showToast } from '@pages/shared/components/toast/index.js';
import { createProductGallery } from './components/product-gallery/index.js';
import { createProductInfo } from './components/product-info/index.js';
import { createVariantSelector } from './components/variant-selector/index.js';
import { createQuantitySelector } from './components/quantity-selector/index.js';
import { createAddToCart } from './components/add-to-cart/index.js';
import { createProductTabs } from './components/product-tabs/index.js';
import { createProductReviews } from './components/product-reviews/index.js';
import { createRelatedProducts } from './components/related-products/index.js';

/** Product detail page. @param {{ params: { slug: string }, query: URLSearchParams, navigate: Function }} ctx */
export function renderProductPage(ctx) {
  const product = getProduct(ctx.params.slug);

  if (!product) {
    const missing = document.createElement('section');
    missing.className = 'container product-missing';
    missing.dataset.notFound = 'true';
    missing.innerHTML = `
      <p class="eyebrow">Piece not found</p>
      <h1 class="md-display-small">We couldn’t find that piece.</h1>
      <p class="md-body-large">It may have been renamed or retired from the collection. Explore the shop for current pieces.</p>
      <a class="btn btn--filled" href="/shop">Explore the collection</a>`;
    return missing;
  }

  const root = document.createElement('div');
  root.className = 'page page--product product-page';

  const initialOption = product.options?.values?.includes(ctx.query.get('option'))
    ? ctx.query.get('option')
    : product.options?.values?.[0] || '';

  const crumbs = createBreadcrumbs([
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: product.categoryLabel, href: `/shop?category=${product.category}` },
    { label: product.name },
  ]);
  crumbs.classList.add('container', 'product-page__crumbs');

  const main = document.createElement('div');
  main.className = 'container product-page__main';

  const gallery = createProductGallery({ gallery: product.gallery || [{ src: product.image, alt: product.name }], name: product.name });
  const badge = gallery.querySelector('[data-badge]');
  if (badge) {
    if (product.badge) {
      badge.textContent = product.badge;
      badge.hidden = false;
    } else if (product.compareAt > product.price) {
      badge.textContent = 'Sale';
      badge.hidden = false;
      badge.className = 'badge badge--sale product-gallery__badge';
    }
  }

  const info = createProductInfo(product);
  const variant = product.options
    ? createVariantSelector({
        label: product.options.label,
        values: product.options.values,
        value: initialOption,
        name: `product-option-${product.id}`,
        onChange: syncOption,
      })
    : null;

  const quantity = createQuantitySelector({ value: 1, min: 1, max: Math.min(10, Math.max(1, product.stock)), onChange: () => {} });

  function syncOption(value) {
    info.update({ option: value });
    const url = new URL(window.location.href);
    if (value) url.searchParams.set('option', value);
    else url.searchParams.delete('option');
    history.replaceState(history.state, '', url);
  }

  const buybox = document.createElement('div');
  buybox.className = 'product-page__buybox';
  const sticky = document.createElement('div');
  sticky.className = 'product-page__sticky';

  const addToCartBlock = createAddToCart({
    product,
    onSubmit: (mode) => {
      if (product.stock <= 0) return;
      const option = variant ? variant.getValue() : '';
      const qty = quantity.getValue();
      addToCart(product.id, qty, option);
      if (mode === 'buy') {
        ctx.navigate('/checkout');
      } else {
        showToast(`${product.name} added to your bag`);
        document.dispatchEvent(new CustomEvent('aurea:open-cart'));
      }
    },
  });

  sticky.append(variant ? variant.element : '', quantity.element, addToCartBlock);
  buybox.append(info.element, sticky);

  main.append(gallery, buybox);
  syncOption(initialOption);

  const tabsWrap = document.createElement('div');
  tabsWrap.className = 'container product-page__tabs';
  tabsWrap.append(createProductTabs(product));

  root.append(crumbs, main, tabsWrap, createProductReviews(product), createRelatedProducts(product));
  return root;
}
