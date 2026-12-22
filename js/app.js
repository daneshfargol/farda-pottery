/* ==========================================================================
   FARDA ATELIER — Editorial Archive, Chapters & Order System
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.FARDA_DATA;
  const appEl = document.getElementById('app');
  const headerEl = document.getElementById('siteHeader');
  const overlayBackdrop = document.getElementById('overlayBackdrop');
  const toastEl = document.getElementById('toast');

  /* --- Persistent State --- */
  const state = {
    cart: loadJSON('farda_cart', []),
    wishlist: loadJSON('farda_wishlist', []),
    shippingId: loadJSON('farda_shipping', 'post-safe'),
    discountCode: loadJSON('farda_discount', ''),
    giftWrap: loadJSON('farda_gift_wrap', false),
    orders: loadJSON('farda_orders', []),
    homeChip: 'all',
    heroSlide: 0,
    coverDismissed: false,
    archive: {
      chip: 'all',
      collection: 'all',
      category: 'all',
      glaze: 'all',
      sort: 'curated',
      density: '4'
    },
    cardImageIndex: {},
    pieceGalleryIndex: 0
  };

  let toastTimer = null;

  /* --- Storage & Formatting Utilities --- */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      /* ignore */
    }
  }

  function toFaDigits(input) {
    const map = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return String(input).replace(/\d/g, (d) => map[Number(d)]);
  }

  function formatPrice(num) {
    const formatted = Math.round(Number(num) || 0)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
    return toFaDigits(formatted);
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getCollection(slug) {
    return DATA.collections.find((c) => c.slug === slug);
  }

  function getPiece(id) {
    return DATA.pieces.find((p) => p.id === id);
  }

  function getPiecesByCollection(slug) {
    return DATA.pieces.filter((p) => p.collectionSlug === slug);
  }

  function getCartItem(pieceId) {
    return state.cart.find((item) => item.pieceId === pieceId);
  }

  function getCartCount() {
    return state.cart.reduce((sum, i) => sum + i.qty, 0);
  }

  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => {
      const p = getPiece(item.pieceId);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);

    const codeObj = state.discountCode ? DATA.discountCodes[state.discountCode] : null;
    const discountAmount = codeObj ? Math.round((subtotal * codeObj.percent) / 100) : 0;
    const afterDiscount = Math.max(0, subtotal - discountAmount);

    const shipping =
      DATA.shippingMethods.find((m) => m.id === state.shippingId) || DATA.shippingMethods[0];
    const isFreeShipping =
      subtotal === 0 || shipping.price === 0 || (shipping.freeAbove > 0 && afterDiscount >= shipping.freeAbove);
    const shippingCost = isFreeShipping ? 0 : shipping.price;
    const total = afterDiscount + shippingCost;

    return {
      subtotal,
      discountAmount,
      discountMeta: codeObj,
      shipping,
      shippingCost,
      isFreeShipping,
      total
    };
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 3200);
  }

  /* --- Cart & Saved Works Mutations --- */
  function addToCart(pieceId, delta = 1) {
    const piece = getPiece(pieceId);
    if (!piece) return;

    const existing = getCartItem(pieceId);
    if (existing) {
      const nextQty = existing.qty + delta;
      if (nextQty <= 0) {
        state.cart = state.cart.filter((i) => i.pieceId !== pieceId);
        showToast(`«${piece.titleFa}» از فهرست سفارش برداشته شد.`);
      } else if (nextQty > piece.stock) {
        showToast(
          piece.isOneOfAKind
            ? `«${piece.titleFa}» تک‌نسخه است و تنها ۱ عدد در آرشیو آتلیه موجود است.`
            : `سقف موجودی فعلی این اثر در آتلیه ${toFaDigits(piece.stock)} عدد است.`
        );
        return;
      } else {
        existing.qty = nextQty;
        if (delta > 0) showToast(`تعداد «${piece.titleFa}» در فهرست سفارش به‌روز شد.`);
      }
    } else if (delta > 0) {
      state.cart.push({ pieceId, qty: 1 });
      showToast(`«${piece.titleFa}» به فهرست سفارش افزوده شد.`);
    }

    saveJSON('farda_cart', state.cart);
    syncHeaderBadges();
    renderCartDrawer();
  }

  function removeFromCart(pieceId) {
    const piece = getPiece(pieceId);
    state.cart = state.cart.filter((i) => i.pieceId !== pieceId);
    saveJSON('farda_cart', state.cart);
    syncHeaderBadges();
    renderCartDrawer();
    if (piece) showToast(`«${piece.titleFa}» از فهرست سفارش حذف شد.`);
  }

  function toggleWishlist(pieceId) {
    const piece = getPiece(pieceId);
    if (!piece) return;
    if (state.wishlist.includes(pieceId)) {
      state.wishlist = state.wishlist.filter((id) => id !== pieceId);
      showToast(`«${piece.titleFa}» از برگزیده‌ها برداشته شد.`);
    } else {
      state.wishlist.push(pieceId);
      showToast(`«${piece.titleFa}» به برگزیده‌های شما افزوده شد.`);
    }
    saveJSON('farda_wishlist', state.wishlist);
    syncHeaderBadges();
    renderWishlistDrawer();
  }

  function syncHeaderBadges() {
    const cartCount = getCartCount();
    const cartBadge = document.getElementById('cartBadge');
    cartBadge.textContent = toFaDigits(cartCount);
    cartBadge.classList.toggle('is-hidden', cartCount === 0);

    const wishCount = state.wishlist.length;
    const wishBadge = document.getElementById('wishlistBadge');
    wishBadge.textContent = toFaDigits(wishCount);
    wishBadge.classList.toggle('is-hidden', wishCount === 0);

    const mCartBadge = document.getElementById('mobileCartBadge');
    if (mCartBadge) {
      mCartBadge.textContent = toFaDigits(cartCount);
      mCartBadge.classList.toggle('is-hidden', cartCount === 0);
    }
    const mWishBadge = document.getElementById('mobileWishBadge');
    if (mWishBadge) {
      mWishBadge.textContent = toFaDigits(wishCount);
      mWishBadge.classList.toggle('is-hidden', wishCount === 0);
    }
  }

  /* --- Architectural SVG Helpers --- */
  function heartIconSVG(filled) {
    return `<svg viewBox="0 0 24 24" width="15" height="15" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.4l-1.2-1.1C5.6 14.6 2.5 11.7 2.5 8.1 2.5 5.2 4.8 3 7.6 3c1.6 0 3.2.8 4.4 2.1C13.2 3.8 14.8 3 16.4 3c2.8 0 5.1 2.2 5.1 5.1 0 3.6-3.1 6.5-8.3 11.2L12 20.4z"></path></svg>`;
  }

  const VESSEL_EMBLEM_SVG = `
    <svg class="atelier-emblem-mark" viewBox="0 0 64 80" fill="none" stroke="currentColor" aria-hidden="true">
      <line x1="25" y1="10" x2="39" y2="10"></line>
      <path d="M27 10c0 7-3.2 12-7.5 17.5C13.5 35 10.5 42.5 10.5 51 10.5 63 20 70 32 70s21.5-7 21.5-19c0-8.5-3-16-9-23.5C40.2 22 37 17 37 10"></path>
      <line x1="20" y1="50" x2="44" y2="50" opacity="0.38"></line>
    </svg>
  `;

  /* --- Reusable Museum Plinth Piece Plate --- */
  function renderPieceCard(piece, options = {}) {
    const col = getCollection(piece.collectionSlug);
    const imgIdx = state.cardImageIndex[piece.id] || 0;
    const activeImg = piece.images[imgIdx] || piece.images[0];
    const isWished = state.wishlist.includes(piece.id);
    const cartEntry = getCartItem(piece.id);

    const actionControl = cartEntry
      ? `
        <div class="plaque-stepper">
          <button type="button" data-cart-delta="${piece.id}:1" aria-label="افزایش تعداد">+</button>
          <span>${toFaDigits(cartEntry.qty)}</span>
          <button type="button" data-cart-delta="${piece.id}:-1" aria-label="کاهش تعداد">−</button>
        </div>
      `
      : `
        <button type="button" class="plaque-reserve-btn" data-cart-delta="${piece.id}:1">
          رزرو اثر
        </button>
      `;

    const craftLine = options.showStorySnippet
      ? piece.shortNoteFa
      : `${piece.clayFa || ''}${piece.firingTempFa ? ' · ' + piece.firingTempFa.replace(' درجه سانتی‌گراد', '°C') : ''}`;

    const dotsHTML =
      piece.images.length > 1
        ? `
          <div class="piece-card__dots" aria-hidden="true">
            ${piece.images.map((_, i) => `<span class="piece-card__dot ${i === imgIdx ? 'is-active' : ''}"></span>`).join('')}
          </div>
        `
        : '';

    return `
      <article class="piece-card" data-piece-card="${piece.id}" data-reveal>
        <div class="piece-card__media">
          ${piece.isOneOfAKind ? '<span class="piece-card__edition-stamp">تک‌نسخه</span>' : ''}
          ${
            piece.images.length > 1
              ? `
            <div class="piece-card__arrows">
              <button type="button" class="card-arrow" data-card-slide="${piece.id}:prev" aria-label="نمای قبلی">‹</button>
              <button type="button" class="card-arrow" data-card-slide="${piece.id}:next" aria-label="نمای بعدی">›</button>
            </div>
          `
              : ''
          }
          ${dotsHTML}
          <a href="#piece/${piece.id}" class="piece-card__img-link">
            <img
              src="${escapeHTML(activeImg.src)}"
              alt="${escapeHTML(activeImg.alt || piece.titleFa)}"
              class="piece-card__img"
              style="object-position:${activeImg.focus || 'center center'};"
              loading="lazy"
            />
          </a>
        </div>

        <div class="piece-card__body">
          <div class="piece-card__meta-row">
            <div class="piece-card__catalog">
              <span class="piece-card__sku">${escapeHTML(piece.sku)}</span>
              <span>·</span>
              <a href="#collection/${piece.collectionSlug}" class="piece-card__collection">
                فصل ${escapeHTML(col ? col.titleFa : '')}
              </a>
            </div>
            <span class="piece-card__status-dot ${piece.availability === 'made-to-order' ? 'piece-card__status-dot--order' : ''}">
              ${piece.isOneOfAKind && piece.availability === 'ready' ? 'تک‌نسخه' : escapeHTML(piece.availabilityLabelFa)}
            </span>
          </div>

          <a href="#piece/${piece.id}" class="piece-card__title">${escapeHTML(piece.titleFa)}</a>
          <span class="piece-card__en">${escapeHTML(piece.titleEn)}</span>
          ${craftLine ? `<p class="piece-card__craft">${escapeHTML(craftLine)}</p>` : ''}

          <div class="piece-card__footer">
            <div class="piece-card__price">${formatPrice(piece.price)}<span>تومان</span></div>
            <div class="piece-card__actions">
              <button
                type="button"
                class="plaque-wish-btn ${isWished ? 'is-wished' : ''}"
                data-wish-toggle="${piece.id}"
                aria-label="افزودن به برگزیده‌ها"
                title="برگزیدن اثر"
              >
                ${heartIconSVG(isWished)}
              </button>
              ${actionControl}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  /* --- Lead Monograph Diptych for Curated Home Exhibition --- */
  function renderLeadExhibitionPiece(piece) {
    if (!piece) return '';
    const col = getCollection(piece.collectionSlug);
    const imgIdx = state.cardImageIndex[piece.id] || 0;
    const activeImg = piece.images[imgIdx] || piece.images[0];
    const isWished = state.wishlist.includes(piece.id);
    const cartEntry = getCartItem(piece.id);

    const actionControl = cartEntry
      ? `
        <div class="plaque-stepper" style="padding:5px 10px;">
          <button type="button" data-cart-delta="${piece.id}:1" aria-label="افزایش تعداد">+</button>
          <span>${toFaDigits(cartEntry.qty)} در فهرست</span>
          <button type="button" data-cart-delta="${piece.id}:-1" aria-label="کاهش تعداد">−</button>
        </div>
      `
      : `
        <button type="button" class="plaque-reserve-btn" style="padding:8px 16px; font-size:0.8rem;" data-cart-delta="${piece.id}:1">
          + افزودن به فهرست سفارش
        </button>
      `;

    return `
      <article class="exhibition-lead" data-piece-card="${piece.id}">
        <div class="exhibition-lead__media">
          ${
            piece.images.length > 1
              ? `
            <div class="piece-card__arrows">
              <button type="button" class="card-arrow" data-card-slide="${piece.id}:prev" aria-label="نمای قبلی">‹</button>
              <button type="button" class="card-arrow" data-card-slide="${piece.id}:next" aria-label="نمای بعدی">›</button>
            </div>
            <div class="piece-card__dots" aria-hidden="true">
              ${piece.images.map((_, i) => `<span class="piece-card__dot ${i === imgIdx ? 'is-active' : ''}"></span>`).join('')}
            </div>
          `
              : ''
          }
          <a href="#piece/${piece.id}" class="exhibition-lead__img-link">
            <img
              src="${escapeHTML(activeImg.src)}"
              alt="${escapeHTML(activeImg.alt || piece.titleFa)}"
              class="exhibition-lead__img"
              style="object-position:${activeImg.focus || 'center center'};"
              loading="lazy"
            />
          </a>
        </div>

        <div class="exhibition-lead__content">
          <div>
            <div class="exhibition-lead__eyebrow">
              <span>اثر شاخص گزیده · <strong class="en" style="letter-spacing:0.14em;">${escapeHTML(piece.sku)}</strong> · فصل ${escapeHTML(col ? col.titleFa : '')}</span>
              <span class="piece-card__status-dot ${piece.availability === 'made-to-order' ? 'piece-card__status-dot--order' : ''}">
                ${escapeHTML(piece.availabilityLabelFa)}
              </span>
            </div>

            <a href="#piece/${piece.id}" class="exhibition-lead__title">${escapeHTML(piece.titleFa)}</a>
            <span class="exhibition-lead__en">${escapeHTML(piece.titleEn)}</span>
            <p class="exhibition-lead__note">${escapeHTML(piece.shortNoteFa || piece.storyFa)}</p>
          </div>

          <div class="exhibition-lead__specs">
            <div>
              <span class="exhibition-spec__label">بدنه خاک</span>
              <span class="exhibition-spec__val">${escapeHTML(piece.clayFa || 'گل سفید، گل رس و سنگ‌سر')}</span>
            </div>
            <div>
              <span class="exhibition-spec__label">پوسته لعاب</span>
              <span class="exhibition-spec__val">${escapeHTML(piece.glazeLabelFa || 'لعاب معدنی مات')}</span>
            </div>
            <div>
              <span class="exhibition-spec__label">دمای پخت</span>
              <span class="exhibition-spec__val">${escapeHTML(piece.firingTempFa || '۱۲۴۰ درجه سانتی‌گراد')}</span>
            </div>
            <div>
              <span class="exhibition-spec__label">ابعاد</span>
              <span class="exhibition-spec__val">${escapeHTML(piece.dimensionsFa || 'تک‌نسخه دست‌ساز')}</span>
            </div>
          </div>

          <div class="exhibition-lead__footer">
            <div class="exhibition-lead__price">${formatPrice(piece.price)}<span>تومان</span></div>
            <div class="exhibition-lead__actions">
              <button
                type="button"
                class="plaque-wish-btn ${isWished ? 'is-wished' : ''}"
                data-wish-toggle="${piece.id}"
                aria-label="افزودن به برگزیده‌ها"
                title="برگزیدن اثر"
              >
                ${heartIconSVG(isWished)}
              </button>
              ${actionControl}
              <a href="#piece/${piece.id}" class="btn btn--outline" style="padding:7px 14px; font-size:0.78rem;">شناسنامه اثر ←</a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function filterByChip(pieces, chip) {
    switch (chip) {
      case 'ready':
        return pieces.filter((p) => p.availability === 'ready');
      case 'one-of-a-kind':
        return pieces.filter((p) => p.isOneOfAKind);
      case 'limited':
        return pieces.filter((p) => p.isLimited);
      case 'customizable':
        return pieces.filter((p) => p.isCustomizable);
      case 'handmade':
        return pieces.filter((p) => p.isHandmade);
      default:
        return pieces;
    }
  }

  /* ========================================================================
     PAGE RENDERERS
     ======================================================================== */

  /* --- 1. HOME VIEW --- */
  function renderHome() {
    const hero = DATA.brand.hero;

    const splitsHTML = DATA.collections
      .map((col, idx) => {
        const colPieces = getPiecesByCollection(col.slug);
        const reverseClass = idx % 2 === 1 ? 'editorial-split--reverse editorial-split--dark' : '';
        return `
          <article class="editorial-split ${reverseClass}" data-reveal>
            <div class="editorial-split__media">
              <a href="#collection/${col.slug}" style="display:block; width:100%; height:100%;">
                <img src="${escapeHTML(col.coverImage)}" alt="فصل ${escapeHTML(col.titleFa)}" class="editorial-split__img" loading="lazy" />
              </a>
              <span class="editorial-split__index">فصل ${col.numberFa} / ۰۴</span>
            </div>

            <div class="editorial-split__content">
              <div class="editorial-split__kicker">
                <span>CHAPTER ${col.number}</span>
                <span class="editorial-split__kicker-line"></span>
                <span>${escapeHTML(col.yearFa)}</span>
              </div>
              <h2 class="editorial-split__en">${escapeHTML(col.titleEn)}</h2>
              <h3 class="editorial-split__fa">فصل «${escapeHTML(col.titleFa)}»</h3>
              <p class="editorial-split__story">${escapeHTML(col.storyFa)}</p>

              <div class="editorial-split__specs">
                <div>
                  <span class="spec-mini__label">کالبد خاک</span>
                  <span class="spec-mini__val">${escapeHTML(col.clayFa)}</span>
                </div>
                <div>
                  <span class="spec-mini__label">پوسته‌ی لعاب</span>
                  <span class="spec-mini__val">${escapeHTML(col.glazeFa)}</span>
                </div>
                <div>
                  <span class="spec-mini__label">دمای کوره</span>
                  <span class="spec-mini__val">${escapeHTML(col.firingTempFa)}</span>
                </div>
              </div>

              <div>
                <span class="editorial-split__thumbs-label">
                  اشیاء ثبت‌شده در این فصل (${toFaDigits(colPieces.length)} اثر)
                </span>
                <div class="editorial-split__thumbs">
                  ${colPieces
                    .map(
                      (p) => `
                    <a href="#piece/${p.id}" class="mini-piece-thumb" title="${escapeHTML(p.titleFa)}">
                      <img src="${escapeHTML(p.images[0].src)}" alt="${escapeHTML(p.titleFa)}" loading="lazy" />
                      <span>${escapeHTML(p.sku)}</span>
                    </a>
                  `
                    )
                    .join('')}
                </div>
              </div>

              <div class="editorial-split__footer">
                <a href="#collection/${col.slug}" class="link-line">
                  ورود به فصل و شناسنامه آثار
                </a>
                <div class="tag-row">
                  ${col.tags.map((t) => `<span class="tag-pill">${escapeHTML(t)}</span>`).join('')}
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    return `
      <!-- OPENING COVER: Dismissible Burgundy & Pottery Veil Curtain -->
      <section class="opening-cover ${state.coverDismissed ? 'is-dismissed' : ''}" id="openingCover" aria-label="جلد آتلیه فردا">
        <div class="opening-cover__meta">
          <span class="opening-cover__meta-item en-display">TEHRAN</span>
          <span class="opening-cover__meta-item">۱۴۰۵</span>
        </div>

        <div class="opening-cover__center">
          <svg class="opening-cover__emblem" viewBox="0 0 64 80" fill="none" stroke="currentColor" aria-hidden="true">
            <line x1="25" y1="10" x2="39" y2="10"></line>
            <path d="M27 10c0 7-3.2 12-7.5 17.5C13.5 35 10.5 42.5 10.5 51 10.5 63 20 70 32 70s21.5-7 21.5-19c0-8.5-3-16-9-23.5C40.2 22 37 17 37 10"></path>
            <line x1="20" y1="50" x2="44" y2="50" opacity="0.38"></line>
          </svg>
          <span class="opening-cover__en">FARDA ATELIER</span>
          <span class="opening-cover__rule" aria-hidden="true"></span>
          <span class="opening-cover__fa">آتلیه فردا</span>
        </div>

        <button type="button" class="opening-cover__cue" id="enterAtelierBtn" aria-label="گشودن آتلیه فردا">
          <span class="opening-cover__cue-text">گشودنِ آتلیه</span>
          <span class="opening-cover__mouse" aria-hidden="true">
            <span class="opening-cover__wheel"></span>
          </span>
          <span class="opening-cover__chevrons" aria-hidden="true">
            <span></span>
            <span></span>
          </span>
        </button>
      </section>

      <!-- MAIN SITE REVEAL SHEET (Glides up over the pinned cover) -->
      <div class="home-reveal-sheet" id="homeRevealSheet">
        <!-- HERO: Full-Screen Monolithic Opening with Warm Kiln Glow -->
        <section class="hero" aria-label="معرفی آتلیه فردا">
          <div class="hero__media">
            <img src="${escapeHTML(hero.image)}" alt="آتلیه فردا — فصل خاکستر و سنگ" class="hero__img" />
            <div class="hero__scrim"></div>
          </div>

          <div class="container hero__top">
            <span class="hero__eyebrow">${escapeHTML(hero.eyebrowEn)}</span>
            <h1 class="hero__title-en">${escapeHTML(hero.titleEn)}</h1>
            <p class="hero__title-fa">${escapeHTML(hero.titleFa)}</p>
          </div>

          <div class="hero__foot-plate" aria-hidden="true">
            <span class="hero__plate-note">پخت ۱۴۰۵ · تهران</span>
            <div class="hero__scroll-whisper"></div>
          </div>
        </section>

        <!-- MONOLITH CHAPTER INDEX BAR -->
        <nav class="chapter-index-bar" aria-label="فهرست سریع فصل‌ها">
          <div class="container">
            <div class="chapter-index-bar__grid">
              ${DATA.collections
                .map(
                  (col) => `
                <a href="#collection/${col.slug}" class="chapter-index-cell">
                  <div class="chapter-index-cell__left">
                    <span class="chapter-index-cell__en">${escapeHTML(col.titleEn)}</span>
                    <span class="chapter-index-cell__fa">${escapeHTML(col.titleFa)}</span>
                  </div>
                  <span class="chapter-index-cell__num">${col.numberFa}</span>
                </a>
              `
                )
                .join('')}
            </div>
          </div>
        </nav>

        <!-- QUIET ATELIER PRELUDE: Handcrafted Provenance Statement -->
        <section class="atelier-prelude" aria-label="فلسفه ساخت آتلیه فردا" data-reveal>
          <div class="container atelier-prelude__inner">
            <span class="atelier-prelude__hairline" aria-hidden="true"></span>
            <p class="atelier-prelude__quote">
              هر حجم، پیش از آنکه به دست شما برسد، در سکوتِ گل سفید، گل رس و سنگ‌سر با دست شکل می‌گیرد و در آتشِ ۱۲۴۰ درجه برای همیشه یکتا می‌شود.
            </p>
            <div class="atelier-prelude__stamps">
              <span>دست‌ساخته در تهران</span>
              <span class="atelier-prelude__dot" aria-hidden="true"></span>
              <span>شماره‌گذاری دستی در کف اثر</span>
              <span class="atelier-prelude__dot" aria-hidden="true"></span>
              <span>تک‌نسخه و تیراژ محدود</span>
            </div>
          </div>
        </section>

        <!-- CHAPTERS OF THE ATELIER -->
        <section class="section" style="padding-top:0; padding-bottom:0;" aria-label="فصل‌های آتلیه فردا">
          <div class="container" style="padding-bottom:36px;">
            <div class="section-head section-head--ruled" style="margin-bottom:0; border-bottom:none; padding-bottom:0;">
              <div>
                <span class="section-head__en">THE CHAPTERS — COLLECTION BY COLLECTION</span>
                <h2 class="section-head__title" style="margin-bottom:0;">فصل‌های آتلیه</h2>
              </div>
              <a href="#archive" class="btn btn--outline">آرشیو کامل آثار (${toFaDigits(DATA.pieces.length)}) ←</a>
            </div>
          </div>
          <div class="collections-showcase">
            ${splitsHTML}
          </div>
        </section>

        <!-- HANDCRAFTED COLLECTOR STANDARD BAND -->
        <section class="craft-seal-band" aria-label="اصالت ساخت و استاندارد کلکسیونی آتلیه فردا" data-reveal>
          <div class="container">
            <div class="craft-seal-band__head">
              <span class="craft-seal-band__eyebrow en-display">PROVENANCE &amp; CRAFT STANDARD</span>
              <h2 class="craft-seal-band__title">چرا هر اثر در آتلیه فردا تکرارنشدنی است</h2>
            </div>
            <div class="craft-seal-band__grid">
              <div class="craft-seal-cell">
                <div class="craft-seal-cell__top">
                  <span class="craft-seal-cell__num">۰۱</span>
                  <span class="craft-seal-cell__en en-display">HAND-BUILT</span>
                </div>
                <h3 class="craft-seal-cell__title">شکل‌گیری بدون قالب صنعتی</h3>
                <p class="craft-seal-cell__desc">تمامی حجم‌ها با دست روی چرخ یا به شیوهٔ فیتیله شکل می‌گیرند؛ هر انحنا و ضخامت لبه حامل امضای بی‌تکرار دست سازنده است.</p>
              </div>
              <div class="craft-seal-cell">
                <div class="craft-seal-cell__top">
                  <span class="craft-seal-cell__num">۰۲</span>
                  <span class="craft-seal-cell__en en-display">NATIVE EARTH</span>
                </div>
                <h3 class="craft-seal-cell__title">گل سفید، گل رس و سنگ‌سر</h3>
                <p class="craft-seal-cell__desc">بدنه‌های معدنی با لعاب‌های دست‌ساز خاکستر و اکسید پوشانده شده و تا دمای ۱۲۴۰ درجه در کورهٔ آتلیه به پخت و استحکام کلکسیونی می‌رسند.</p>
              </div>
              <div class="craft-seal-cell">
                <div class="craft-seal-cell__top">
                  <span class="craft-seal-cell__num">۰۳</span>
                  <span class="craft-seal-cell__en en-display">ARCHIVE SEAL</span>
                </div>
                <h3 class="craft-seal-cell__title">شناسنامه و بسته‌بندی گالری</h3>
                <p class="craft-seal-cell__desc">هر شیء با کد ثبت اختصاصی زیر پایه شماره‌گذاری شده و در جعبه‌ی محافظ چندلایه همراه با کارت شناسنامه و روایت دست‌نویس تقدیم می‌شود.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- QUIET ARCHIVE INVITATION -->
        <section class="archive-invitation" aria-label="ورود به آرشیو کامل آثار" data-reveal>
          <div class="container archive-invitation__inner">
            ${VESSEL_EMBLEM_SVG}
            <span class="archive-invitation__en en-display">COMPLETE ARCHIVE — EDITION 1405</span>
            <h2 class="archive-invitation__title">مرور تمامی آثار موجود و تیراژ محدود آتلیه فردا</h2>
            <div class="archive-invitation__actions">
              <a href="#archive" class="btn btn--primary">ورود به آرشیو آثار (${toFaDigits(DATA.pieces.length)}) ←</a>
              <a href="#story" class="btn btn--outline">بیانیه و داستان آتلیه</a>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  /* --- 2. ALL COLLECTIONS INDEX --- */
  function renderCollectionsIndex() {
    return `
      <div class="page-offset">
        <div class="container">
          <nav class="breadcrumb" aria-label="مسیر صفحه">
            <a href="#home">صفحه نخست</a>
            <span>/</span>
            <span>فصل‌ها و مجموعه‌ها</span>
          </nav>

          <header class="archive-header">
            <span class="archive-header__en">FARDA ATELIER — CURATED CHAPTERS</span>
            <h1 class="archive-header__title">فصل‌ها و مجموعه‌های آتلیه فردا</h1>
            <p class="section-head__desc" style="margin-inline:auto;">
              مجموعه‌ها به‌صورت فصلی و در تیراژ محدود متولد می‌شوند. وارد هر فصل شوید تا روایت، شناسنامه‌ی کوره و اشیاء آن را مطالعه کنید.
            </p>
          </header>
        </div>

        <div class="collections-showcase" style="margin-bottom:72px;">
          ${DATA.collections
            .map((col, idx) => {
              const pieces = getPiecesByCollection(col.slug);
              const isDark = idx % 2 === 1;
              return `
                <article class="editorial-split ${isDark ? 'editorial-split--reverse editorial-split--dark' : ''}">
                  <div class="editorial-split__media">
                    <a href="#collection/${col.slug}" style="display:block; width:100%; height:100%;">
                      <img src="${escapeHTML(col.coverImage)}" alt="${escapeHTML(col.titleFa)}" class="editorial-split__img" />
                    </a>
                    <span class="editorial-split__index">CHAPTER ${col.number}</span>
                  </div>
                  <div class="editorial-split__content">
                    <div class="editorial-split__kicker">
                      <span>CHAPTER ${col.number}</span>
                      <span class="editorial-split__kicker-line"></span>
                      <span>${escapeHTML(col.editionNoteFa)}</span>
                    </div>
                    <h2 class="editorial-split__en">${escapeHTML(col.titleEn)}</h2>
                    <h3 class="editorial-split__fa">فصل «${escapeHTML(col.titleFa)}»</h3>
                    <p class="editorial-split__story">${escapeHTML(col.storyFa)}</p>
                    <p class="editorial-split__story" style="font-size:0.86rem; opacity:0.78;">${escapeHTML(col.storyExtendedFa[0])}</p>
                    <div class="editorial-split__footer">
                      <a href="#collection/${col.slug}" class="btn ${isDark ? 'btn--ghost-light' : 'btn--primary'}">
                        مشاهده‌ی ${toFaDigits(pieces.length)} شیء این فصل
                      </a>
                      <span style="font-size:0.8rem; opacity:0.7;">${escapeHTML(col.firingTempFa)}</span>
                    </div>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  /* --- 3. SINGLE COLLECTION STORY & PIECES DOSSIER --- */
  function renderCollectionDetail(slug) {
    const col = getCollection(slug) || DATA.collections[0];
    const colIndex = DATA.collections.findIndex((c) => c.slug === col.slug);
    const nextCol = DATA.collections[(colIndex + 1) % DATA.collections.length];
    const pieces = getPiecesByCollection(col.slug);

    return `
      <div class="page-offset">
        <div class="container">
          <nav class="breadcrumb" aria-label="مسیر صفحه">
            <a href="#home">صفحه نخست</a>
            <span>/</span>
            <a href="#collections">فصل‌ها و مجموعه‌ها</a>
            <span>/</span>
            <span>${escapeHTML(col.titleFa)}</span>
          </nav>

          <section class="collection-hero">
            <div class="collection-hero__media">
              <img src="${escapeHTML(col.coverImage)}" alt="${escapeHTML(col.titleFa)}" />
            </div>

            <div class="collection-hero__story-wrap">
              <div class="editorial-split__kicker">
                <span>CHAPTER ${col.number} / 04</span>
                <span class="editorial-split__kicker-line"></span>
                <span>${escapeHTML(col.yearFa)}</span>
              </div>
              <h1 class="editorial-split__en" style="margin-bottom:-6px;">${escapeHTML(col.titleEn)}</h1>
              <h2 class="fa-display" style="font-size:clamp(1.55rem, 2.7vw, 2.15rem); font-weight:700;">
                فصل «${escapeHTML(col.titleFa)}»
              </h2>
              <p style="font-family:var(--font-editorial); font-size:0.98rem; color:var(--ink-primary); line-height:1.9;">
                ${escapeHTML(col.storyFa)}
              </p>
              ${col.storyExtendedFa
                .map((p) => `<p style="font-size:0.9rem; color:var(--ink-secondary); line-height:1.95;">${escapeHTML(p)}</p>`)
                .join('')}

              <div class="dossier-table">
                <div class="dossier-row">
                  <span class="dossier-row__label">کالبد خاک</span>
                  <span class="dossier-row__val">${escapeHTML(col.clayFa)}</span>
                </div>
                <div class="dossier-row">
                  <span class="dossier-row__label">کیمیای لعاب</span>
                  <span class="dossier-row__val">${escapeHTML(col.glazeFa)}</span>
                </div>
                <div class="dossier-row">
                  <span class="dossier-row__label">دمای پخت نهایی</span>
                  <span class="dossier-row__val">${escapeHTML(col.firingTempFa)}</span>
                </div>
                <div class="dossier-row">
                  <span class="dossier-row__label">وضعیت تیراژ</span>
                  <span class="dossier-row__val">${escapeHTML(col.editionNoteFa)}</span>
                </div>
              </div>

              <div class="tag-row">
                ${col.tags.map((t) => `<span class="tag-pill">${escapeHTML(t)}</span>`).join('')}
              </div>
            </div>
          </section>

          <section style="padding-bottom:84px;">
            <div class="section-head section-head--ruled">
              <div>
                <span class="section-head__en" style="margin-bottom:4px;">OBJECTS IN THIS CHAPTER</span>
                <h2 class="fa-display" style="font-size:1.6rem; font-weight:700;">
                  اشیاء فصل «${escapeHTML(col.titleFa)}» (${toFaDigits(pieces.length)} اثر)
                </h2>
              </div>
              <a href="#archive" class="link-line">مرور آرشیو کامل اشیاء</a>
            </div>

            <div class="pieces-grid pieces-grid--3col">
              ${pieces.map((p) => renderPieceCard(p, { showStorySnippet: true })).join('')}
            </div>
          </section>

          <section style="border-top:1px solid var(--ink-primary); padding-block:38px 76px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:20px;">
            <div>
              <span class="en-display" style="font-size:0.7rem; color:var(--ink-muted); display:block; margin-bottom:4px; text-align:right;">NEXT CHAPTER</span>
              <strong class="fa-display" style="font-size:1.3rem;">فصل بعدی: «${escapeHTML(nextCol.titleFa)}» — <span class="en">${escapeHTML(nextCol.titleEn)}</span></strong>
            </div>
            <a href="#collection/${nextCol.slug}" class="btn btn--outline">ورود به فصل بعدی ←</a>
          </section>
        </div>
      </div>
    `;
  }

  /* --- 4. FULL ARCHIVE / CATALOG VIEW --- */
  function renderArchive() {
    const f = state.archive;
    let list = filterByChip(DATA.pieces, f.chip);

    if (f.collection !== 'all') {
      list = list.filter((p) => p.collectionSlug === f.collection);
    }
    if (f.category !== 'all') {
      list = list.filter((p) => p.category === f.category);
    }
    if (f.glaze !== 'all') {
      list = list.filter((p) => p.glazeFilter === f.glaze);
    }

    list = [...list];
    if (f.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (f.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (f.sort === 'ready-first') {
      list.sort((a, b) => (a.availability === 'ready' ? -1 : 1) - (b.availability === 'ready' ? -1 : 1));
    }

    const chips = [
      { id: 'all', label: 'همه' },
      { id: 'ready', label: 'آماده تحویل' },
      { id: 'one-of-a-kind', label: 'تک‌نسخه' },
      { id: 'customizable', label: 'ساخت به سفارش' }
    ];

    const gridClass = f.density === '2' ? 'pieces-grid pieces-grid--2col' : 'pieces-grid';

    return `
      <div class="page-offset">
        <div class="container" style="padding-bottom:96px;">
          <nav class="breadcrumb" aria-label="مسیر صفحه">
            <a href="#home">صفحه نخست</a>
            <span>/</span>
            <span>آرشیو اشیاء</span>
          </nav>

          <header class="archive-header">
            <span class="archive-header__en">FARDA ATELIER — OBJECT ARCHIVE</span>
            <h1 class="archive-header__title">آرشیو اشیاء آتلیه فردا</h1>
            <p class="section-head__desc" style="margin-inline:auto;">
              پالایش بر اساس فصل، گونه، پوسته‌ی لعاب و وضعیت موجودی. برای مطالعه‌ی روایت و ثبت سفارش بر هر اثر کلیک کنید.
            </p>
          </header>

          <div class="chip-bar chip-bar--centered" style="margin-bottom:26px;">
            ${chips
              .map((c) => {
                const count = filterByChip(DATA.pieces, c.id).length;
                return `
              <button
                type="button"
                class="chip ${f.chip === c.id ? 'is-active' : ''}"
                data-archive-chip="${c.id}"
              >
                <span class="chip__dot" aria-hidden="true"></span>
                <span>${escapeHTML(c.label)}</span>
                <span class="chip__count">${toFaDigits(count)}</span>
              </button>
            `;
              })
              .join('')}
          </div>

          <div class="archive-controls">
            <div class="filter-selects">
              <select class="select-box" id="filterCollection" aria-label="پالایش فصل">
                <option value="all" ${f.collection === 'all' ? 'selected' : ''}>همه فصل‌ها</option>
                ${DATA.collections
                  .map(
                    (c) =>
                      `<option value="${c.slug}" ${f.collection === c.slug ? 'selected' : ''}>فصل ${escapeHTML(c.titleFa)}</option>`
                  )
                  .join('')}
              </select>

              <select class="select-box" id="filterCategory" aria-label="پالایش گونه">
                <option value="all" ${f.category === 'all' ? 'selected' : ''}>همه گونه‌ها</option>
                ${DATA.categories
                  .map(
                    (cat) =>
                      `<option value="${cat.id}" ${f.category === cat.id ? 'selected' : ''}>${escapeHTML(cat.titleFa)}</option>`
                  )
                  .join('')}
              </select>

              <select class="select-box" id="filterGlaze" aria-label="پالایش پوسته‌ی لعاب">
                <option value="all" ${f.glaze === 'all' ? 'selected' : ''}>همه لعاب‌ها</option>
                <option value="ash-matte" ${f.glaze === 'ash-matte' ? 'selected' : ''}>لعاب مات خاکستر و سنگ</option>
                <option value="cream-speckle" ${f.glaze === 'cream-speckle' ? 'selected' : ''}>شیری و استخوانی نقطه‌دار</option>
                <option value="dark-oxide" ${f.glaze === 'dark-oxide' ? 'selected' : ''}>اکسید تیره و ذغالی</option>
                <option value="raw-ochre" ${f.glaze === 'raw-ochre' ? 'selected' : ''}>اخرا، ماسه‌ای و خاک خام</option>
              </select>

              <select class="select-box" id="filterSort" aria-label="چیدمان نمایش">
                <option value="curated" ${f.sort === 'curated' ? 'selected' : ''}>چیدمان آتلیه</option>
                <option value="ready-first" ${f.sort === 'ready-first' ? 'selected' : ''}>اولویت آثار آماده تحویل</option>
                <option value="price-asc" ${f.sort === 'price-asc' ? 'selected' : ''}>کمترین بها</option>
                <option value="price-desc" ${f.sort === 'price-desc' ? 'selected' : ''}>بیشترین بها</option>
              </select>
            </div>

            <div class="density-controls">
              <span class="result-count">${toFaDigits(list.length)} شیء در نمایش</span>
              <div class="density-toggle" role="group" aria-label="تغییر مقیاس شبکه">
                <button
                  type="button"
                  class="density-btn ${f.density === '2' ? 'is-active' : ''}"
                  data-density="2"
                  title="نمای گالری بزرگ (۲ ستونه)"
                  aria-label="نمای ۲ ستونه"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <rect x="1" y="1" width="6" height="14"></rect>
                    <rect x="9" y="1" width="6" height="14"></rect>
                  </svg>
                </button>
                <button
                  type="button"
                  class="density-btn ${f.density === '4' ? 'is-active' : ''}"
                  data-density="4"
                  title="نمای آرشیوی (۴ ستونه)"
                  aria-label="نمای ۴ ستونه"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <rect x="1" y="1" width="3" height="6"></rect>
                    <rect x="5" y="1" width="3" height="6"></rect>
                    <rect x="9" y="1" width="3" height="6"></rect>
                    <rect x="13" y="1" width="2" height="6"></rect>
                    <rect x="1" y="9" width="3" height="6"></rect>
                    <rect x="5" y="9" width="3" height="6"></rect>
                    <rect x="9" y="9" width="3" height="6"></rect>
                    <rect x="13" y="9" width="2" height="6"></rect>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          ${
            list.length > 0
              ? `<div class="${gridClass}">${list.map((p) => renderPieceCard(p, { showStorySnippet: f.density === '2' })).join('')}</div>`
              : `
                <div class="empty-box" style="border:1px solid var(--border-light); background:var(--bg-white);">
                  <h3 class="empty-box__title">شیئی با این مشخصات در آرشیو یافت نشد</h3>
                  <p class="empty-box__desc">می‌توانید پالایش‌ها را بازنشانی کنید تا همه‌ی اشیاء آرشیو دوباره نمایش داده شوند.</p>
                  <button type="button" class="btn btn--outline" id="resetFiltersBtn">بازنشانی پالایش‌ها</button>
                </div>
              `
          }
        </div>
      </div>
    `;
  }

  /* --- 5. SINGLE ART PIECE DETAIL & ORDER VIEW --- */
  function renderPieceDetail(pieceId) {
    const piece = getPiece(pieceId) || DATA.pieces[0];
    const col = getCollection(piece.collectionSlug);
    const activeIndex = Math.min(state.pieceGalleryIndex, piece.images.length - 1);
    const activeImg = piece.images[activeIndex] || piece.images[0];
    const cartEntry = getCartItem(piece.id);
    const isWished = state.wishlist.includes(piece.id);
    const related = DATA.pieces.filter((p) => p.collectionSlug === piece.collectionSlug && p.id !== piece.id);

    const purchaseActionHTML = cartEntry
      ? `
        <div class="inline-stepper">
          <button type="button" class="inline-stepper__btn" data-cart-delta="${piece.id}:1" aria-label="افزایش تعداد">+</button>
          <span class="inline-stepper__val">${toFaDigits(cartEntry.qty)}</span>
          <button type="button" class="inline-stepper__btn" data-cart-delta="${piece.id}:-1" aria-label="کاهش تعداد">−</button>
        </div>
      `
      : `
        <button type="button" class="btn btn--primary btn--full" style="height:52px;" data-cart-delta="${piece.id}:1">
          + افزودن به فهرست سفارش
        </button>
      `;

    return `
      <div class="page-offset">
        <div class="container">
          <nav class="breadcrumb" aria-label="مسیر صفحه">
            <a href="#home">صفحه نخست</a>
            <span>/</span>
            <a href="#collection/${col.slug}">فصل ${escapeHTML(col.titleFa)}</a>
            <span>/</span>
            <span>${escapeHTML(piece.titleFa)}</span>
          </nav>

          <section class="piece-detail">
            <!-- Right Column: Studio Gallery -->
            <div class="piece-gallery">
              <div class="piece-gallery__thumbs">
                ${piece.images
                  .map(
                    (img, i) => `
                  <button
                    type="button"
                    class="gallery-thumb ${i === activeIndex ? 'is-active' : ''}"
                    data-piece-img="${i}"
                    aria-label="نمای ${toFaDigits(i + 1)}"
                  >
                    <img src="${escapeHTML(img.src)}" alt="${escapeHTML(img.alt)}" />
                  </button>
                `
                  )
                  .join('')}
              </div>

              <div class="piece-gallery__stage" data-lightbox-src="${escapeHTML(activeImg.src)}" title="کلیک برای بزرگ‌نمایی">
                <div class="piece-card__badges">
                  <span class="status-tag ${piece.availability === 'made-to-order' ? 'status-tag--order' : ''}">
                    ${escapeHTML(piece.availabilityLabelFa)}
                  </span>
                  ${piece.isOneOfAKind ? '<span class="status-tag status-tag--subtle">تک‌نسخه</span>' : ''}
                </div>

                <img
                  src="${escapeHTML(activeImg.src)}"
                  alt="${escapeHTML(activeImg.alt || piece.titleFa)}"
                  style="object-position:${activeImg.focus || 'center center'};"
                />

                <span class="piece-gallery__zoom-hint" aria-hidden="true">نمای نزدیک</span>

                ${
                  piece.images.length > 1
                    ? `
                  <div class="gallery-dots" aria-hidden="true">
                    ${piece.images
                      .map((_, i) => `<span class="gallery-dot ${i === activeIndex ? 'is-active' : ''}"></span>`)
                      .join('')}
                  </div>
                `
                    : ''
                }
              </div>
            </div>

            <!-- Left Column: Framed Atelier Dossier & Inline Order Controls -->
            <div class="piece-info">
              <div class="piece-info__top">
                <span class="piece-sku-label">شناسه در آرشیو آتلیه: <span>${escapeHTML(piece.sku)}</span></span>
                <button type="button" class="share-btn" id="sharePieceBtn">کپی لینک اثر</button>
              </div>

              <div>
                <span class="piece-info__en">${escapeHTML(piece.titleEn)}</span>
                <h1 class="piece-info__title">${escapeHTML(piece.titleFa)}</h1>
              </div>

              <a href="#collection/${col.slug}" class="piece-info__col-link">
                از فصل «${escapeHTML(col.titleFa)}» (${escapeHTML(col.titleEn)}) ←
              </a>

              <div class="piece-info__price-row">
                <div class="piece-price-big">${formatPrice(piece.price)}<span>تومان</span></div>
                <span class="piece-availability">${escapeHTML(piece.leadTimeFa)}</span>
              </div>

              <p style="font-size:0.86rem; color:var(--ink-secondary);">${escapeHTML(piece.shortNoteFa)}</p>

              <div class="purchase-bar">
                ${purchaseActionHTML}
                <button
                  type="button"
                  class="wishlist-square ${isWished ? 'is-wished' : ''}"
                  data-wish-toggle="${piece.id}"
                  aria-label="افزودن به برگزیده‌ها"
                >
                  ${heartIconSVG(isWished)}
                </button>
              </div>

              <ul class="collector-pledge" aria-label="تضمین‌های کلکسیونی آتلیه فردا">
                <li>
                  <span class="collector-pledge__mark" aria-hidden="true"></span>
                  <span>شماره‌گذاری و امضای دستی آتلیه در کف اثر</span>
                </li>
                <li>
                  <span class="collector-pledge__mark" aria-hidden="true"></span>
                  <span>عرضه با کارت شناسنامه و روایت اختصاصی قطعه</span>
                </li>
                <li>
                  <span class="collector-pledge__mark" aria-hidden="true"></span>
                  <span>بسته‌بندی گالری ضدضربه و ضمانت سلامت تحویل</span>
                </li>
              </ul>

              ${
                cartEntry
                  ? `
                <div class="post-add-bar">
                  <span>این اثر در فهرست سفارش شما ثبت شد.</span>
                  <a href="#cart">مشاهده فهرست و تسویه ←</a>
                </div>
              `
                  : ''
              }

              <div class="accordions">
                <div class="accordion-item">
                  <button type="button" class="accordion-trigger" data-accordion-toggle aria-expanded="true">
                    <span>روایت این شیء</span>
                    <span class="accordion-trigger__sign">−</span>
                  </button>
                  <div class="accordion-panel">
                    <p>${escapeHTML(piece.storyFa)}</p>
                  </div>
                </div>

                <div class="accordion-item">
                  <button type="button" class="accordion-trigger" data-accordion-toggle aria-expanded="false">
                    <span>شناسنامه فنی، خاک و ابعاد</span>
                    <span class="accordion-trigger__sign">+</span>
                  </button>
                  <div class="accordion-panel" hidden>
                    <ul class="specs-list">
                      <li><span>کالبد خاک</span><strong>${escapeHTML(piece.clayFa)}</strong></li>
                      <li><span>پوسته‌ی لعاب</span><strong>${escapeHTML(piece.glazeLabelFa)}</strong></li>
                      <li><span>دمای پخت کوره</span><strong>${escapeHTML(piece.firingTempFa)}</strong></li>
                      <li><span>ابعاد تقریبی</span><strong>${escapeHTML(piece.dimensionsFa)}</strong></li>
                      <li><span>وزن تقریبی</span><strong>${escapeHTML(piece.weightFa)}</strong></li>
                      <li><span>کاربری و ایمنی</span><strong>${escapeHTML(piece.foodSafeFa)}</strong></li>
                    </ul>
                  </div>
                </div>

                <div class="accordion-item">
                  <button type="button" class="accordion-trigger" data-accordion-toggle aria-expanded="false">
                    <span>آیین نگهداری از سرامیک</span>
                    <span class="accordion-trigger__sign">+</span>
                  </button>
                  <div class="accordion-panel" hidden>
                    <p>${escapeHTML(piece.careFa)}</p>
                  </div>
                </div>

                <div class="accordion-item">
                  <button type="button" class="accordion-trigger" data-accordion-toggle aria-expanded="false">
                    <span>بسته‌بندی گالری و ارسال ایمن</span>
                    <span class="accordion-trigger__sign">+</span>
                  </button>
                  <div class="accordion-panel" hidden>
                    <p>
                      تمامی آثار آتلیه فردا در بسته‌بندی دو لایه ضدضربه به همراه کارت شناسنامه و روایت دست‌نویس اثر عرضه می‌شوند. سلامت فیزیکی شیء تا لحظه‌ی تحویل در تمام ایران توسط آتلیه تضمین می‌شود.
                    </p>
                  </div>
                </div>
              </div>

              <div class="trust-links">
                <button type="button" data-info-modal="shipping">پروتکل ارسال</button>
                <button type="button" data-info-modal="returns">ضمانت سلامت تحویل</button>
                <button type="button" data-info-modal="care">آیین نگهداری</button>
              </div>
            </div>
          </section>

          ${
            related.length > 0
              ? `
            <section class="section section--tight section--bordered">
              <div class="section-head section-head--ruled">
                <div>
                  <span class="section-head__en" style="margin-bottom:4px;">FROM THE SAME CHAPTER</span>
                  <h2 class="fa-display" style="font-size:1.5rem; font-weight:700;">دیگر اشیاء فصل «${escapeHTML(col.titleFa)}»</h2>
                </div>
                <a href="#collection/${col.slug}" class="link-line">مطالعه‌ی کامل فصل</a>
              </div>
              <div class="pieces-grid pieces-grid--3col">
                ${related.map((p) => renderPieceCard(p)).join('')}
              </div>
            </section>
          `
              : ''
          }
        </div>
      </div>
    `;
  }

  /* --- 6. ATELIER MANIFESTO VIEW --- */
  function renderStory() {
    const a = DATA.brand.atelier;
    return `
      <div class="page-offset">
        <div class="container">
          <nav class="breadcrumb">
            <a href="#home">صفحه نخست</a>
            <span>/</span>
            <span>بیانیه آتلیه فردا</span>
          </nav>

          <header class="archive-header">
            <span class="archive-header__en">ATELIER MANIFESTO — FARDA ATELIER</span>
            <h1 class="archive-header__title">بیانیه‌ی آتلیه فردا</h1>
            <p class="section-head__desc" style="margin-inline:auto;">
              ${escapeHTML(DATA.brand.manifestoFa)}
            </p>
          </header>

          <div class="atelier-grid" style="padding-block:28px 72px;">
            <div class="atelier-media">
              <div class="atelier-media__frame">
                <img src="${escapeHTML(a.image)}" alt="آتلیه فردا" />
              </div>
              <div class="atelier-media__caption">
                <span>${escapeHTML(DATA.brand.studioAddressFa)}</span>
              </div>
            </div>

            <div class="atelier-copy">
              <blockquote class="atelier-quote">${escapeHTML(a.quoteFa)}</blockquote>
              ${a.paragraphsFa.map((p) => `<p class="atelier-text">${escapeHTML(p)}</p>`).join('')}
              <p class="atelier-text">
                نام «فردا» برای ما ایستگاهی است میان امروز و آنچه در سکوت کوره دگرگون می‌شود؛ جایی که خاک خامِ نرم، پس از بیست‌وچهار ساعت آتش، به حجمی ماندگار بدل می‌گردد. هر قطعه با شماره‌ی ثبت و شناسنامه‌ی آتلیه روانه‌ی خانه‌ی شما می‌شود.
              </p>
              <div style="display:flex; gap:14px; flex-wrap:wrap; margin-top:8px;">
                <a href="#collections" class="btn btn--primary">مرور فصل‌های آتلیه</a>
                <a href="#archive" class="btn btn--outline">آرشیو کامل اشیاء</a>
              </div>
            </div>
          </div>
        </div>

        <section class="kiln-ribbon" style="margin-bottom:0;">
          <div class="container">
            <div class="kiln-ribbon__grid">
              ${a.steps
                .map(
                  (s) => `
                <div class="kiln-cell">
                  <div class="kiln-cell__top">
                    <span class="kiln-cell__num">${escapeHTML(s.num)}</span>
                    <span class="kiln-cell__en">${escapeHTML(s.titleEn)}</span>
                  </div>
                  <h3 class="kiln-cell__title">${escapeHTML(s.titleFa)}</h3>
                  <p class="kiln-cell__desc">${escapeHTML(s.descFa)}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </section>
      </div>
    `;
  }

  /* --- JOURNAL PLACEHOLDER VIEW (مجله فردا) --- */
  function renderJournal() {
    return `
      <div class="page-offset">
        <div class="container">
          <nav class="breadcrumb">
            <a href="#home">صفحه نخست</a>
            <span>/</span>
            <span>مجلهٔ فردا</span>
          </nav>

          <header class="archive-header" style="padding-block:64px 88px;">
            <span class="archive-header__en">FARDA JOURNAL — COMING SOON</span>
            <h1 class="archive-header__title">مجلهٔ فردا</h1>
            <p class="section-head__desc" style="margin-inline:auto; max-width:520px;">
              این بخش به‌زودی میزبان یادداشت‌های پژوهشی دربارهٔ خاک، کیمیای لعاب‌های معدنی، گفتگو با سفالگران و گزارش گشایش کوره‌های آتلیه خواهد بود.
            </p>
            <div style="margin-top:28px; display:flex; justify-content:center; gap:14px; flex-wrap:wrap;">
              <a href="#archive" class="btn btn--primary">مرور آثار ما</a>
              <a href="#story" class="btn btn--outline">خواندن داستان ما</a>
            </div>
          </header>
        </div>
      </div>
    `;
  }

  /* --- 7. ORDER LIST / CART VIEW --- */
  function renderCart() {
    const totals = getCartTotals();

    if (state.cart.length === 0) {
      return `
        <div class="page-offset">
          <div class="container" style="padding-bottom:96px;">
            <nav class="breadcrumb">
              <a href="#home">صفحه نخست</a>
              <span>/</span>
              <span>فهرست سفارش</span>
            </nav>

            <div class="cart-box empty-box" style="max-width:760px; margin-inline:auto;">
              <span class="en-display" style="font-size:0.72rem; color:var(--ink-muted);">ORDER LIST IS EMPTY</span>
              <h1 class="empty-box__title">فهرست سفارش شما در حال حاضر خالی است.</h1>
              <p class="empty-box__desc">
                فصل‌ها و آرشیو آتلیه فردا را مرور کنید و اشیاء مورد نظرتان را به فهرست سفارش بیفزایید.
              </p>
              <div style="display:flex; gap:12px; flex-wrap:wrap; justify-content:center;">
                <a href="#archive" class="btn btn--primary">ورود به آرشیو اشیاء</a>
                <a href="#collections" class="btn btn--outline">مطالعه‌ی فصل‌ها</a>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    const itemsHTML = state.cart
      .map((entry) => {
        const piece = getPiece(entry.pieceId);
        if (!piece) return '';
        const col = getCollection(piece.collectionSlug);
        return `
          <div class="cart-item">
            <a href="#piece/${piece.id}">
              <img src="${escapeHTML(piece.images[0].src)}" alt="${escapeHTML(piece.titleFa)}" class="cart-item__img" />
            </a>
            <div>
              <a href="#piece/${piece.id}" class="cart-item__title">${escapeHTML(piece.titleFa)}</a>
              <div class="cart-item__meta">
                کد ${escapeHTML(piece.sku)} &nbsp;·&nbsp; فصل ${escapeHTML(col ? col.titleFa : '')} &nbsp;·&nbsp; ${escapeHTML(piece.availabilityLabelFa)}
              </div>
              <div class="cart-item__controls">
                <div class="mini-stepper">
                  <button type="button" data-cart-delta="${piece.id}:1" aria-label="افزایش">+</button>
                  <span>${toFaDigits(entry.qty)}</span>
                  <button type="button" data-cart-delta="${piece.id}:-1" aria-label="کاهش">−</button>
                </div>
                <button type="button" class="remove-btn" data-cart-remove="${piece.id}">حذف از فهرست</button>
              </div>
            </div>
            <div class="cart-item__total">${formatPrice(piece.price * entry.qty)} تومان</div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="page-offset">
        <div class="container">
          <nav class="breadcrumb">
            <a href="#home">صفحه نخست</a>
            <span>/</span>
            <span>فهرست سفارش</span>
          </nav>

          <div style="margin-bottom:26px; padding-bottom:16px; border-bottom:1px solid var(--border-light);">
            <span class="en-display" style="font-size:0.72rem; color:var(--ink-muted); display:block; margin-bottom:4px; text-align:right;">ATELIER ORDER LIST</span>
            <h1 class="fa-display" style="font-size:clamp(1.65rem, 2.7vw, 2.25rem); font-weight:700;">
              فهرست سفارش شما (${toFaDigits(getCartCount())} شیء)
            </h1>
          </div>

          <div class="cart-layout">
            <div style="display:flex; flex-direction:column; gap:18px;">
              <div class="cart-box">
                ${itemsHTML}
              </div>

              <div style="border:1px solid var(--border-light); background:var(--bg-white); padding:18px 20px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:14px;">
                <label style="display:flex; align-items:center; gap:10px; cursor:pointer; font-size:0.86rem; font-weight:600;">
                  <input type="checkbox" id="giftWrapToggle" ${state.giftWrap ? 'checked' : ''} style="accent-color:var(--glaze-burgundy); width:16px; height:16px;" />
                  <span>بسته‌بندی هدیه‌ی آتلیه همراه با کارت دست‌نویس روایت شیء (رایگان)</span>
                </label>
                <span style="font-size:0.76rem; color:var(--ink-muted);">امکان ثبت یادداشت در گام بعد</span>
              </div>

              <div style="border:1px solid var(--border-light); background:var(--bg-white); padding:18px 20px;">
                <label for="discountInput" class="field-label">کد اختصاصی همراهان آتلیه (برای تست: <span class="en">FARDA10</span>)</label>
                <div class="discount-row">
                  <input
                    type="text"
                    id="discountInput"
                    class="field-input en"
                    value="${escapeHTML(state.discountCode)}"
                    placeholder="FARDA10"
                  />
                  <button type="button" class="btn btn--outline btn--sm" id="applyDiscountBtn">اعمال کد</button>
                  ${
                    state.discountCode
                      ? '<button type="button" class="btn btn--sm" style="border-color:var(--border-medium);" id="clearDiscountBtn">حذف</button>'
                      : ''
                  }
                </div>
                ${
                  totals.discountMeta
                    ? `<p style="font-size:0.8rem; color:var(--accent-sage); margin-top:8px; font-weight:600;">✓ ${escapeHTML(totals.discountMeta.labelFa)} اعمال شد.</p>`
                    : ''
                }
              </div>
            </div>

            <aside class="cart-summary-panel">
              <h2 class="fa-display" style="font-size:1.12rem; font-weight:700;">نحوه‌ی تحویل و خلاصه‌ی سفارش</h2>

              <div style="display:flex; flex-direction:column; gap:10px;">
                ${DATA.shippingMethods
                  .map(
                    (m) => `
                  <label class="shipping-option ${state.shippingId === m.id ? 'is-selected' : ''}">
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="${m.id}"
                      ${state.shippingId === m.id ? 'checked' : ''}
                    />
                    <div style="flex:1;">
                      <span class="shipping-option__title">${escapeHTML(m.titleFa)}</span>
                      <span class="shipping-option__meta">
                        ${escapeHTML(m.etaFa)} ·
                        ${m.price === 0 ? 'رایگان' : `${formatPrice(m.price)} تومان`}
                      </span>
                    </div>
                  </label>
                `
                  )
                  .join('')}
              </div>

              <div class="summary-lines">
                <div class="summary-line">
                  <span>جمع بهای آثار</span>
                  <span>${formatPrice(totals.subtotal)} تومان</span>
                </div>
                ${
                  totals.discountAmount > 0
                    ? `
                  <div class="summary-line" style="color:var(--accent-sage); font-weight:600;">
                    <span>تخفیف (${escapeHTML(state.discountCode)})</span>
                    <span>− ${formatPrice(totals.discountAmount)} تومان</span>
                  </div>
                `
                    : ''
                }
                <div class="summary-line">
                  <span>بسته‌بندی گالری و ارسال</span>
                  <span>${totals.isFreeShipping ? 'رایگان' : `${formatPrice(totals.shippingCost)} تومان`}</span>
                </div>
                <div class="summary-line summary-line--total">
                  <span>مبلغ نهایی</span>
                  <span>${formatPrice(totals.total)} تومان</span>
                </div>
              </div>

              <a href="#checkout" class="btn btn--primary btn--full">ادامه و ثبت نشانی تحویل ←</a>
              <a href="#archive" class="btn btn--outline btn--full btn--sm">بازگشت به آرشیو اشیاء</a>
            </aside>
          </div>
        </div>
      </div>
    `;
  }

  /* --- 8. CHECKOUT VIEW --- */
  function renderCheckout() {
    if (state.cart.length === 0) {
      return renderCart();
    }

    const totals = getCartTotals();

    return `
      <div class="page-offset">
        <div class="container">
          <nav class="breadcrumb">
            <a href="#home">صفحه نخست</a>
            <span>/</span>
            <a href="#cart">فهرست سفارش</a>
            <span>/</span>
            <span>تکمیل و پرداخت</span>
          </nav>

          <div style="margin-bottom:26px; padding-bottom:16px; border-bottom:1px solid var(--ink-primary);">
            <span class="en-display" style="font-size:0.72rem; color:var(--ink-muted); display:block; margin-bottom:4px; text-align:right;">CHECKOUT & DELIVERY</span>
            <h1 class="fa-display" style="font-size:clamp(1.65rem, 2.7vw, 2.2rem); font-weight:700;">تکمیل نشانی تحویل و ثبت نهایی</h1>
          </div>

          <form id="checkoutForm" class="cart-layout">
            <div class="cart-box" style="display:flex; flex-direction:column; gap:24px;">
              <div>
                <h2 class="fa-display" style="font-size:1.08rem; font-weight:700; margin-bottom:16px;">۱. مشخصات تحویل‌گیرنده</h2>
                <div class="form-grid">
                  <div>
                    <label class="field-label" for="coName">نام و نام خانوادگی *</label>
                    <input type="text" id="coName" name="fullName" class="field-input" required placeholder="مثلاً: سارا محمدی" />
                  </div>
                  <div>
                    <label class="field-label" for="coPhone">شماره همراه *</label>
                    <input type="tel" id="coPhone" name="phone" class="field-input en" required placeholder="09123456789" />
                  </div>
                  <div>
                    <label class="field-label" for="coEmail">نشانی ایمیل (برای نسخه‌ی دیجیتال رسید)</label>
                    <input type="email" id="coEmail" name="email" class="field-input en" placeholder="name@example.com" />
                  </div>
                  <div>
                    <label class="field-label" for="coCity">استان و شهر *</label>
                    <input type="text" id="coCity" name="city" class="field-input" required placeholder="مثلاً: تهران، تهران" />
                  </div>
                  <div class="form-grid__full">
                    <label class="field-label" for="coAddress">نشانی کامل پستی *</label>
                    <textarea id="coAddress" name="address" rows="3" class="field-textarea" required placeholder="خیابان، کوچه، پلاک، واحد..."></textarea>
                  </div>
                  <div>
                    <label class="field-label" for="coPostal">کد پستی ۱۰ رقمی *</label>
                    <input type="text" id="coPostal" name="postalCode" class="field-input en" required placeholder="1965412345" />
                  </div>
                  <div>
                    <label class="field-label" for="coNote">یادداشت تحویل یا متن کارت هدیه</label>
                    <input type="text" id="coNote" name="note" class="field-input" placeholder="زمان مناسب تحویل یا متن دلخواه کارت..." />
                  </div>
                </div>
              </div>

              <div style="border-top:1px solid var(--ink-primary); padding-top:20px;">
                <h2 class="fa-display" style="font-size:1.08rem; font-weight:700; margin-bottom:14px;">۲. روش پرداخت</h2>
                <div style="display:flex; flex-direction:column; gap:10px;">
                  <label class="shipping-option is-selected">
                    <input type="radio" name="paymentMethod" value="gateway" checked />
                    <div>
                      <span class="shipping-option__title">پرداخت آنلاین از طریق درگاه بانکی (زرین‌پال / شاپرک)</span>
                      <span class="shipping-option__meta">آماده اتصال به درگاه پرداخت — در نسخه پیش‌نمایش، رسید و کد پیگیری بلافاصله صادر می‌شود.</span>
                    </div>
                  </label>
                  <label class="shipping-option">
                    <input type="radio" name="paymentMethod" value="transfer" />
                    <div>
                      <span class="shipping-option__title">انتقال بانکی مستقیم و هماهنگی با آتلیه فردا</span>
                      <span class="shipping-option__meta">اطلاعات واریز پس از ثبت سفارش در رسید نهایی درج می‌گردد.</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <aside class="cart-summary-panel">
              <h2 class="fa-display" style="font-size:1.08rem; font-weight:700;">خلاصه‌ی نهایی سفارش</h2>

              <div style="display:flex; flex-direction:column; gap:12px;">
                ${state.cart
                  .map((entry) => {
                    const p = getPiece(entry.pieceId);
                    if (!p) return '';
                    return `
                      <div style="display:flex; justify-content:space-between; gap:12px; font-size:0.84rem; align-items:center;">
                        <div style="display:flex; align-items:center; gap:10px;">
                          <img src="${escapeHTML(p.images[0].src)}" alt="${escapeHTML(p.titleFa)}" style="width:44px; height:56px; object-fit:cover; border:1px solid var(--border-light);" />
                          <div>
                            <strong style="display:block;">${escapeHTML(p.titleFa)}</strong>
                            <span style="color:var(--ink-muted);">تعداد: ${toFaDigits(entry.qty)}</span>
                          </div>
                        </div>
                        <span style="white-space:nowrap;">${formatPrice(p.price * entry.qty)} تومان</span>
                      </div>
                    `;
                  })
                  .join('')}
              </div>

              <div class="summary-lines">
                <div class="summary-line">
                  <span>نحوه‌ی تحویل</span>
                  <span style="max-width:58%; text-align:left;">${escapeHTML(totals.shipping.titleFa.split('(')[0])}</span>
                </div>
                ${
                  state.giftWrap
                    ? `<div class="summary-line"><span>بسته‌بندی هدیه و کارت روایت</span><span>رایگان ✓</span></div>`
                    : ''
                }
                <div class="summary-line">
                  <span>جمع آثار</span>
                  <span>${formatPrice(totals.subtotal)} تومان</span>
                </div>
                ${
                  totals.discountAmount > 0
                    ? `<div class="summary-line" style="color:var(--accent-sage); font-weight:600;"><span>تخفیف</span><span>− ${formatPrice(totals.discountAmount)} تومان</span></div>`
                    : ''
                }
                <div class="summary-line">
                  <span>ارسال</span>
                  <span>${totals.isFreeShipping ? 'رایگان' : `${formatPrice(totals.shippingCost)} تومان`}</span>
                </div>
                <div class="summary-line summary-line--total">
                  <span>مبلغ نهایی</span>
                  <span>${formatPrice(totals.total)} تومان</span>
                </div>
              </div>

              <button type="submit" class="btn btn--primary btn--full">ثبت نهایی و صدور رسید آتلیه</button>
              <a href="#cart" class="btn btn--outline btn--full btn--sm">بازگشت به فهرست سفارش</a>
            </aside>
          </form>
        </div>
      </div>
    `;
  }

  /* --- 9. ORDER CONFIRMATION RECEIPT --- */
  function renderReceipt(orderId) {
    const order = state.orders.find((o) => o.id === orderId) || state.orders[0];
    if (!order) {
      return `
        <div class="page-offset">
          <div class="container">
            <div class="empty-box">
              <h1 class="empty-box__title">رسید سفارشی یافت نشد</h1>
              <a href="#home" class="btn btn--primary">بازگشت به صفحه نخست</a>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="page-offset">
        <div class="container">
          <div class="receipt-card">
            <div class="receipt-seal">
              ${VESSEL_EMBLEM_SVG}
              <span class="receipt-code">ATELIER CERTIFICATE #${escapeHTML(order.id)}</span>
            </div>
            <h1 class="fa-display" style="font-size:1.7rem; font-weight:700; margin-bottom:10px;">
              سفارش شما با موفقیت در آتلیه فردا ثبت شد
            </h1>
            <p style="font-size:0.9rem; color:var(--ink-secondary); margin-bottom:24px;">
              سپاس از انتخاب شما، ${escapeHTML(order.customer.fullName)} گرامی. آتلیه فردا برای هماهنگی نهایی بسته‌بندی و تحویل با شماره <span class="en">${escapeHTML(order.customer.phone)}</span> تماس خواهد گرفت.
            </p>

            <div class="dossier-table" style="margin-bottom:26px;">
              <div class="dossier-row">
                <span class="dossier-row__label">تاریخ ثبت</span>
                <span class="dossier-row__val">${escapeHTML(order.dateFa)}</span>
              </div>
              <div class="dossier-row">
                <span class="dossier-row__label">نحوه‌ی تحویل</span>
                <span class="dossier-row__val">${escapeHTML(order.shippingTitle)}</span>
              </div>
              <div class="dossier-row">
                <span class="dossier-row__label">نشانی تحویل</span>
                <span class="dossier-row__val">${escapeHTML(order.customer.city)} — ${escapeHTML(order.customer.address)}</span>
              </div>
              <div class="dossier-row">
                <span class="dossier-row__label">روش پرداخت</span>
                <span class="dossier-row__val">${order.paymentMethod === 'gateway' ? 'درگاه آنلاین (تأییدشده — نسخه پیش‌نمایش)' : 'انتقال بانکی مستقیم با آتلیه'}</span>
              </div>
              ${
                order.giftWrap
                  ? `<div class="dossier-row"><span class="dossier-row__label">بسته‌بندی هدیه</span><span class="dossier-row__val">فعال همراه با کارت روایت شیء</span></div>`
                  : ''
              }
            </div>

            <h2 class="fa-display" style="font-size:1.05rem; font-weight:700; margin-bottom:12px;">اشیاء ثبت‌شده</h2>
            <div style="border:1px solid var(--ink-primary); padding:16px 20px; margin-bottom:24px; background:var(--bg-canvas);">
              ${order.items
                .map(
                  (item) => `
                <div style="display:flex; justify-content:space-between; padding-block:8px; border-bottom:1px solid var(--border-light); font-size:0.86rem;">
                  <span>${escapeHTML(item.titleFa)} (<span class="en">${escapeHTML(item.sku)}</span>) × ${toFaDigits(item.qty)}</span>
                  <strong>${formatPrice(item.price * item.qty)} تومان</strong>
                </div>
              `
                )
                .join('')}
              <div style="display:flex; justify-content:space-between; padding-top:14px; font-size:1.04rem; font-weight:700;">
                <span>جمع کل</span>
                <span>${formatPrice(order.total)} تومان</span>
              </div>
            </div>

            <div class="no-print" style="display:flex; gap:12px; flex-wrap:wrap;">
              <button type="button" class="btn btn--primary" onclick="window.print()">چاپ یا ذخیره‌ی PDF رسید</button>
              <a href="#home" class="btn btn--outline">بازگشت به آتلیه فردا</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     DRAWERS & SEARCH RENDERERS
     ======================================================================== */
  function renderCartDrawer() {
    const body = document.getElementById('cartDrawerBody');
    const foot = document.getElementById('cartDrawerFoot');
    const totals = getCartTotals();

    if (state.cart.length === 0) {
      body.innerHTML = `
        <div class="empty-box" style="padding:48px 12px;">
          <p class="empty-box__desc">فهرست سفارش شما خالی است.</p>
          <a href="#archive" class="btn btn--outline btn--sm" data-close-overlays>ورود به آرشیو اشیاء</a>
        </div>
      `;
      foot.innerHTML = '';
      return;
    }

    body.innerHTML = state.cart
      .map((entry) => {
        const p = getPiece(entry.pieceId);
        if (!p) return '';
        return `
          <div style="display:grid; grid-template-columns:68px 1fr; gap:14px; padding-block:14px; border-bottom:1px solid var(--border-light); align-items:center;">
            <a href="#piece/${p.id}" data-close-overlays>
              <img src="${escapeHTML(p.images[0].src)}" alt="${escapeHTML(p.titleFa)}" style="width:68px; aspect-ratio:3/4; object-fit:cover; border:1px solid var(--border-light);" />
            </a>
            <div>
              <a href="#piece/${p.id}" data-close-overlays style="font-weight:700; font-size:0.88rem; display:block; margin-bottom:2px;">
                ${escapeHTML(p.titleFa)}
              </a>
              <div style="font-size:0.8rem; color:var(--ink-muted); margin-bottom:8px;">
                ${formatPrice(p.price)} تومان
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <div class="mini-stepper">
                  <button type="button" data-cart-delta="${p.id}:1">+</button>
                  <span>${toFaDigits(entry.qty)}</span>
                  <button type="button" data-cart-delta="${p.id}:-1">−</button>
                </div>
                <button type="button" class="remove-btn" data-cart-remove="${p.id}">حذف</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    foot.innerHTML = `
      <div style="display:flex; justify-content:space-between; font-weight:700; font-size:0.94rem;">
        <span>جمع آثار</span>
        <span>${formatPrice(totals.subtotal)} تومان</span>
      </div>
      <a href="#checkout" class="btn btn--primary btn--full" data-close-overlays>ثبت نشانی و تسویه</a>
      <a href="#cart" class="btn btn--outline btn--full btn--sm" data-close-overlays>مشاهده‌ی کامل فهرست سفارش</a>
    `;
  }

  function renderWishlistDrawer() {
    const body = document.getElementById('wishlistDrawerBody');
    if (state.wishlist.length === 0) {
      body.innerHTML = `
        <div class="empty-box" style="padding:48px 12px;">
          <p class="empty-box__desc">هنوز اثری را برنگزیده‌اید. با علامت قلب کنار هر اثر می‌توانید آن را اینجا نگه دارید.</p>
        </div>
      `;
      return;
    }

    body.innerHTML = state.wishlist
      .map((id) => {
        const p = getPiece(id);
        if (!p) return '';
        return `
          <div style="display:grid; grid-template-columns:68px 1fr; gap:14px; padding-block:14px; border-bottom:1px solid var(--border-light); align-items:center;">
            <a href="#piece/${p.id}" data-close-overlays>
              <img src="${escapeHTML(p.images[0].src)}" alt="${escapeHTML(p.titleFa)}" style="width:68px; aspect-ratio:3/4; object-fit:cover; border:1px solid var(--border-light);" />
            </a>
            <div>
              <a href="#piece/${p.id}" data-close-overlays style="font-weight:700; font-size:0.88rem; display:block;">${escapeHTML(p.titleFa)}</a>
              <span style="font-size:0.8rem; color:var(--ink-muted); display:block; margin-bottom:8px;">${formatPrice(p.price)} تومان</span>
              <div style="display:flex; gap:10px; align-items:center;">
                <button type="button" class="btn btn--primary btn--sm" style="padding:6px 12px; font-size:0.76rem;" data-cart-delta="${p.id}:1">+ افزودن به سفارش</button>
                <button type="button" class="remove-btn" data-wish-toggle="${p.id}">حذف</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderSearchResults(query) {
    const container = document.getElementById('searchResults');
    const clearBtn = document.getElementById('searchClearBtn');
    const q = (query || '').trim().toLowerCase();

    if (clearBtn) {
      clearBtn.classList.toggle('is-hidden', q.length === 0);
    }

    if (!q) {
      container.classList.add('is-empty');
      container.innerHTML = '';
      return;
    }

    container.classList.remove('is-empty');
    const matches = DATA.pieces.filter((p) => {
      const col = getCollection(p.collectionSlug);
      const haystack = [
        p.titleFa,
        p.titleEn,
        p.sku,
        p.glazeLabelFa,
        p.clayFa,
        p.categoryLabelFa,
        col ? col.titleFa : '',
        col ? col.titleEn : ''
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (matches.length === 0) {
      container.innerHTML = `<p style="color:rgba(214,189,168,0.72); font-size:0.82rem; padding:4px 2px;">شیئی مطابق با «${escapeHTML(query)}» یافت نشد.</p>`;
      return;
    }

    container.innerHTML = matches
      .map((p) => {
        const col = getCollection(p.collectionSlug);
        return `
      <a href="#piece/${p.id}" class="search-result-row" data-close-overlays>
        <img src="${escapeHTML(p.images[0].src)}" alt="${escapeHTML(p.titleFa)}" class="search-result-row__thumb" loading="lazy" />
        <div>
          <span class="search-result-row__meta">${escapeHTML(p.sku)} · فصل ${escapeHTML(col ? col.titleFa : '')}</span>
          <strong class="search-result-row__title">${escapeHTML(p.titleFa)}</strong>
        </div>
        <span class="search-result-row__price">${formatPrice(p.price)}<span>تومان</span></span>
      </a>
    `;
      })
      .join('');
  }

  /* ========================================================================
     ROUTER & HEADER SCROLL STATE
     ======================================================================== */
  function parseHash() {
    const raw = (window.location.hash || '#home').slice(1);
    const [pathPart, queryPart] = raw.split('?');
    const segments = pathPart.split('/').filter(Boolean);
    const params = new URLSearchParams(queryPart || '');
    return {
      route: segments[0] || 'home',
      param: segments[1] || '',
      params
    };
  }

  function setCoverDismissed(dismissed) {
    state.coverDismissed = dismissed;
    const coverEl = document.getElementById('openingCover');
    if (coverEl) {
      coverEl.classList.toggle('is-dismissed', dismissed);
    }
    updateHeaderState();
  }

  function updateHeaderState() {
    const { route } = parseHash();
    const isCoverActive = route === 'home' && !state.coverDismissed;
    const isOverHero = route === 'home' && window.scrollY < 72;
    document.body.classList.toggle('is-cover-active', isCoverActive);
    headerEl.classList.toggle('is-over-hero', isOverHero);
    document.body.classList.toggle('is-hero-top', route === 'home' && window.scrollY < 220);
    document.body.classList.toggle('is-checkout-flow', route === 'cart' || route === 'checkout');

    document.querySelectorAll('.header-nav__link').forEach((link) => {
      const nav = link.getAttribute('data-nav');
      const active =
        nav === route ||
        (nav === 'collections' && route === 'collection') ||
        (nav === 'archive' && route === 'piece');
      link.classList.toggle('is-active', active);
    });

    document.querySelectorAll('[data-dock-nav]').forEach((item) => {
      const nav = item.getAttribute('data-dock-nav');
      const active =
        (nav === 'home' && route === 'home') ||
        (nav === 'archive' && (route === 'archive' || route === 'piece' || route === 'collection' || route === 'collections'));
      item.classList.toggle('is-active', active);
    });
  }

  function renderCurrentRoute(preserveScroll = false) {
    const { route, param, params } = parseHash();

    if (route === 'archive' && !preserveScroll) {
      state.archive.category = params.get('category') || 'all';
      state.archive.collection = params.get('collection') || 'all';
      state.archive.chip = params.get('tag') || 'all';
    }

    let html = '';
    switch (route) {
      case 'collections':
        html = renderCollectionsIndex();
        break;
      case 'collection':
        html = renderCollectionDetail(param);
        break;
      case 'archive':
        html = renderArchive();
        break;
      case 'piece':
        if (!preserveScroll) state.pieceGalleryIndex = 0;
        html = renderPieceDetail(param);
        break;
      case 'story':
        html = renderStory();
        break;
      case 'journal':
        html = renderJournal();
        break;
      case 'cart':
        html = renderCart();
        break;
      case 'checkout':
        html = renderCheckout();
        break;
      case 'receipt':
        html = renderReceipt(param);
        break;
      case 'home':
      default:
        html = renderHome();
        break;
    }

    appEl.innerHTML = html;
    if (!preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    updateHeaderState();
    bindViewEvents();
  }

  /* ========================================================================
     OVERLAY CONTROLS & PROTOCOL MODALS
     ======================================================================== */
  function closeAllOverlays() {
    overlayBackdrop.classList.remove('is-open');
    document.querySelectorAll('.drawer, .search-modal').forEach((el) => el.classList.remove('is-open'));
    document.getElementById('lightboxModal').classList.remove('is-open');
    document.getElementById('infoModal').classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function openOverlay(id) {
    closeAllOverlays();
    const target = document.getElementById(id);
    if (!target) return;
    overlayBackdrop.classList.add('is-open');
    target.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  const INFO_TOPICS = {
    shipping: {
      title: 'بسته‌بندی گالری و ارسال ایمن',
      body: `
        <p>تمامی اشیاء آتلیه فردا پیش از خروج از آرشیو با فوم محافظ، لایه‌های حبابی متراکم و کارتن پنج‌لایه بسته‌بندی می‌شوند.</p>
        <p style="margin-top:12px;">• <strong>تهران:</strong> تحویل اختصاصی آتلیه طی ۱ تا ۲ روز کاری (امکان ملاقات و تحویل حضوری نیز فراهم است).</p>
        <p style="margin-top:6px;">• <strong>سراسر ایران:</strong> ارسال پستی ویژه طی ۳ تا ۵ روز کاری — رایگان برای سفارش‌های بالای ۱۰ میلیون تومان.</p>
      `
    },
    care: {
      title: 'آیین نگهداری از سرامیک‌های دست‌ساخته',
      body: `
        <p>اشیاء گل سفید، گل رس و سنگ‌سر در آتلیه فردا در دمای ۱۲۲۰ تا ۱۲۴۰ درجه پخته شده‌اند و در برابر رطوبت و کاربری روزمره دوام بالایی دارند.</p>
        <p style="margin-top:12px;">• برای حفظ لطافت مات و بافت معدنی لعاب، شست‌وشوی دستی با آب ولرم و اسفنج نرم توصیه می‌شود.</p>
        <p style="margin-top:6px;">• از انتقال ناگهانی ظرف از سرمای یخچال به حرارت مستقیم (شوک حرارتی) پرهیز نمایید.</p>
      `
    },
    returns: {
      title: 'ضمانت اصالت و سلامت تحویل',
      body: `
        <p>سلامت فیزیکی تمامی اشیاء تا لحظه‌ی تحویل در تمام شهرها توسط آتلیه فردا تضمین می‌شود. در صورت بروز هرگونه آسیب احتمالی در حمل‌ونقل، کافی است تا ۲۴ ساعت پس از تحویل تصویر بسته را ارسال کنید تا نسخه‌ی جایگزین آماده گردد یا مبلغ کامل بازگردانده شود.</p>
        <p style="margin-top:12px;">تفاوت‌های ظریف در بافت لعاب و انحنای لبه‌ها نشانه‌ی دست‌ساخته بودن و شناسنامه‌ی یگانه‌ی هر شیء است.</p>
      `
    },
    contact: {
      title: 'ارتباط با فردا',
      body: `
        <p>برای هماهنگی بازدید حضوری از آرشیو، مشاوره‌ی انتخاب حجم برای فضا یا پیگیری سفارش با ما در تماس باشید:</p>
        <p style="margin-top:14px;">• <strong>نشانی:</strong> تهران، خیابان فرشته، کوچه سرو، پلاک ۱۴ (با وقت قبلی)</p>
        <p style="margin-top:6px;">• <strong>واتساپ:</strong> <span class="en" dir="ltr">${DATA.brand.whatsapp}</span></p>
        <p style="margin-top:6px;">• <strong>ایمیل:</strong> <span class="en">${DATA.brand.email}</span></p>
        <p style="margin-top:6px;">• <strong>اینستاگرام:</strong> <span class="en">${DATA.brand.instagram}</span></p>
      `
    }
  };

  function openInfoModal(key) {
    const data = INFO_TOPICS[key];
    if (!data) return;
    document.getElementById('infoModalTitle').textContent = data.title;
    document.getElementById('infoModalBody').innerHTML = data.body;
    document.getElementById('infoModal').classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  /* ========================================================================
     EVENT BINDING
     ======================================================================== */
  function bindViewEvents() {
    const enterAtelierBtn = document.getElementById('enterAtelierBtn');
    if (enterAtelierBtn) {
      enterAtelierBtn.addEventListener('click', () => {
        setCoverDismissed(true);
      });
    }

    const bindSelect = (id, key) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', () => {
          state.archive[key] = el.value;
          renderCurrentRoute(true);
        });
      }
    };
    bindSelect('filterCollection', 'collection');
    bindSelect('filterCategory', 'category');
    bindSelect('filterGlaze', 'glaze');
    bindSelect('filterSort', 'sort');

    const resetBtn = document.getElementById('resetFiltersBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.archive = { chip: 'all', collection: 'all', category: 'all', glaze: 'all', sort: 'curated', density: state.archive.density };
        renderCurrentRoute(true);
      });
    }

    const shareBtn = document.getElementById('sharePieceBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href).catch(() => {});
        }
        showToast('لینک این اثر کپی شد.');
      });
    }

    const giftToggle = document.getElementById('giftWrapToggle');
    if (giftToggle) {
      giftToggle.addEventListener('change', () => {
        state.giftWrap = giftToggle.checked;
        saveJSON('farda_gift_wrap', state.giftWrap);
        showToast(state.giftWrap ? 'بسته‌بندی هدیه‌ی آتلیه فعال شد.' : 'بسته‌بندی هدیه غیرفعال شد.');
      });
    }

    document.querySelectorAll('input[name="shippingMethod"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        state.shippingId = radio.value;
        saveJSON('farda_shipping', state.shippingId);
        renderCurrentRoute(true);
      });
    });

    document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        document.querySelectorAll('input[name="paymentMethod"]').forEach((r) => {
          const label = r.closest('.shipping-option');
          if (label) label.classList.toggle('is-selected', r.checked);
        });
      });
    });

    const applyDiscountBtn = document.getElementById('applyDiscountBtn');
    if (applyDiscountBtn) {
      applyDiscountBtn.addEventListener('click', () => {
        const val = (document.getElementById('discountInput').value || '').trim().toUpperCase();
        if (DATA.discountCodes[val]) {
          state.discountCode = val;
          saveJSON('farda_discount', val);
          showToast(`کد ${val} با موفقیت اعمال شد.`);
          renderCurrentRoute(true);
        } else {
          showToast('کد واردشده معتبر نیست. می‌توانید از FARDA10 استفاده کنید.');
        }
      });
    }

    const clearDiscountBtn = document.getElementById('clearDiscountBtn');
    if (clearDiscountBtn) {
      clearDiscountBtn.addEventListener('click', () => {
        state.discountCode = '';
        saveJSON('farda_discount', '');
        renderCurrentRoute(true);
      });
    }

    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(checkoutForm);
        const totals = getCartTotals();
        const orderId = `FP-1405-${Math.floor(1000 + Math.random() * 9000)}`;
        const items = state.cart.map((entry) => {
          const p = getPiece(entry.pieceId);
          return {
            pieceId: p.id,
            sku: p.sku,
            titleFa: p.titleFa,
            price: p.price,
            qty: entry.qty
          };
        });

        const orderRecord = {
          id: orderId,
          dateFa: new Intl.DateTimeFormat('fa-IR', { dateStyle: 'long' }).format(new Date()),
          customer: {
            fullName: fd.get('fullName'),
            phone: fd.get('phone'),
            email: fd.get('email'),
            city: fd.get('city'),
            address: fd.get('address'),
            postalCode: fd.get('postalCode'),
            note: fd.get('note')
          },
          paymentMethod: fd.get('paymentMethod'),
          shippingTitle: totals.shipping.titleFa,
          giftWrap: state.giftWrap,
          subtotal: totals.subtotal,
          discountAmount: totals.discountAmount,
          shippingCost: totals.shippingCost,
          total: totals.total,
          items
        };

        state.orders.unshift(orderRecord);
        saveJSON('farda_orders', state.orders);

        state.cart = [];
        state.discountCode = '';
        saveJSON('farda_cart', []);
        saveJSON('farda_discount', '');
        syncHeaderBadges();
        renderCartDrawer();

        showToast(`سفارش شما با کد ${orderId} ثبت شد.`);
        window.location.hash = `#receipt/${orderId}`;
      });
    }

    initScrollReveals();
  }

  function initScrollReveals() {
    const nodes = document.querySelectorAll('[data-reveal]');
    if (!nodes.length) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((el) => el.classList.add('is-revealed'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -48px 0px', threshold: 0.06 }
    );
    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-revealed');
      } else {
        observer.observe(el);
      }
    });
  }

  /* --- Global Delegated Click Listener --- */
  document.addEventListener('click', (e) => {
    const target = e.target;

    const infoBtn = target.closest('[data-info-modal]');
    if (infoBtn) {
      if (target.closest('[data-close-overlays]')) {
        closeAllOverlays();
      }
      openInfoModal(infoBtn.getAttribute('data-info-modal'));
      return;
    }

    if (target.closest('[data-close-overlays]')) {
      closeAllOverlays();
      return;
    }

    const heroSlideBtn = target.closest('[data-hero-slide]');
    if (heroSlideBtn) {
      const dir = heroSlideBtn.getAttribute('data-hero-slide');
      state.heroSlide = (state.heroSlide + (dir === 'next' ? 1 : 2)) % 3;
      renderCurrentRoute(true);
      return;
    }

    const heroDotBtn = target.closest('[data-hero-dot]');
    if (heroDotBtn) {
      state.heroSlide = Number(heroDotBtn.getAttribute('data-hero-dot')) || 0;
      renderCurrentRoute(true);
      return;
    }

    const homeChip = target.closest('[data-home-chip]');
    if (homeChip) {
      state.homeChip = homeChip.getAttribute('data-home-chip');
      renderCurrentRoute(true);
      return;
    }

    const archiveChip = target.closest('[data-archive-chip]');
    if (archiveChip) {
      state.archive.chip = archiveChip.getAttribute('data-archive-chip');
      renderCurrentRoute(true);
      return;
    }

    const densityBtn = target.closest('[data-density]');
    if (densityBtn) {
      state.archive.density = densityBtn.getAttribute('data-density');
      renderCurrentRoute(true);
      return;
    }

    const slideBtn = target.closest('[data-card-slide]');
    if (slideBtn) {
      e.preventDefault();
      e.stopPropagation();
      const [pieceId, dir] = slideBtn.getAttribute('data-card-slide').split(':');
      const piece = getPiece(pieceId);
      if (piece && piece.images.length > 1) {
        const cur = state.cardImageIndex[pieceId] || 0;
        const next =
          dir === 'next'
            ? (cur + 1) % piece.images.length
            : (cur - 1 + piece.images.length) % piece.images.length;
        state.cardImageIndex[pieceId] = next;
        const card = document.querySelector(`[data-piece-card="${pieceId}"] .piece-card__img`);
        if (card) {
          card.src = piece.images[next].src;
          card.style.objectPosition = piece.images[next].focus || 'center center';
        }
      }
      return;
    }

    const pieceImgBtn = target.closest('[data-piece-img]');
    if (pieceImgBtn) {
      state.pieceGalleryIndex = Number(pieceImgBtn.getAttribute('data-piece-img')) || 0;
      renderCurrentRoute(true);
      return;
    }

    const lightboxTrigger = target.closest('[data-lightbox-src]');
    if (lightboxTrigger) {
      const src = lightboxTrigger.getAttribute('data-lightbox-src');
      const modal = document.getElementById('lightboxModal');
      document.getElementById('lightboxImg').src = src;
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      return;
    }

    const accBtn = target.closest('[data-accordion-toggle]');
    if (accBtn) {
      const expanded = accBtn.getAttribute('aria-expanded') === 'true';
      const panel = accBtn.nextElementSibling;
      const sign = accBtn.querySelector('.accordion-trigger__sign');
      accBtn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
      if (sign) sign.textContent = expanded ? '+' : '−';
      return;
    }

    const cartDeltaBtn = target.closest('[data-cart-delta]');
    if (cartDeltaBtn) {
      e.preventDefault();
      const [pieceId, deltaStr] = cartDeltaBtn.getAttribute('data-cart-delta').split(':');
      addToCart(pieceId, Number(deltaStr));
      renderCurrentRoute(true);
      return;
    }

    const cartRemoveBtn = target.closest('[data-cart-remove]');
    if (cartRemoveBtn) {
      removeFromCart(cartRemoveBtn.getAttribute('data-cart-remove'));
      renderCurrentRoute(true);
      return;
    }

    const wishBtn = target.closest('[data-wish-toggle]');
    if (wishBtn) {
      e.preventDefault();
      toggleWishlist(wishBtn.getAttribute('data-wish-toggle'));
      renderCurrentRoute(true);
      return;
    }
  });

  /* --- Static Chrome Listeners --- */
  function initChrome() {
    const colList = document.getElementById('menuCollectionsList');
    if (colList) {
      colList.innerHTML =
        `<a href="#archive" class="index-submenu__link" data-close-overlays>
          <span>همهٔ آثار</span>
          <span class="index-submenu__num">${toFaDigits(DATA.pieces.length)} اثر</span>
        </a>` +
        DATA.collections
          .map(
            (c) => `
          <a href="#collection/${c.slug}" class="index-submenu__link" data-close-overlays>
            <span>${escapeHTML(c.numberFa)} · فصل ${escapeHTML(c.titleFa)}</span>
            <span class="index-submenu__num">${toFaDigits(getPiecesByCollection(c.slug).length)} اثر</span>
          </a>
        `
          )
          .join('');
    }

    const openMenuBtn = document.getElementById('openMenuBtn');
    if (openMenuBtn) {
      openMenuBtn.addEventListener('click', () => openOverlay('menuDrawer'));
    }

    const worksToggle = document.getElementById('worksSubmenuToggle');
    if (worksToggle && colList) {
      worksToggle.addEventListener('click', () => {
        const expanded = worksToggle.getAttribute('aria-expanded') === 'true';
        worksToggle.setAttribute('aria-expanded', String(!expanded));
        colList.hidden = expanded;
      });
    }
    document.getElementById('openCartBtn').addEventListener('click', () => {
      renderCartDrawer();
      openOverlay('cartDrawer');
    });
    document.getElementById('openWishlistBtn').addEventListener('click', () => {
      renderWishlistDrawer();
      openOverlay('wishlistDrawer');
    });

    const mCartBtn = document.getElementById('mobileDockCartBtn');
    if (mCartBtn) {
      mCartBtn.addEventListener('click', () => {
        renderCartDrawer();
        openOverlay('cartDrawer');
      });
    }
    const mWishBtn = document.getElementById('mobileDockWishBtn');
    if (mWishBtn) {
      mWishBtn.addEventListener('click', () => {
        renderWishlistDrawer();
        openOverlay('wishlistDrawer');
      });
    }
    document.getElementById('openSearchBtn').addEventListener('click', () => {
      openOverlay('searchModal');
      const input = document.getElementById('searchInput');
      renderSearchResults(input.value);
      setTimeout(() => input.focus(), 120);
    });

    document.getElementById('searchInput').addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });

    const searchClearBtn = document.getElementById('searchClearBtn');
    if (searchClearBtn) {
      searchClearBtn.addEventListener('click', () => {
        const input = document.getElementById('searchInput');
        input.value = '';
        renderSearchResults('');
        input.focus();
      });
    }

    overlayBackdrop.addEventListener('click', closeAllOverlays);

    document.getElementById('lightboxClose').addEventListener('click', closeAllOverlays);
    document.getElementById('lightboxModal').addEventListener('click', (e) => {
      if (e.target.id === 'lightboxModal') closeAllOverlays();
    });

    document.getElementById('infoModalClose').addEventListener('click', closeAllOverlays);
    document.getElementById('infoModal').addEventListener('click', (e) => {
      if (e.target.id === 'infoModal') closeAllOverlays();
    });

    document.getElementById('backToTopBtn').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletterEmail');
      if (email.value.trim()) {
        showToast('نشانی شما در گاه‌نامه‌ی گشایش کوره ثبت شد.');
        email.value = '';
      }
    });

    const popover = document.getElementById('conciergePopover');
    document.getElementById('conciergeToggle').addEventListener('click', () => {
      popover.classList.toggle('is-open');
    });
    document.getElementById('closeConciergeBtn').addEventListener('click', () => {
      popover.classList.remove('is-open');
    });
    document.getElementById('copyWhatsAppBtn').addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(DATA.brand.whatsapp).catch(() => {});
      }
      showToast(`شماره واتساپ آتلیه (${DATA.brand.whatsapp}) کپی شد.`);
      popover.classList.remove('is-open');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });

    window.addEventListener('scroll', updateHeaderState, { passive: true });

    /* Curtain Cover Scroll Physics:
       - 1 downward scroll/swipe dismisses the cover smoothly to the Pottery Hero.
       - Once dismissed, scrolling back up stops cleanly at the Hero.
       - Requires multiple strong upward scrolls at the very top (scrollY <= 2) to pull the cover back. */
    let upPullAccum = 0;
    let upPullCount = 0;
    let upPullResetTimer = null;

    window.addEventListener(
      'wheel',
      (e) => {
        const { route } = parseHash();
        if (route !== 'home') return;

        if (!state.coverDismissed) {
          if (e.deltaY > 12) {
            e.preventDefault();
            setCoverDismissed(true);
          }
          return;
        }

        if (window.scrollY <= 2 && e.deltaY < -24) {
          upPullAccum += Math.abs(e.deltaY);
          upPullCount += 1;
          clearTimeout(upPullResetTimer);
          upPullResetTimer = setTimeout(() => {
            upPullAccum = 0;
            upPullCount = 0;
          }, 950);

          if (upPullCount >= 3 && upPullAccum >= 380) {
            upPullAccum = 0;
            upPullCount = 0;
            setCoverDismissed(false);
          }
        } else if (e.deltaY > 0 || window.scrollY > 4) {
          upPullAccum = 0;
          upPullCount = 0;
        }
      },
      { passive: false }
    );

    let touchStartY = 0;
    window.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches && e.touches[0]) {
          touchStartY = e.touches[0].clientY;
        }
      },
      { passive: true }
    );
    window.addEventListener(
      'touchend',
      (e) => {
        const { route } = parseHash();
        if (route !== 'home' || !e.changedTouches || !e.changedTouches[0]) return;
        const dy = touchStartY - e.changedTouches[0].clientY;
        if (!state.coverDismissed && dy > 36) {
          setCoverDismissed(true);
        } else if (state.coverDismissed && window.scrollY <= 2 && dy < -150) {
          setCoverDismissed(false);
        }
      },
      { passive: true }
    );

    window.addEventListener('hashchange', () => {
      closeAllOverlays();
      renderCurrentRoute(false);
    });
  }

  /* --- Bootstrap --- */
  initChrome();
  syncHeaderBadges();
  renderCartDrawer();
  renderWishlistDrawer();
  renderCurrentRoute(false);
})();
