/* ==========================================================================
   FARDA POTTERY — Interactive Portfolio, Editorial Collections & Order Flow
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
      /* ignore quota errors */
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

  /* --- Cart & Wishlist Mutations --- */
  function addToCart(pieceId, delta = 1) {
    const piece = getPiece(pieceId);
    if (!piece) return;

    const existing = getCartItem(pieceId);
    if (existing) {
      const nextQty = existing.qty + delta;
      if (nextQty <= 0) {
        state.cart = state.cart.filter((i) => i.pieceId !== pieceId);
        showToast(`«${piece.titleFa}» از سبد سفارش حذف شد.`);
      } else if (nextQty > piece.stock) {
        showToast(
          piece.isOneOfAKind
            ? `«${piece.titleFa}» اثر تک‌نسخه است و تنها ۱ عدد از آن موجود است.`
            : `حداکثر موجودی فعلی این اثر ${toFaDigits(piece.stock)} عدد است.`
        );
        return;
      } else {
        existing.qty = nextQty;
        if (delta > 0) showToast(`تعداد «${piece.titleFa}» در سبد به‌روزرسانی شد.`);
      }
    } else if (delta > 0) {
      state.cart.push({ pieceId, qty: 1 });
      showToast(`«${piece.titleFa}» به سبد سفارش اضافه شد.`);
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
    if (piece) showToast(`«${piece.titleFa}» از سبد حذف شد.`);
  }

  function toggleWishlist(pieceId) {
    const piece = getPiece(pieceId);
    if (!piece) return;
    if (state.wishlist.includes(pieceId)) {
      state.wishlist = state.wishlist.filter((id) => id !== pieceId);
      showToast(`«${piece.titleFa}» از نشان‌شده‌ها برداشته شد.`);
    } else {
      state.wishlist.push(pieceId);
      showToast(`«${piece.titleFa}» به آثار نشان‌شده اضافه شد.`);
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
  }

  /* --- Reusable UI Fragments --- */
  function renderPieceCard(piece, options = {}) {
    const col = getCollection(piece.collectionSlug);
    const imgIdx = state.cardImageIndex[piece.id] || 0;
    const activeImg = piece.images[imgIdx] || piece.images[0];
    const isWished = state.wishlist.includes(piece.id);
    const cartEntry = getCartItem(piece.id);

    const quickControl = cartEntry
      ? `
        <div class="inline-stepper" style="height:40px; border-color:var(--ink-primary);">
          <button type="button" class="inline-stepper__btn" data-cart-delta="${piece.id}:1" aria-label="افزایش تعداد">+</button>
          <span class="inline-stepper__val" style="font-size:0.86rem;">${toFaDigits(cartEntry.qty)} در سبد</span>
          <button type="button" class="inline-stepper__btn" data-cart-delta="${piece.id}:-1" aria-label="کاهش تعداد">−</button>
        </div>
      `
      : `
        <button type="button" class="quick-add-btn" data-cart-delta="${piece.id}:1">
          <span>+ افزودن به سبد سفارش</span>
        </button>
      `;

    return `
      <article class="piece-card" data-piece-card="${piece.id}">
        <div class="piece-card__media">
          <div class="piece-card__badges">
            <span class="status-tag ${piece.availability === 'made-to-order' ? 'status-tag--order' : ''}">
              ${escapeHTML(piece.availabilityLabelFa)}
            </span>
            ${piece.isOneOfAKind ? '<span class="status-tag status-tag--subtle">تک‌نسخه</span>' : ''}
          </div>

          <button
            type="button"
            class="piece-card__wish ${isWished ? 'is-wished' : ''}"
            data-wish-toggle="${piece.id}"
            aria-label="نشان کردن اثر"
            title="افزودن به نشان‌شده‌ها"
          >
            ${isWished ? '♥' : '♡'}
          </button>

          ${
            piece.images.length > 1
              ? `
            <div class="piece-card__arrows">
              <button type="button" class="card-arrow" data-card-slide="${piece.id}:prev" aria-label="تصویر قبلی">‹</button>
              <button type="button" class="card-arrow" data-card-slide="${piece.id}:next" aria-label="تصویر بعدی">›</button>
            </div>
          `
              : ''
          }

          <a href="#piece/${piece.id}" class="piece-card__img-link">
            <img
              src="${escapeHTML(activeImg.src)}"
              alt="${escapeHTML(activeImg.alt || piece.titleFa)}"
              class="piece-card__img"
              style="object-position:${activeImg.focus || 'center center'};"
              loading="lazy"
            />
          </a>

          <div class="piece-card__quick ${cartEntry ? 'is-in-cart' : ''}">
            ${quickControl}
          </div>
        </div>

        <div class="piece-card__body">
          <div class="piece-card__meta-row">
            <a href="#collection/${piece.collectionSlug}" class="piece-card__collection">
              مجموعه ${escapeHTML(col ? col.titleFa : '')}
            </a>
            <span class="piece-card__sku">${escapeHTML(piece.sku)}</span>
          </div>
          <a href="#piece/${piece.id}" class="piece-card__title">${escapeHTML(piece.titleFa)}</a>
          <span class="piece-card__en">${escapeHTML(piece.titleEn)}</span>
          ${
            options.showStorySnippet
              ? `<p style="font-size:0.82rem; color:var(--ink-secondary); margin-top:4px; line-height:1.7;">${escapeHTML(piece.shortNoteFa)}</p>`
              : ''
          }
          <div class="piece-card__price">
            ${formatPrice(piece.price)}<span>تومان</span>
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
    const featuredCol = getCollection(hero.featuredCollectionSlug);
    const filteredHomePieces = filterByChip(DATA.pieces, state.homeChip).slice(0, 8);

    const chips = [
      { id: 'all', label: 'همه آثار منتخب' },
      { id: 'ready', label: 'آماده ارسال' },
      { id: 'one-of-a-kind', label: 'تک‌نسخه' },
      { id: 'limited', label: 'نسخه محدود' },
      { id: 'handmade', label: 'دست‌ساز' },
      { id: 'customizable', label: 'قابل شخصی‌سازی' }
    ];

    const splitsHTML = DATA.collections
      .map((col, idx) => {
        const colPieces = getPiecesByCollection(col.slug);
        const reverseClass = idx % 2 === 1 ? 'editorial-split--reverse' : '';
        return `
          <article class="editorial-split ${reverseClass}">
            <div class="editorial-split__media">
              <a href="#collection/${col.slug}" style="display:block; width:100%; height:100%;">
                <img src="${escapeHTML(col.coverImage)}" alt="کالکشن ${escapeHTML(col.titleFa)}" class="editorial-split__img" loading="lazy" />
              </a>
              <span class="editorial-split__index">COLLECTION ${col.number} / 04</span>
            </div>

            <div class="editorial-split__content">
              <div class="editorial-split__kicker">
                <span>COLLECTION ${col.number}</span>
                <span class="editorial-split__kicker-line"></span>
                <span>${escapeHTML(col.yearFa)}</span>
              </div>
              <h2 class="editorial-split__en">${escapeHTML(col.titleEn)}</h2>
              <h3 class="editorial-split__fa">کالکشن «${escapeHTML(col.titleFa)}»</h3>
              <p class="editorial-split__story">${escapeHTML(col.storyFa)}</p>

              <div class="editorial-split__specs">
                <div>
                  <span class="spec-mini__label">نوع خاک</span>
                  <span class="spec-mini__val">${escapeHTML(col.clayFa)}</span>
                </div>
                <div>
                  <span class="spec-mini__label">لعاب</span>
                  <span class="spec-mini__val">${escapeHTML(col.glazeFa)}</span>
                </div>
                <div>
                  <span class="spec-mini__label">دمای کوره</span>
                  <span class="spec-mini__val">${escapeHTML(col.firingTempFa)}</span>
                </div>
              </div>

              <div>
                <span style="display:block; font-size:0.76rem; color:var(--ink-muted); margin-bottom:10px;">
                  آثار این مجموعه (${toFaDigits(colPieces.length)} اثر):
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
                  ورود به کالکشن و خواندن روایت آثار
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

    const atelier = DATA.brand.atelier;

    return `
      <!-- HERO: Quentin Marais × Monolith Full-Bleed Opening -->
      <section class="hero">
        <div class="hero__media">
          <img src="${escapeHTML(hero.image)}" alt="Farda Pottery — کالکشن خاکستر و سنگ" class="hero__img" />
          <div class="hero__scrim"></div>
        </div>

        <div class="container hero__top">
          <span class="hero__eyebrow">${escapeHTML(hero.eyebrowEn)}</span>
          <h1 class="hero__title-en">${escapeHTML(hero.titleEn)}</h1>
          <p class="hero__title-fa">${escapeHTML(hero.titleFa)}</p>
        </div>

        <div class="container">
          <div class="hero__bottom">
            <div class="hero__caption">
              <span class="hero__caption-kicker">FEATURED COLLECTION — ${featuredCol.number} / ${escapeHTML(featuredCol.titleEn)}</span>
              <p class="hero__caption-text">${escapeHTML(hero.leadFa)}</p>
            </div>
            <div class="hero__actions">
              <a href="#collection/${featuredCol.slug}" class="btn btn--ghost-light">
                مشاهده کالکشن ${escapeHTML(featuredCol.titleFa)}
              </a>
              <a href="#archive" class="link-line link-line--light">آرشیو و سفارش آثار</a>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 2: Selected Works Strip + aassttiinn.ir Outline Filter Chips -->
      <section class="section">
        <div class="container">
          <div class="section-head">
            <span class="section-head__en">SELECTED OBJECTS — NEW IN THE KILN</span>
            <h2 class="section-head__title">تازه‌های کارگاه فردا</h2>
            <p class="section-head__desc">
              آثار منتخب از آخرین پخت کوره؛ هر قطعه با دست شکل گرفته و با شناسنامه اثر ارسال می‌شود.
            </p>
          </div>

          <div class="chip-bar" role="tablist" aria-label="فیلتر سریع آثار">
            ${chips
              .map(
                (c) => `
              <button
                type="button"
                class="chip ${state.homeChip === c.id ? 'is-active' : ''}"
                data-home-chip="${c.id}"
              >
                ${escapeHTML(c.label)}
              </button>
            `
              )
              .join('')}
          </div>

          <div class="curated-frame">
            <aside class="vertical-rail" aria-hidden="true">
              <a href="#archive" class="vertical-rail__link">
                <span class="en" style="letter-spacing:0.18em;">ALL OBJECTS</span>
                <span class="vertical-rail__line"></span>
                <span>مشاهده همه آثار</span>
              </a>
            </aside>

            <div class="pieces-grid">
              ${filteredHomePieces.map((p) => renderPieceCard(p)).join('')}
            </div>
          </div>

          <div style="text-align:center; margin-top:48px;">
            <a href="#archive" class="btn btn--outline">مشاهده کامل آرشیو و فیلتر پیشرفته (${toFaDigits(DATA.pieces.length)} اثر)</a>
          </div>
        </div>
      </section>

      <!-- SECTION 3: Collection-by-Collection Editorial Storytelling Splits -->
      <section aria-label="کالکشن‌های فردا پاتری">
        <div class="container" style="padding-bottom:44px;">
          <div class="section-head" style="margin-bottom:0;">
            <span class="section-head__en">COLLECTION BY COLLECTION</span>
            <h2 class="section-head__title">روایت کالکشن‌ها</h2>
            <p class="section-head__desc">
              هر کالکشن از یک دغدغه‌ی بصری، نوع خاصی از خاک و تجربه‌ای تازه در لعاب‌زنی متولد شده است.
            </p>
          </div>
        </div>
        <div class="collections-showcase">
          ${splitsHTML}
        </div>
      </section>

      <!-- SECTION 4: Kiln Archive Numbered Ribbon (Monolith Reference) -->
      <section class="kiln-ribbon" aria-label="فرآیند ساخت در کارگاه">
        <div class="container">
          <div class="kiln-ribbon__grid">
            ${atelier.steps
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

      <!-- SECTION 5: Atelier & Artist Hands Storytelling -->
      <section class="atelier-section">
        <div class="container">
          <div class="atelier-grid">
            <div class="atelier-media">
              <div class="atelier-media__frame">
                <img src="${escapeHTML(atelier.image)}" alt="کارگاه سفالگری فردا — دستان هنرمند روی چرخ" loading="lazy" />
              </div>
              <div class="atelier-media__caption">
                <span>کارگاه سفالگری فردا — تهران</span>
                <span class="en" style="letter-spacing:0.14em;">HAND-THROWN STONEWARE</span>
              </div>
            </div>

            <div class="atelier-copy">
              <span class="section-head__en" style="margin-bottom:0;">${escapeHTML(atelier.eyebrowEn)}</span>
              <h2 class="fa-display" style="font-size:clamp(1.7rem, 2.8vw, 2.4rem); font-weight:700; line-height:1.35;">
                ${escapeHTML(atelier.titleFa)}
              </h2>
              <blockquote class="atelier-quote">${escapeHTML(atelier.quoteFa)}</blockquote>
              ${atelier.paragraphsFa.map((p) => `<p class="atelier-text">${escapeHTML(p)}</p>`).join('')}
              <div style="display:flex; flex-wrap:wrap; gap:18px; align-items:center; margin-top:8px;">
                <a href="#story" class="btn btn--primary">خواندن داستان کامل استودیو</a>
                <a href="#commission" class="link-line">ثبت سفارش اختصاصی و پروژه‌ها</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 6: Forms & Categories Index -->
      <section class="section section--bordered">
        <div class="container">
          <div class="section-head">
            <span class="section-head__en">FORMS & CATEGORIES</span>
            <h2 class="section-head__title">دسته‌بندی بر اساس فرم و کاربری</h2>
          </div>

          <div class="category-grid">
            ${DATA.categories
              .map(
                (cat) => `
              <a href="#archive?category=${cat.id}" class="category-tile">
                <div class="category-tile__media">
                  <img src="${escapeHTML(cat.cover)}" alt="${escapeHTML(cat.titleFa)}" loading="lazy" />
                </div>
                <div class="category-tile__info">
                  <span class="category-tile__en">${escapeHTML(cat.titleEn)}</span>
                  <span class="category-tile__fa">${escapeHTML(cat.titleFa)}</span>
                  <span class="category-tile__note">${escapeHTML(cat.countNote)}</span>
                </div>
              </a>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;
  }

  /* --- 2. ALL COLLECTIONS INDEX --- */
  function renderCollectionsIndex() {
    return `
      <div class="page-offset">
        <div class="container">
          <nav class="breadcrumb" aria-label="مسیر صفحه">
            <a href="#home">خانه</a>
            <span>›</span>
            <span>کالکشن‌ها</span>
          </nav>

          <header class="archive-header">
            <span class="archive-header__en">CURATED CERAMIC COLLECTIONS</span>
            <h1 class="archive-header__title">کالکشن‌های فردا پاتری</h1>
            <p class="section-head__desc" style="margin-inline:auto;">
              مجموعه‌ها به‌صورت فصلی و در تعداد محدود شکل می‌گیرند. وارد هر کالکشن شوید تا داستان، جزئیات لعاب و آثار موجود آن را ببینید.
            </p>
          </header>
        </div>

        <div class="collections-showcase" style="margin-bottom:72px;">
          ${DATA.collections
            .map((col, idx) => {
              const pieces = getPiecesByCollection(col.slug);
              return `
                <article class="editorial-split ${idx % 2 === 1 ? 'editorial-split--reverse' : ''}">
                  <div class="editorial-split__media">
                    <a href="#collection/${col.slug}" style="display:block; width:100%; height:100%;">
                      <img src="${escapeHTML(col.coverImage)}" alt="${escapeHTML(col.titleFa)}" class="editorial-split__img" />
                    </a>
                    <span class="editorial-split__index">COLLECTION ${col.number}</span>
                  </div>
                  <div class="editorial-split__content">
                    <div class="editorial-split__kicker">
                      <span>COLLECTION ${col.number}</span>
                      <span class="editorial-split__kicker-line"></span>
                      <span>${escapeHTML(col.editionNoteFa)}</span>
                    </div>
                    <h2 class="editorial-split__en">${escapeHTML(col.titleEn)}</h2>
                    <h3 class="editorial-split__fa">${escapeHTML(col.titleFa)}</h3>
                    <p class="editorial-split__story">${escapeHTML(col.storyFa)}</p>
                    <p class="editorial-split__story" style="font-size:0.88rem; color:var(--ink-muted);">${escapeHTML(col.storyExtendedFa[0])}</p>
                    <div class="editorial-split__footer">
                      <a href="#collection/${col.slug}" class="btn btn--primary">مشاهده ${toFaDigits(pieces.length)} اثر این کالکشن</a>
                      <span style="font-size:0.82rem; color:var(--ink-muted);">${escapeHTML(col.firingTempFa)}</span>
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
            <a href="#home">خانه</a>
            <span>›</span>
            <a href="#collections">کالکشن‌ها</a>
            <span>›</span>
            <span>${escapeHTML(col.titleFa)}</span>
          </nav>

          <section class="collection-hero">
            <div class="collection-hero__media">
              <img src="${escapeHTML(col.coverImage)}" alt="${escapeHTML(col.titleFa)}" />
            </div>

            <div class="collection-hero__story-wrap">
              <div class="editorial-split__kicker">
                <span>COLLECTION ${col.number} / 04</span>
                <span class="editorial-split__kicker-line"></span>
                <span>${escapeHTML(col.yearFa)}</span>
              </div>
              <h1 class="editorial-split__en" style="margin-bottom:-6px;">${escapeHTML(col.titleEn)}</h1>
              <h2 class="fa-display" style="font-size:clamp(1.6rem, 2.8vw, 2.2rem); font-weight:700;">
                کالکشن «${escapeHTML(col.titleFa)}»
              </h2>
              <p style="font-family:var(--font-editorial); font-size:1.02rem; color:var(--ink-primary); line-height:1.9;">
                ${escapeHTML(col.storyFa)}
              </p>
              ${col.storyExtendedFa
                .map((p) => `<p style="font-size:0.92rem; color:var(--ink-secondary); line-height:2;">${escapeHTML(p)}</p>`)
                .join('')}

              <div class="dossier-table">
                <div class="dossier-row">
                  <span class="dossier-row__label">بدنه و نوع خاک</span>
                  <span class="dossier-row__val">${escapeHTML(col.clayFa)}</span>
                </div>
                <div class="dossier-row">
                  <span class="dossier-row__label">ترکیب لعاب</span>
                  <span class="dossier-row__val">${escapeHTML(col.glazeFa)}</span>
                </div>
                <div class="dossier-row">
                  <span class="dossier-row__label">دمای پخت نهایی</span>
                  <span class="dossier-row__val">${escapeHTML(col.firingTempFa)}</span>
                </div>
                <div class="dossier-row">
                  <span class="dossier-row__label">توضیح تیراژ</span>
                  <span class="dossier-row__val">${escapeHTML(col.editionNoteFa)}</span>
                </div>
              </div>

              <div class="tag-row">
                ${col.tags.map((t) => `<span class="tag-pill">${escapeHTML(t)}</span>`).join('')}
              </div>
            </div>
          </section>

          <section style="padding-bottom:84px;">
            <div style="display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:16px; margin-bottom:36px;">
              <div>
                <span class="section-head__en" style="margin-bottom:6px;">OBJECTS IN THIS COLLECTION</span>
                <h2 class="fa-display" style="font-size:1.7rem; font-weight:700;">
                  آثار مجموعه «${escapeHTML(col.titleFa)}» (${toFaDigits(pieces.length)} اثر)
                </h2>
              </div>
              <a href="#commission" class="link-line">درخواست ساخت نسخه اختصاصی از این کالکشن</a>
            </div>

            <div class="pieces-grid pieces-grid--3col">
              ${pieces.map((p) => renderPieceCard(p, { showStorySnippet: true })).join('')}
            </div>
          </section>

          <section style="border-top:1px solid var(--border-light); padding-block:44px 80px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:20px;">
            <div>
              <span class="en-display" style="font-size:0.72rem; color:var(--ink-muted); display:block; margin-bottom:4px; text-align:right;">NEXT COLLECTION</span>
              <strong class="fa-display" style="font-size:1.35rem;">کالکشن بعدی: «${escapeHTML(nextCol.titleFa)}» — <span class="en">${escapeHTML(nextCol.titleEn)}</span></strong>
            </div>
            <a href="#collection/${nextCol.slug}" class="btn btn--outline">مشاهده کالکشن بعدی ←</a>
          </section>
        </div>
      </div>
    `;
  }

  /* --- 4. FULL ARCHIVE / CATALOG VIEW (aassttiinn.ir Filters + Density Toggle) --- */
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
      { id: 'all', label: 'همه آثار' },
      { id: 'ready', label: 'آماده ارسال' },
      { id: 'one-of-a-kind', label: 'تک‌نسخه' },
      { id: 'limited', label: 'نسخه محدود' },
      { id: 'handmade', label: 'دست‌ساز' },
      { id: 'customizable', label: 'قابل شخصی‌سازی' }
    ];

    const gridClass = f.density === '2' ? 'pieces-grid pieces-grid--2col' : 'pieces-grid';

    return `
      <div class="page-offset">
        <div class="container" style="padding-bottom:96px;">
          <nav class="breadcrumb" aria-label="مسیر صفحه">
            <a href="#home">خانه</a>
            <span>›</span>
            <span>آرشیو و سفارش آثار</span>
          </nav>

          <header class="archive-header">
            <span class="archive-header__en">COMPLETE CERAMIC ARCHIVE</span>
            <h1 class="archive-header__title">آرشیو آثار فردا پاتری</h1>
            <p class="section-head__desc" style="margin-inline:auto;">
              فیلتر بر اساس کالکشن، فرم، نوع لعاب و وضعیت موجودی. برای ثبت سفارش مستقیم روی هر اثر کلیک کنید.
            </p>
          </header>

          <div class="chip-bar" style="margin-bottom:28px;">
            ${chips
              .map(
                (c) => `
              <button
                type="button"
                class="chip ${f.chip === c.id ? 'is-active' : ''}"
                data-archive-chip="${c.id}"
              >
                ${escapeHTML(c.label)}
              </button>
            `
              )
              .join('')}
          </div>

          <div class="archive-controls">
            <div class="filter-selects">
              <select class="select-box" id="filterCollection" aria-label="فیلتر کالکشن">
                <option value="all" ${f.collection === 'all' ? 'selected' : ''}>همه کالکشن‌ها</option>
                ${DATA.collections
                  .map(
                    (c) =>
                      `<option value="${c.slug}" ${f.collection === c.slug ? 'selected' : ''}>کالکشن ${escapeHTML(c.titleFa)}</option>`
                  )
                  .join('')}
              </select>

              <select class="select-box" id="filterCategory" aria-label="فیلتر دسته‌بندی">
                <option value="all" ${f.category === 'all' ? 'selected' : ''}>همه فرم‌ها</option>
                ${DATA.categories
                  .map(
                    (cat) =>
                      `<option value="${cat.id}" ${f.category === cat.id ? 'selected' : ''}>${escapeHTML(cat.titleFa)}</option>`
                  )
                  .join('')}
              </select>

              <select class="select-box" id="filterGlaze" aria-label="فیلتر نوع لعاب">
                <option value="all" ${f.glaze === 'all' ? 'selected' : ''}>همه نوع لعاب‌ها</option>
                <option value="ash-matte" ${f.glaze === 'ash-matte' ? 'selected' : ''}>لعاب مات خاکستر و سنگ</option>
                <option value="cream-speckle" ${f.glaze === 'cream-speckle' ? 'selected' : ''}>شیری و استخوانی نقطه‌دار</option>
                <option value="dark-oxide" ${f.glaze === 'dark-oxide' ? 'selected' : ''}>اکسید تیره و ذغالی</option>
                <option value="raw-ochre" ${f.glaze === 'raw-ochre' ? 'selected' : ''}>اخرا، ماسه‌ای و خاک خام</option>
              </select>

              <select class="select-box" id="filterSort" aria-label="مرتب‌سازی">
                <option value="curated" ${f.sort === 'curated' ? 'selected' : ''}>مرتب‌سازی: پیشنهاد استودیو</option>
                <option value="ready-first" ${f.sort === 'ready-first' ? 'selected' : ''}>اولویت آثار آماده ارسال</option>
                <option value="price-asc" ${f.sort === 'price-asc' ? 'selected' : ''}>کمترین قیمت</option>
                <option value="price-desc" ${f.sort === 'price-desc' ? 'selected' : ''}>بیشترین قیمت</option>
              </select>
            </div>

            <div class="density-controls">
              <span class="result-count">${toFaDigits(list.length)} اثر یافت شد</span>
              <div class="density-toggle" role="group" aria-label="تغییر چیدمان شبکه">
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
                  title="نمای شبکه‌ای فشرده (۴ ستونه)"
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
                  <h3 class="empty-box__title">اثری با این فیلترها پیدا نشد</h3>
                  <p class="empty-box__desc">می‌توانید فیلترها را بازنشانی کنید یا فرم دلخواهتان را در بخش سفارش اختصاصی ثبت نمایید.</p>
                  <button type="button" class="btn btn--outline" id="resetFiltersBtn">پاک کردن همه فیلترها</button>
                </div>
              `
          }
        </div>
      </div>
    `;
  }

  /* --- 5. SINGLE ART PIECE DETAIL & ORDER VIEW (aassttiinn.ir UX) --- */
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
          + افزودن به سبد سفارش
        </button>
      `;

    return `
      <div class="page-offset">
        <div class="container">
          <nav class="breadcrumb" aria-label="مسیر صفحه">
            <a href="#home">خانه</a>
            <span>›</span>
            <a href="#collection/${col.slug}">کالکشن ${escapeHTML(col.titleFa)}</a>
            <span>›</span>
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

            <!-- Left Column: Sticky Storytelling, Specs & Inline Order Controls -->
            <div class="piece-info">
              <div class="piece-info__top">
                <span class="piece-sku-label">شناسه اثر در آرشیو: <span>${escapeHTML(piece.sku)}</span></span>
                <button type="button" class="share-btn" id="sharePieceBtn">اشتراک‌گذاری لینک</button>
              </div>

              <div>
                <span class="piece-info__en">${escapeHTML(piece.titleEn)}</span>
                <h1 class="piece-info__title">${escapeHTML(piece.titleFa)}</h1>
              </div>

              <a href="#collection/${col.slug}" class="piece-info__col-link">
                از کالکشن «${escapeHTML(col.titleFa)}» (${escapeHTML(col.titleEn)}) ←
              </a>

              <div class="piece-info__price-row">
                <div class="piece-price-big">${formatPrice(piece.price)}<span>تومان</span></div>
                <span class="piece-availability">${escapeHTML(piece.leadTimeFa)}</span>
              </div>

              <p style="font-size:0.88rem; color:var(--ink-secondary);">${escapeHTML(piece.shortNoteFa)}</p>

              <!-- Inline Add-to-Cart / Stepper + Wishlist Square -->
              <div class="purchase-bar">
                ${purchaseActionHTML}
                <button
                  type="button"
                  class="wishlist-square ${isWished ? 'is-wished' : ''}"
                  data-wish-toggle="${piece.id}"
                  aria-label="افزودن به نشان‌شده‌ها"
                >
                  ${isWished ? '♥' : '♡'}
                </button>
              </div>

              ${
                cartEntry
                  ? `
                <div class="post-add-bar">
                  <span>این اثر در سبد سفارش شما ثبت شده است.</span>
                  <a href="#cart">مشاهده سبد و تکمیل سفارش ←</a>
                </div>
              `
                  : ''
              }

              <!-- Structured Accordions (aassttiinn.ir pattern) -->
              <div class="accordions">
                <div class="accordion-item">
                  <button type="button" class="accordion-trigger" data-accordion-toggle aria-expanded="true">
                    <span>داستان این اثر</span>
                    <span class="accordion-trigger__sign">−</span>
                  </button>
                  <div class="accordion-panel">
                    <p>${escapeHTML(piece.storyFa)}</p>
                  </div>
                </div>

                <div class="accordion-item">
                  <button type="button" class="accordion-trigger" data-accordion-toggle aria-expanded="false">
                    <span>مشخصات فنی، خاک و ابعاد</span>
                    <span class="accordion-trigger__sign">+</span>
                  </button>
                  <div class="accordion-panel" hidden>
                    <ul class="specs-list">
                      <li><span>بدنه و خاک</span><strong>${escapeHTML(piece.clayFa)}</strong></li>
                      <li><span>نوع لعاب</span><strong>${escapeHTML(piece.glazeLabelFa)}</strong></li>
                      <li><span>دمای پخت کوره</span><strong>${escapeHTML(piece.firingTempFa)}</strong></li>
                      <li><span>ابعاد تقریبی</span><strong>${escapeHTML(piece.dimensionsFa)}</strong></li>
                      <li><span>وزن تقریبی</span><strong>${escapeHTML(piece.weightFa)}</strong></li>
                      <li><span>کاربری و ایمنی</span><strong>${escapeHTML(piece.foodSafeFa)}</strong></li>
                    </ul>
                  </div>
                </div>

                <div class="accordion-item">
                  <button type="button" class="accordion-trigger" data-accordion-toggle aria-expanded="false">
                    <span>مراقبت و نگهداری از سفال</span>
                    <span class="accordion-trigger__sign">+</span>
                  </button>
                  <div class="accordion-panel" hidden>
                    <p>${escapeHTML(piece.careFa)}</p>
                  </div>
                </div>

                <div class="accordion-item">
                  <button type="button" class="accordion-trigger" data-accordion-toggle aria-expanded="false">
                    <span>بسته‌بندی و ارسال ضدضربه</span>
                    <span class="accordion-trigger__sign">+</span>
                  </button>
                  <div class="accordion-panel" hidden>
                    <p>
                      تمامی آثار فردا در بسته‌بندی دو لایه ضدضربه به همراه کارت شناسنامه و داستان دست‌نویس اثر ارسال می‌شوند. در صورت بروز هرگونه آسیب حین حمل‌ونقل، استودیو مسئولیت جایگزینی یا بازگشت کامل وجه را بر عهده می‌گیرد.
                    </p>
                  </div>
                </div>
              </div>

              <div class="trust-links">
                <button type="button" data-info-modal="shipping">راهنمای ارسال</button>
                <button type="button" data-info-modal="returns">ضمانت سلامت و بازگشت</button>
                <a href="#commission" style="text-decoration:underline; text-underline-offset:4px;">درخواست ابعاد اختصاصی</a>
              </div>
            </div>
          </section>

          ${
            related.length > 0
              ? `
            <section class="section section--tight section--bordered">
              <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:32px; gap:16px;">
                <div>
                  <span class="section-head__en" style="margin-bottom:4px;">FROM THE SAME COLLECTION</span>
                  <h2 class="fa-display" style="font-size:1.55rem; font-weight:700;">دیگر آثار مجموعه «${escapeHTML(col.titleFa)}»</h2>
                </div>
                <a href="#collection/${col.slug}" class="link-line">مشاهده کامل کالکشن</a>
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

  /* --- 6. STUDIO STORY VIEW --- */
  function renderStory() {
    const a = DATA.brand.atelier;
    return `
      <div class="page-offset">
        <div class="container">
          <nav class="breadcrumb">
            <a href="#home">خانه</a>
            <span>›</span>
            <span>داستان استودیو فردا</span>
          </nav>

          <header class="archive-header">
            <span class="archive-header__en">ATELIER MANIFESTO — FARDA POTTERY</span>
            <h1 class="archive-header__title">داستان کارگاه سفالگری فردا</h1>
            <p class="section-head__desc" style="margin-inline:auto;">
              ${escapeHTML(DATA.brand.manifestoFa)}
            </p>
          </header>

          <div class="atelier-grid" style="padding-block:32px 72px;">
            <div class="atelier-media">
              <div class="atelier-media__frame">
                <img src="${escapeHTML(a.image)}" alt="کارگاه سفالگری فردا" />
              </div>
              <div class="atelier-media__caption">
                <span>${escapeHTML(DATA.brand.studioAddressFa)}</span>
              </div>
            </div>

            <div class="atelier-copy">
              <blockquote class="atelier-quote">${escapeHTML(a.quoteFa)}</blockquote>
              ${a.paragraphsFa.map((p) => `<p class="atelier-text">${escapeHTML(p)}</p>`).join('')}
              <p class="atelier-text">
                نام «فردا» برای ما یادآور مکثی است بین امروز و آنچه در کوره در حال دگرگونی است؛ جایی که گل خامِ نرم، طی بیست‌وچهار ساعت آتش به سنگی ماندگار تبدیل می‌شود. هر ظرف با شناسنامه‌ی کالکشن و نام دست‌سازنده به خانه‌ی شما راه می‌یابد.
              </p>
              <div style="display:flex; gap:16px; flex-wrap:wrap; margin-top:8px;">
                <a href="#collections" class="btn btn--primary">مشاهده کالکشن‌ها</a>
                <a href="#commission" class="btn btn--outline">هماهنگی بازدید یا سفارش اختصاصی</a>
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

  /* --- 7. CART VIEW (aassttiinn.ir 2-Column Sharp Bordered Cart) --- */
  function renderCart() {
    const totals = getCartTotals();

    if (state.cart.length === 0) {
      return `
        <div class="page-offset">
          <div class="container" style="padding-bottom:96px;">
            <nav class="breadcrumb">
              <a href="#home">خانه</a>
              <span>›</span>
              <span>سبد سفارش</span>
            </nav>

            <div class="cart-box empty-box" style="max-width:760px; margin-inline:auto;">
              <span class="en-display" style="font-size:0.74rem; color:var(--ink-muted);">YOUR BAG IS EMPTY</span>
              <h1 class="empty-box__title">سبد سفارش شما در حال حاضر خالی است.</h1>
              <p class="empty-box__desc">
                کالکشن‌های فردا پاتری را مرور کنید و آثار دست‌ساز مورد نظرتان را به سبد سفارش اضافه نمایید.
              </p>
              <div style="display:flex; gap:12px; flex-wrap:wrap; justify-content:center;">
                <a href="#archive" class="btn btn--primary">مشاهده آرشیو آثار</a>
                <a href="#collections" class="btn btn--outline">مرور کالکشن‌ها</a>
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
                کد ${escapeHTML(piece.sku)} &nbsp;·&nbsp; مجموعه ${escapeHTML(col ? col.titleFa : '')} &nbsp;·&nbsp; ${escapeHTML(piece.availabilityLabelFa)}
              </div>
              <div class="cart-item__controls">
                <div class="mini-stepper">
                  <button type="button" data-cart-delta="${piece.id}:1" aria-label="افزایش">+</button>
                  <span>${toFaDigits(entry.qty)}</span>
                  <button type="button" data-cart-delta="${piece.id}:-1" aria-label="کاهش">−</button>
                </div>
                <button type="button" class="remove-btn" data-cart-remove="${piece.id}">حذف از سبد</button>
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
            <a href="#home">خانه</a>
            <span>›</span>
            <span>سبد سفارش</span>
          </nav>

          <div style="margin-bottom:28px;">
            <span class="en-display" style="font-size:0.74rem; color:var(--ink-muted); display:block; margin-bottom:4px; text-align:right;">ORDER BAG</span>
            <h1 class="fa-display" style="font-size:clamp(1.7rem, 2.8vw, 2.3rem); font-weight:700;">
              سبد سفارش شما (${toFaDigits(getCartCount())} اثر)
            </h1>
          </div>

          <div class="cart-layout">
            <!-- Right Column: Items + Gift Wrap + Discount -->
            <div style="display:flex; flex-direction:column; gap:20px;">
              <div class="cart-box">
                ${itemsHTML}
              </div>

              <div style="border:1px solid var(--border-light); background:var(--bg-white); padding:20px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:14px;">
                <label style="display:flex; align-items:center; gap:10px; cursor:pointer; font-size:0.88rem;">
                  <input type="checkbox" id="giftWrapToggle" ${state.giftWrap ? 'checked' : ''} style="accent-color:var(--ink-primary); width:16px; height:16px;" />
                  <span>بسته‌بندی هدیه با کارت دست‌نویس داستان اثر (رایگان)</span>
                </label>
                <span style="font-size:0.78rem; color:var(--ink-muted);">امکان درج متن دلخواه در مرحله بعد</span>
              </div>

              <div style="border:1px solid var(--border-light); background:var(--bg-white); padding:20px;">
                <label for="discountInput" class="field-label">کد تخفیف (برای تست: <span class="en">FARDA10</span>)</label>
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
                      ? '<button type="button" class="btn btn--sm" style="border-color:var(--border-light);" id="clearDiscountBtn">حذف</button>'
                      : ''
                  }
                </div>
                ${
                  totals.discountMeta
                    ? `<p style="font-size:0.8rem; color:var(--accent-sage); margin-top:8px;">✓ ${escapeHTML(totals.discountMeta.labelFa)} اعمال شد.</p>`
                    : ''
                }
              </div>
            </div>

            <!-- Left Column: Shipping Method + Order Summary -->
            <aside class="cart-summary-panel">
              <h2 class="fa-display" style="font-size:1.15rem; font-weight:700;">روش ارسال و خلاصه سفارش</h2>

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
                  <span>جمع کل آثار</span>
                  <span>${formatPrice(totals.subtotal)} تومان</span>
                </div>
                ${
                  totals.discountAmount > 0
                    ? `
                  <div class="summary-line" style="color:var(--accent-sage);">
                    <span>تخفیف (${escapeHTML(state.discountCode)})</span>
                    <span>− ${formatPrice(totals.discountAmount)} تومان</span>
                  </div>
                `
                    : ''
                }
                <div class="summary-line">
                  <span>هزینه بسته‌بندی ضدضربه و ارسال</span>
                  <span>${totals.isFreeShipping ? 'رایگان' : `${formatPrice(totals.shippingCost)} تومان`}</span>
                </div>
                <div class="summary-line summary-line--total">
                  <span>مبلغ قابل پرداخت</span>
                  <span>${formatPrice(totals.total)} تومان</span>
                </div>
              </div>

              <a href="#checkout" class="btn btn--primary btn--full">ادامه و تکمیل اطلاعات ارسال ←</a>
              <a href="#archive" class="btn btn--outline btn--full btn--sm">ادامه مرور آثار</a>
            </aside>
          </div>
        </div>
      </div>
    `;
  }

  /* --- 8. CHECKOUT VIEW (Ready for Payment Gateway Integration) --- */
  function renderCheckout() {
    if (state.cart.length === 0) {
      return renderCart();
    }

    const totals = getCartTotals();

    return `
      <div class="page-offset">
        <div class="container">
          <nav class="breadcrumb">
            <a href="#home">خانه</a>
            <span>›</span>
            <a href="#cart">سبد سفارش</a>
            <span>›</span>
            <span>تکمیل اطلاعات و پرداخت</span>
          </nav>

          <div style="margin-bottom:28px;">
            <span class="en-display" style="font-size:0.74rem; color:var(--ink-muted); display:block; margin-bottom:4px; text-align:right;">CHECKOUT & SHIPPING</span>
            <h1 class="fa-display" style="font-size:clamp(1.7rem, 2.8vw, 2.25rem); font-weight:700;">تکمیل اطلاعات ارسال و ثبت سفارش</h1>
          </div>

          <form id="checkoutForm" class="cart-layout">
            <!-- Recipient & Payment Form -->
            <div class="cart-box" style="display:flex; flex-direction:column; gap:26px;">
              <div>
                <h2 class="fa-display" style="font-size:1.1rem; font-weight:700; margin-bottom:16px;">۱. مشخصات تحویل‌گیرنده</h2>
                <div class="form-grid">
                  <div>
                    <label class="field-label" for="coName">نام و نام خانوادگی *</label>
                    <input type="text" id="coName" name="fullName" class="field-input" required placeholder="مثلاً: سارا محمدی" />
                  </div>
                  <div>
                    <label class="field-label" for="coPhone">شماره موبایل *</label>
                    <input type="tel" id="coPhone" name="phone" class="field-input en" required placeholder="09123456789" />
                  </div>
                  <div>
                    <label class="field-label" for="coEmail">نشانی ایمیل (برای ارسال رسید)</label>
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
                    <label class="field-label" for="coNote">یادداشت سفارش / متن کارت هدیه</label>
                    <input type="text" id="coNote" name="note" class="field-input" placeholder="زمان مناسب تحویل یا متن کارت هدیه..." />
                  </div>
                </div>
              </div>

              <div style="border-top:1px solid var(--border-light); padding-top:22px;">
                <h2 class="fa-display" style="font-size:1.1rem; font-weight:700; margin-bottom:14px;">۲. روش پرداخت</h2>
                <div style="display:flex; flex-direction:column; gap:10px;">
                  <label class="shipping-option is-selected">
                    <input type="radio" name="paymentMethod" value="gateway" checked />
                    <div>
                      <span class="shipping-option__title">پرداخت آنلاین از طریق درگاه بانکی (زرین‌پال / شاپرک)</span>
                      <span class="shipping-option__meta">آماده اتصال به درگاه پرداخت — در نسخه دمو، سفارش بلافاصله با کد پیگیری ثبت می‌شود.</span>
                    </div>
                  </label>
                  <label class="shipping-option">
                    <input type="radio" name="paymentMethod" value="transfer" />
                    <div>
                      <span class="shipping-option__title">کارت‌به‌کارت مستقیم و هماهنگی با کارگاه فردا</span>
                      <span class="shipping-option__meta">شماره کارت پس از ثبت سفارش در رسید نهایی نمایش داده می‌شود.</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <!-- Order Summary Sidebar -->
            <aside class="cart-summary-panel">
              <h2 class="fa-display" style="font-size:1.1rem; font-weight:700;">خلاصه نهایی سفارش</h2>

              <div style="display:flex; flex-direction:column; gap:12px;">
                ${state.cart
                  .map((entry) => {
                    const p = getPiece(entry.pieceId);
                    if (!p) return '';
                    return `
                      <div style="display:flex; justify-content:space-between; gap:12px; font-size:0.84rem; align-items:center;">
                        <div style="display:flex; align-items:center; gap:10px;">
                          <img src="${escapeHTML(p.images[0].src)}" alt="" style="width:44px; height:56px; object-fit:cover; border:1px solid var(--border-light);" />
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
                  <span>روش ارسال</span>
                  <span style="max-width:58%; text-align:left;">${escapeHTML(totals.shipping.titleFa.split('(')[0])}</span>
                </div>
                ${
                  state.giftWrap
                    ? `<div class="summary-line"><span>بسته‌بندی هدیه و کارت داستان</span><span>رایگان ✓</span></div>`
                    : ''
                }
                <div class="summary-line">
                  <span>جمع آثار</span>
                  <span>${formatPrice(totals.subtotal)} تومان</span>
                </div>
                ${
                  totals.discountAmount > 0
                    ? `<div class="summary-line" style="color:var(--accent-sage);"><span>تخفیف</span><span>− ${formatPrice(totals.discountAmount)} تومان</span></div>`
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

              <button type="submit" class="btn btn--primary btn--full">ثبت نهایی سفارش و صدور رسید</button>
              <a href="#cart" class="btn btn--outline btn--full btn--sm">بازگشت به سبد سفارش</a>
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
              <a href="#home" class="btn btn--primary">بازگشت به صفحه اصلی</a>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="page-offset">
        <div class="container">
          <div class="receipt-card">
            <span class="receipt-code">ORDER #${escapeHTML(order.id)}</span>
            <h1 class="fa-display" style="font-size:1.75rem; font-weight:700; margin-bottom:10px;">
              سفارش شما با موفقیت در کارگاه فردا ثبت شد
            </h1>
            <p style="font-size:0.92rem; color:var(--ink-secondary); margin-bottom:26px;">
              سپاس از انتخاب شما، ${escapeHTML(order.customer.fullName)} عزیز. تیم کارگاه فردا برای هماهنگی نهایی بسته‌بندی و ارسال با شماره <span class="en">${escapeHTML(order.customer.phone)}</span> تماس خواهد گرفت.
            </p>

            <div class="dossier-table" style="margin-bottom:26px;">
              <div class="dossier-row">
                <span class="dossier-row__label">تاریخ ثبت</span>
                <span class="dossier-row__val">${escapeHTML(order.dateFa)}</span>
              </div>
              <div class="dossier-row">
                <span class="dossier-row__label">روش ارسال</span>
                <span class="dossier-row__val">${escapeHTML(order.shippingTitle)}</span>
              </div>
              <div class="dossier-row">
                <span class="dossier-row__label">نشانی تحویل</span>
                <span class="dossier-row__val">${escapeHTML(order.customer.city)} — ${escapeHTML(order.customer.address)}</span>
              </div>
              <div class="dossier-row">
                <span class="dossier-row__label">روش پرداخت</span>
                <span class="dossier-row__val">${order.paymentMethod === 'gateway' ? 'درگاه آنلاین (تاییدشده — نسخه دمو)' : 'کارت‌به‌کارت مستقیم با کارگاه'}</span>
              </div>
              ${
                order.giftWrap
                  ? `<div class="dossier-row"><span class="dossier-row__label">بسته‌بندی هدیه</span><span class="dossier-row__val">فعال به همراه کارت داستان اثر</span></div>`
                  : ''
              }
            </div>

            <h2 class="fa-display" style="font-size:1.05rem; font-weight:700; margin-bottom:14px;">اقلام سفارش</h2>
            <div style="border:1px solid var(--border-light); padding:16px 20px; margin-bottom:24px;">
              ${order.items
                .map(
                  (item) => `
                <div style="display:flex; justify-content:space-between; padding-block:8px; border-bottom:1px dashed var(--border-light); font-size:0.88rem;">
                  <span>${escapeHTML(item.titleFa)} (<span class="en">${escapeHTML(item.sku)}</span>) × ${toFaDigits(item.qty)}</span>
                  <strong>${formatPrice(item.price * item.qty)} تومان</strong>
                </div>
              `
                )
                .join('')}
              <div style="display:flex; justify-content:space-between; padding-top:14px; font-size:1.05rem; font-weight:700;">
                <span>جمع کل پرداختی</span>
                <span>${formatPrice(order.total)} تومان</span>
              </div>
            </div>

            <div class="no-print" style="display:flex; gap:12px; flex-wrap:wrap;">
              <button type="button" class="btn btn--primary" onclick="window.print()">چاپ یا ذخیره PDF رسید</button>
              <a href="#home" class="btn btn--outline">بازگشت به گالری فردا</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* --- 10. BESPOKE COMMISSION / CUSTOM ORDER PAGE --- */
  function renderCommission() {
    return `
      <div class="page-offset">
        <div class="container">
          <nav class="breadcrumb">
            <a href="#home">خانه</a>
            <span>›</span>
            <span>سفارش اختصاصی</span>
          </nav>

          <header class="archive-header">
            <span class="archive-header__en">BESPOKE & HOSPITALITY COMMISSIONS</span>
            <h1 class="archive-header__title">سفارش اختصاصی و همکاری با پروژه‌ها</h1>
            <p class="section-head__desc" style="margin-inline:auto;">
              طراحی و ساخت ظروف اختصاصی برای فضاهای مسکونی، معماران داخلی، گالری‌ها و کافه‌رستوران‌ها با انتخاب نوع خاک، ابعاد و طیف لعاب.
            </p>
          </header>

          <div class="commission-grid">
            <div style="display:flex; flex-direction:column; gap:20px;">
              <div style="aspect-ratio:4/5; border:1px solid var(--border-light); overflow:hidden; background:var(--bg-studio);">
                <img src="assets/images/col-earth-ochre.jpg" alt="سفارش اختصاصی فردا پاتری" style="width:100%; height:100%; object-fit:cover;" />
              </div>
              <div class="dossier-table">
                <div class="dossier-row">
                  <span class="dossier-row__label">زمان آماده‌سازی سفارش‌های تکی</span>
                  <span class="dossier-row__val">۲ تا ۳ هفته کاری</span>
                </div>
                <div class="dossier-row">
                  <span class="dossier-row__label">ست‌های کافه و رستوران</span>
                  <span class="dossier-row__val">۴ تا ۶ هفته کاری + تست لعاب</span>
                </div>
                <div class="dossier-row">
                  <span class="dossier-row__label">ارتباط مستقیم با کارگاه</span>
                  <span class="dossier-row__val en">${escapeHTML(DATA.brand.email)}</span>
                </div>
              </div>
            </div>

            <div class="cart-box" id="commissionFormWrap">
              <h2 class="fa-display" style="font-size:1.2rem; font-weight:700; margin-bottom:6px;">فرم ثبت درخواست سفارش اختصاصی</h2>
              <p style="font-size:0.86rem; color:var(--ink-muted); margin-bottom:22px;">
                ایده، ابعاد یا حال‌وهوای فضای خود را شرح دهید تا پیش‌طرح، نمونه لعاب و برآورد زمان برایتان ارسال شود.
              </p>

              <form id="commissionForm" class="form-grid">
                <div>
                  <label class="field-label" for="cmName">نام و نام خانوادگی / نام مجموعه *</label>
                  <input type="text" id="cmName" required class="field-input" placeholder="نام شما یا نام کافه/استودیو" />
                </div>
                <div>
                  <label class="field-label" for="cmPhone">شماره تماس یا واتساپ *</label>
                  <input type="tel" id="cmPhone" required class="field-input en" placeholder="0912..." />
                </div>
                <div>
                  <label class="field-label" for="cmType">نوع اثر یا پروژه</label>
                  <select id="cmType" class="field-select">
                    <option>گلدان یا حجم دکوراتیو تک‌نسخه</option>
                    <option>ست ظروف سرو خانگی (۴ تا ۱۲ نفره)</option>
                    <option>ست ماگ و ظروف کافه / رستوران</option>
                    <option>آثار حجمی برای پروژه معماری و گالری</option>
                  </select>
                </div>
                <div>
                  <label class="field-label" for="cmGlaze">حال‌وهوای رنگ و لعاب دلخواه</label>
                  <select id="cmGlaze" class="field-select">
                    <option>خاکستر و سنگ‌آهک مات (Ash & Monolith)</option>
                    <option>شیری نقطه‌دار با لبه خام (Still Morning)</option>
                    <option>اکسید قهوه‌ای سوخته و اخرا (Earth Memory)</option>
                    <option>ذغالی و طیف خاکی (Quiet Table)</option>
                  </select>
                </div>
                <div class="form-grid__full">
                  <label class="field-label" for="cmDetails">توضیحات، ابعاد حدودی یا داستان پروژه *</label>
                  <textarea id="cmDetails" rows="4" required class="field-textarea" placeholder="تعداد تقریبی، ابعاد مدنظر یا ویژگی‌های فضایی که اثر در آن قرار می‌گیرد..."></textarea>
                </div>
                <div class="form-grid__full">
                  <button type="submit" class="btn btn--primary btn--full">ارسال درخواست سفارش اختصاصی</button>
                </div>
              </form>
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
          <p class="empty-box__desc">سبد سفارش شما خالی است.</p>
          <a href="#archive" class="btn btn--outline btn--sm" data-close-overlays>مشاهده آثار</a>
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
              <a href="#piece/${p.id}" data-close-overlays style="font-weight:700; font-size:0.9rem; display:block; margin-bottom:2px;">
                ${escapeHTML(p.titleFa)}
              </a>
              <div style="font-size:0.82rem; color:var(--ink-muted); margin-bottom:8px;">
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
      <div style="display:flex; justify-content:space-between; font-weight:700; font-size:0.95rem;">
        <span>جمع آثار</span>
        <span>${formatPrice(totals.subtotal)} تومان</span>
      </div>
      <a href="#checkout" class="btn btn--primary btn--full" data-close-overlays>تسویه و تکمیل سفارش</a>
      <a href="#cart" class="btn btn--outline btn--full btn--sm" data-close-overlays>مشاهده صفحه کامل سبد</a>
    `;
  }

  function renderWishlistDrawer() {
    const body = document.getElementById('wishlistDrawerBody');
    if (state.wishlist.length === 0) {
      body.innerHTML = `
        <div class="empty-box" style="padding:48px 12px;">
          <p class="empty-box__desc">هنوز اثری را نشان نکرده‌اید. روی علامت قلب کنار هر اثر بزنید تا اینجا ذخیره شود.</p>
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
              <a href="#piece/${p.id}" data-close-overlays style="font-weight:700; font-size:0.9rem; display:block;">${escapeHTML(p.titleFa)}</a>
              <span style="font-size:0.82rem; color:var(--ink-muted); display:block; margin-bottom:8px;">${formatPrice(p.price)} تومان</span>
              <div style="display:flex; gap:10px; align-items:center;">
                <button type="button" class="btn btn--primary btn--sm" style="padding:6px 12px; font-size:0.78rem;" data-cart-delta="${p.id}:1">+ افزودن به سبد</button>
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
    const q = (query || '').trim().toLowerCase();
    const matches = q
      ? DATA.pieces.filter((p) => {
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
        })
      : DATA.pieces.slice(0, 4);

    if (matches.length === 0) {
      container.innerHTML = `<p style="grid-column:1/-1; color:var(--ink-muted); font-size:0.9rem;">اثری مطابق با «${escapeHTML(query)}» یافت نشد.</p>`;
      return;
    }

    container.innerHTML = matches
      .map(
        (p) => `
      <a href="#piece/${p.id}" data-close-overlays style="display:flex; flex-direction:column; gap:8px; background:var(--bg-white); border:1px solid var(--border-light); padding:10px;">
        <img src="${escapeHTML(p.images[0].src)}" alt="${escapeHTML(p.titleFa)}" style="width:100%; aspect-ratio:3/4; object-fit:cover; background:var(--bg-studio-cool);" />
        <strong style="font-size:0.86rem;">${escapeHTML(p.titleFa)}</strong>
        <span style="font-size:0.78rem; color:var(--ink-muted);">${formatPrice(p.price)} تومان</span>
      </a>
    `
      )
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

  function updateHeaderState() {
    const { route } = parseHash();
    const isOverHero = route === 'home' && window.scrollY < 72;
    headerEl.classList.toggle('is-over-hero', isOverHero);
    document.body.classList.toggle('is-checkout-flow', route === 'cart' || route === 'checkout');

    document.querySelectorAll('.header-nav__link').forEach((link) => {
      const nav = link.getAttribute('data-nav');
      const active =
        nav === route ||
        (nav === 'collections' && route === 'collection') ||
        (nav === 'archive' && route === 'piece');
      link.classList.toggle('is-active', active);
    });
  }

  function renderCurrentRoute(preserveScroll = false) {
    const { route, param, params } = parseHash();

    if (route === 'archive' && !preserveScroll) {
      if (params.get('category')) state.archive.category = params.get('category');
      if (params.get('collection')) state.archive.collection = params.get('collection');
      if (params.get('tag')) state.archive.chip = params.get('tag');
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
      case 'cart':
        html = renderCart();
        break;
      case 'checkout':
        html = renderCheckout();
        break;
      case 'receipt':
        html = renderReceipt(param);
        break;
      case 'commission':
        html = renderCommission();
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
     OVERLAY CONTROLS & INFO MODALS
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
      title: 'راهنمای بسته‌بندی و ارسال ضدضربه',
      body: `
        <p>تمامی آثار سرامیکی فردا پاتری پیش از ارسال با لایه‌های حبابی ضخیم، فوم محافظ و کارتن پنج‌لایه بسته‌بندی می‌شوند تا در برابر ضربه کاملاً ایمن باشند.</p>
        <p style="margin-top:12px;">• <strong>تهران:</strong> ارسال با پیک اختصاصی کارگاه طی ۱ تا ۲ روز کاری (امکان تحویل حضوری نیز فراهم است).</p>
        <p style="margin-top:6px;">• <strong>سراسر ایران:</strong> ارسال با پست پیشتاز ویژه طی ۳ تا ۵ روز کاری — رایگان برای سفارش‌های بالای ۱۰ میلیون تومان.</p>
      `
    },
    care: {
      title: 'اصول نگهداری از ظروف استون‌ور دست‌ساز',
      body: `
        <p>ظروف استون‌ور فردا در دمای بالای ۱۲۲۰ تا ۱۲۴۰ درجه پخته شده‌اند و مقاومت بالایی در برابر رطوبت و استفاده‌ی روزمره دارند.</p>
        <p style="margin-top:12px;">• برای حفظ بافت مات و لطافت لعاب‌های معدنی، شست‌وشوی دستی با آب ولرم و اسفنج نرم پیشنهاد می‌شود.</p>
        <p style="margin-top:6px;">• از انتقال ناگهانی ظرف از یخچال به فر داغ (شوک حرارتی) خودداری نمایید.</p>
      `
    },
    returns: {
      title: 'قوانین تعویض و ضمانت سلامت ارسال',
      body: `
        <p>سلامت فیزیکی تمامی آثار تا لحظه‌ی تحویل توسط کارگاه فردا تضمین می‌شود. در صورت بروز هرگونه شکستگی یا آسیب احتمالی هنگام حمل‌ونقل، کافی است تا ۲۴ ساعت پس از تحویل تصویر بسته را ارسال کنید تا قطعه جایگزین ساخته و ارسال شود یا مبلغ کامل عودت گردد.</p>
        <p style="margin-top:12px;">همچنین به دلیل دست‌ساز بودن تمامی آثار، تفاوت‌های میلی‌متری در بافت لعاب و فرم، بخشی از اصالت و شناسنامه‌ی هر اثر است.</p>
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
     EVENT BINDING (DELEGATED + VIEW-SPECIFIC)
     ======================================================================== */
  function bindViewEvents() {
    // Archive select dropdowns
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

    // Share Piece Link
    const shareBtn = document.getElementById('sharePieceBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href).catch(() => {});
        }
        showToast('لینک این اثر کپی شد.');
      });
    }

    // Cart page controls
    const giftToggle = document.getElementById('giftWrapToggle');
    if (giftToggle) {
      giftToggle.addEventListener('change', () => {
        state.giftWrap = giftToggle.checked;
        saveJSON('farda_gift_wrap', state.giftWrap);
        showToast(state.giftWrap ? 'بسته‌بندی هدیه رایگان فعال شد.' : 'بسته‌بندی هدیه غیرفعال شد.');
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
          showToast(`کد تخفیف ${val} با موفقیت اعمال شد.`);
          renderCurrentRoute(true);
        } else {
          showToast('کد تخفیف معتبر نیست. می‌توانید از FARDA10 استفاده کنید.');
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

    // Checkout form submission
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

        // Clear cart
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

    // Commission form submission
    const commissionForm = document.getElementById('commissionForm');
    if (commissionForm) {
      commissionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('cmName').value;
        const type = document.getElementById('cmType').value;
        document.getElementById('commissionFormWrap').innerHTML = `
          <div class="empty-box" style="padding:36px 12px;">
            <span class="receipt-code">COMMISSION RECEIVED</span>
            <h2 class="empty-box__title">درخواست شما با موفقیت ثبت شد</h2>
            <p class="empty-box__desc">
              سپاس ${escapeHTML(name)} عزیز. درخواست «${escapeHTML(type)}» به کارگاه فردا ارسال شد و ظرف ۴۸ ساعت با شما برای بررسی نمونه لعاب و ابعاد تماس می‌گیریم.
            </p>
            <a href="#collections" class="btn btn--primary">مرور کالکشن‌های موجود</a>
          </div>
        `;
        showToast('درخواست سفارش اختصاصی شما ثبت شد.');
      });
    }
  }

  /* --- Global Delegated Click Listener --- */
  document.addEventListener('click', (e) => {
    const target = e.target;

    // Close overlays
    if (target.closest('[data-close-overlays]')) {
      closeAllOverlays();
      return;
    }

    // Info modal triggers
    const infoBtn = target.closest('[data-info-modal]');
    if (infoBtn) {
      openInfoModal(infoBtn.getAttribute('data-info-modal'));
      return;
    }

    // Home filter chips
    const homeChip = target.closest('[data-home-chip]');
    if (homeChip) {
      state.homeChip = homeChip.getAttribute('data-home-chip');
      renderCurrentRoute(true);
      return;
    }

    // Archive filter chips
    const archiveChip = target.closest('[data-archive-chip]');
    if (archiveChip) {
      state.archive.chip = archiveChip.getAttribute('data-archive-chip');
      renderCurrentRoute(true);
      return;
    }

    // Archive grid density toggle
    const densityBtn = target.closest('[data-density]');
    if (densityBtn) {
      state.archive.density = densityBtn.getAttribute('data-density');
      renderCurrentRoute(true);
      return;
    }

    // Card angle preview arrows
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

    // Piece detail gallery thumbnails
    const pieceImgBtn = target.closest('[data-piece-img]');
    if (pieceImgBtn) {
      state.pieceGalleryIndex = Number(pieceImgBtn.getAttribute('data-piece-img')) || 0;
      renderCurrentRoute(true);
      return;
    }

    // Lightbox trigger
    const lightboxTrigger = target.closest('[data-lightbox-src]');
    if (lightboxTrigger) {
      const src = lightboxTrigger.getAttribute('data-lightbox-src');
      const modal = document.getElementById('lightboxModal');
      document.getElementById('lightboxImg').src = src;
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      return;
    }

    // Accordion toggle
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

    // Cart add / stepper delta
    const cartDeltaBtn = target.closest('[data-cart-delta]');
    if (cartDeltaBtn) {
      e.preventDefault();
      const [pieceId, deltaStr] = cartDeltaBtn.getAttribute('data-cart-delta').split(':');
      addToCart(pieceId, Number(deltaStr));
      renderCurrentRoute(true);
      return;
    }

    // Cart remove
    const cartRemoveBtn = target.closest('[data-cart-remove]');
    if (cartRemoveBtn) {
      removeFromCart(cartRemoveBtn.getAttribute('data-cart-remove'));
      renderCurrentRoute(true);
      return;
    }

    // Wishlist toggle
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
    // Populate collections inside mobile menu drawer
    document.getElementById('menuCollectionsList').innerHTML = DATA.collections
      .map(
        (c) => `
      <a href="#collection/${c.slug}" data-close-overlays style="display:flex; justify-content:space-between; align-items:center;">
        <span>${escapeHTML(c.numberFa)} — ${escapeHTML(c.titleFa)}</span>
        <span class="en" style="font-size:0.72rem; color:var(--ink-muted); letter-spacing:0.12em;">${escapeHTML(c.titleEn)}</span>
      </a>
    `
      )
      .join('');

    document.getElementById('openMenuBtn').addEventListener('click', () => openOverlay('menuDrawer'));
    document.getElementById('openCartBtn').addEventListener('click', () => {
      renderCartDrawer();
      openOverlay('cartDrawer');
    });
    document.getElementById('openWishlistBtn').addEventListener('click', () => {
      renderWishlistDrawer();
      openOverlay('wishlistDrawer');
    });
    document.getElementById('openSearchBtn').addEventListener('click', () => {
      openOverlay('searchModal');
      const input = document.getElementById('searchInput');
      renderSearchResults(input.value);
      setTimeout(() => input.focus(), 120);
    });

    document.getElementById('searchInput').addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });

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

    // Newsletter form
    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletterEmail');
      if (email.value.trim()) {
        showToast('عضویت شما در خبرنامه کوره فردا با موفقیت ثبت شد.');
        email.value = '';
      }
    });

    // Floating Studio Concierge
    const popover = document.getElementById('conciergePopover');
    document.getElementById('conciergeToggle').addEventListener('click', () => {
      popover.classList.toggle('is-open');
    });
    document.getElementById('closeConciergeBtn').addEventListener('click', () => {
      popover.classList.remove('is-open');
    });
    document.getElementById('conciergeCommissionLink').addEventListener('click', () => {
      popover.classList.remove('is-open');
    });
    document.getElementById('copyWhatsAppBtn').addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(DATA.brand.whatsapp).catch(() => {});
      }
      showToast(`شماره واتساپ کارگاه (${DATA.brand.whatsapp}) کپی شد.`);
      popover.classList.remove('is-open');
    });

    // Escape closes overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });

    window.addEventListener('scroll', updateHeaderState, { passive: true });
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
