(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  // اطلاعات کامل ۷ استایل روی سکوی چرخان ۳۶۰ درجه (همراه کلیدواژه‌های جست‌وجوی واقعی)
  const LOOKS = [
    {
      code: 'LOOK 07',
      title: 'ست VG7',
      subtitle: 'دورس نیم‌زیپ طوسی روشن و اسلش ست',
      keywords: 'vg7 look 07 طوسی خاکستری روشن نیم زیپ دورس اسلش سفید ست ورزشی روزمره',
      price: 3480000,
      priceFormatted: '۳,۴۸۰,۰۰۰ تومان',
      image: 'assets/looks/look-01.png?v=15'
    },
    {
      code: 'LOOK 01',
      title: 'ست پولوبافت VG1',
      subtitle: 'پولوشرت بافت سبز کله‌غازی و شلوار کرم',
      keywords: 'vg1 look 01 پولو بافت پولوشرت سبز کله غازی تیره شلوار کرم پارچه ای کلاسیک',
      price: 3890000,
      priceFormatted: '۳,۸۹۰,۰۰۰ تومان',
      image: 'assets/looks/look-03.png?v=15'
    },
    {
      code: 'LOOK 02',
      title: 'ست جین شرپا VG2',
      subtitle: 'کت جین آبی یقه‌خز شرپا و جین مشکی',
      keywords: 'vg2 look 02 کت جین آبی یقه خز شرپا تیشرت سفید شلوار مشکی کژوال',
      price: 4650000,
      priceFormatted: '۴,۶۵۰,۰۰۰ تومان',
      image: 'assets/looks/look-06.png?v=15'
    },
    {
      code: 'LOOK 03',
      title: 'ست ترک‌ژاکت VG3',
      subtitle: 'ترک‌ژاکت سرمه‌ای-زرشکی رترو و شلوار مشکی',
      keywords: 'vg3 look 03 ترک ژاکت بادگیر سرمه ای قرمز زرشکی رترو اسپرت شلوار مشکی',
      price: 3950000,
      priceFormatted: '۳,۹۵۰,۰۰۰ تومان',
      image: 'assets/looks/look-05.png?v=15'
    },
    {
      code: 'LOOK 04',
      title: 'ست هودی اسپرسو VG4',
      subtitle: 'هودی اورسایز قهوه‌ای اسپرسو و اسلش زغالی',
      keywords: 'vg4 look 04 هودی قهوه ای اسپرسو تیره اورسایز اسلش زغالی طوسی تیره',
      price: 3590000,
      priceFormatted: '۳,۵۹۰,۰۰۰ تومان',
      image: 'assets/looks/look-04.png?v=15'
    },
    {
      code: 'LOOK 05',
      title: 'ست بامبر زغالی VG5',
      subtitle: 'کاپشن بامبر زیپ‌دار زغالی و شلوار واید مشکی',
      keywords: 'vg5 look 05 کاپشن بامبر طوسی تیره زغالی زیپ دار تیشرت سفید شلوار مشکی واید',
      price: 4290000,
      priceFormatted: '۴,۲۹۰,۰۰۰ تومان',
      image: 'assets/looks/look-07.png?v=15'
    },
    {
      code: 'LOOK 06',
      title: 'ست سرمه‌ای VG6',
      subtitle: 'هودی و شلوار اورسایز سرمه‌ای تیره',
      keywords: 'vg6 look 06 هودی سرمه ای آبی تیره اورسایز شلوار اسلش سرمه ای ست کامل',
      price: 3680000,
      priceFormatted: '۳,۶۸۰,۰۰۰ تومان',
      image: 'assets/looks/look-02.png?v=15'
    }
  ];

  const COUNT = LOOKS.length;
  const STEP_ANGLE = (Math.PI * 2) / COUNT;

  // تبدیل اعداد و نرمال‌سازی حروف فارسی/عربی/انگلیسی برای جست‌وجوی دقیق
  const toPersianDigits = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
  const toEnglishDigits = (s) =>
    String(s)
      .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
      .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

  function normalizeText(str) {
    return toEnglishDigits(str || '')
      .toLowerCase()
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/\u200c/g, ' ') // نیم‌فاصله به فاصله معمولی تا هم «سرمه‌ای» هم «سرمه ای» پیدا شود
      .replace(/\s+/g, ' ')
      .trim();
  }

  // عناصر سکوی چرخان
  const stage = $('#turntableStage');
  const podiumRing = $('.podium-ring');
  const items = $$('.orbit-item');
  const lookCaption = $('.look-caption');
  const lookCodeEl = $('#lookCode');
  const lookTitleEl = $('#lookTitle');
  const lookPriceEl = $('#lookPrice');
  const dotsWrap = $('#lookDots');
  const autoplayBtn = $('#autoplayToggle');
  const autoplayText = $('#autoplayText');

  // ساخت دات‌های ناوبری برای هر ۷ استایل
  LOOKS.forEach((look, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'look-dot' + (idx === 0 ? ' is-active' : '');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `${look.code} — ${look.title}`);
    dot.addEventListener('click', () => {
      markInteracted();
      snapToIndex(idx);
    });
    dotsWrap.appendChild(dot);
  });
  const dots = $$('.look-dot');

  // وضعیت فیزیک چرخش ۳۶۰ درجه
  let currentAngle = 0;
  let targetAngle = 0;
  let angularVelocity = 0;
  let isDragging = false;
  let dragMoved = false;
  let lastPointerX = 0;
  let lastMoveTime = 0;
  let mode = 'autoplay';
  let autoPlayEnabled = true;
  let idleResumeTimer = null;
  let activeIndex = 0;

  let geom = {
    rx: 380,
    ry: 68,
    centerY: 420,
    modelHeight: 450
  };

  function updateGeometry() {
    const rect = stage.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const isMobile = w < 760;
    const isTablet = w >= 760 && w < 1024;

    geom.rx = isMobile ? Math.min(w * 0.37, 175) : isTablet ? w * 0.36 : Math.min(w * 0.355, 430);
    geom.ry = isMobile ? 42 : isTablet ? 58 : 74;
    geom.centerY = isMobile ? h - 86 : h - 112;
    geom.modelHeight = isMobile
      ? Math.min(Math.max(h * 0.72, 275), 335)
      : Math.min(Math.max(h * 0.77, 360), 470);

    stage.style.setProperty('--model-h', `${Math.round(geom.modelHeight)}px`);
  }

  updateGeometry();
  window.addEventListener('resize', updateGeometry, { passive: true });

  function normalizeDelta(a) {
    let d = (a + Math.PI) % (Math.PI * 2);
    if (d < 0) d += Math.PI * 2;
    return d - Math.PI;
  }

  function snapToIndex(index) {
    const desiredBase = -index * STEP_ANGLE;
    const delta = normalizeDelta(desiredBase - currentAngle);
    targetAngle = currentAngle + delta;
    mode = 'snap';
    scheduleAutoResume(4800);
  }

  function stepBy(dir) {
    const nearestIdx = (((Math.round(-currentAngle / STEP_ANGLE) % COUNT) + COUNT) % COUNT);
    const nextIdx = (nearestIdx + dir + COUNT) % COUNT;
    snapToIndex(nextIdx);
  }

  function markInteracted() {
    stage.classList.add('has-interacted');
  }

  function scheduleAutoResume(delay = 4200) {
    clearTimeout(idleResumeTimer);
    if (!autoPlayEnabled) return;
    idleResumeTimer = setTimeout(() => {
      if (!isDragging && autoPlayEnabled) {
        mode = 'autoplay';
      }
    }, delay);
  }

  function updateActiveLookUI(frontIdx) {
    if (frontIdx === activeIndex) return;
    activeIndex = frontIdx;
    const look = LOOKS[frontIdx];

    lookCaption.classList.add('is-switching');
    setTimeout(() => {
      lookCodeEl.textContent = look.code;
      lookTitleEl.textContent = look.title;
      lookPriceEl.textContent = look.priceFormatted;
      lookCaption.classList.remove('is-switching');
    }, 110);

    dots.forEach((d, idx) => d.classList.toggle('is-active', idx === frontIdx));
  }

  // حلقه رندر ۶۰ فریم بر ثانیه مدار سه‌بعدی با فوکوس و بلور عمق میدان واقعی
  let lastFrameTime = performance.now();

  function tick(now) {
    const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;

    if (mode === 'autoplay' && autoPlayEnabled && !isDragging) {
      currentAngle -= 0.26 * dt;
    } else if (mode === 'inertia') {
      currentAngle += angularVelocity * dt;
      angularVelocity *= Math.pow(0.045, dt);
      if (Math.abs(angularVelocity) < 0.18) {
        const nearestIdx = (((Math.round(-currentAngle / STEP_ANGLE) % COUNT) + COUNT) % COUNT);
        const desiredBase = -nearestIdx * STEP_ANGLE;
        targetAngle = currentAngle + normalizeDelta(desiredBase - currentAngle);
        mode = 'snap';
      }
    } else if (mode === 'snap') {
      const diff = targetAngle - currentAngle;
      currentAngle += diff * Math.min(1, dt * 8.5);
      if (Math.abs(diff) < 0.0015) {
        currentAngle = targetAngle;
        mode = autoPlayEnabled ? 'idle-wait' : 'idle';
      }
    }

    if (podiumRing) {
      const deg = (currentAngle * 180) / Math.PI;
      podiumRing.style.setProperty('--disc-deg', `${deg.toFixed(2)}deg`);
    }

    let bestFrontIdx = 0;
    let maxDepth = -Infinity;

    for (let i = 0; i < COUNT; i++) {
      const theta = currentAngle + i * STEP_ANGLE;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);
      const depthNorm = (cosT + 1) * 0.5;

      const x = sinT * geom.rx;
      const footY = geom.centerY + cosT * geom.ry;
      // مقیاس از ۱.۰۰ برای مدلِ جلو شروع می‌شود تا هیچ‌وقت بزرگ‌نمایی بیش از ۱۰۰٪ (scale > 1) باعث نرمی تصویر نشود
      const scale = 0.66 + 0.34 * Math.pow(depthNorm, 1.08);
      const blurPx = depthNorm > 0.78 ? 0 : Math.pow(1 - depthNorm, 1.35) * 4.4;
      const brightness = 0.93 + 0.07 * depthNorm;
      const opacity = 0.78 + 0.22 * depthNorm;

      const el = items[i];
      const tx = Math.round(x * 2) / 2;
      const ty = Math.round((footY - geom.modelHeight) * 2) / 2;
      // برای مدلِ جلو (depthNorm > 0.996) از translate2D بدون scale اعشاری استفاده می‌کنیم تا تصویر با حداکثر کیفیت لبه و بدون تداخل لایه GPU رندر شود
      if (depthNorm > 0.996) {
        el.style.transform = `translate(${tx}px, ${ty}px) translateX(-50%)`;
      } else {
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0) translateX(-50%) scale(${scale.toFixed(3)})`;
      }
      el.style.zIndex = String(10 + Math.round(depthNorm * 20));
      el.style.filter = blurPx > 0.12
        ? `blur(${blurPx.toFixed(2)}px) brightness(${brightness.toFixed(2)})`
        : 'none';
      el.style.opacity = opacity.toFixed(3);

      if (cosT > maxDepth) {
        maxDepth = cosT;
        bestFrontIdx = i;
      }
    }

    items.forEach((el, idx) => el.classList.toggle('is-front', idx === bestFrontIdx));
    updateActiveLookUI(bestFrontIdx);

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);

  // کنترل‌های درگ موس و لمس موبایل، کلیک، چرخ موس و کیبورد
  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.buy-button, .stage-arrow')) return;
    isDragging = true;
    dragMoved = false;
    mode = 'dragging';
    angularVelocity = 0;
    lastPointerX = e.clientX;
    lastMoveTime = performance.now();
    stage.classList.add('is-dragging');
    clearTimeout(idleResumeTimer);
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const now = performance.now();
    const dx = e.clientX - lastPointerX;
    const dt = Math.max((now - lastMoveTime) / 1000, 0.004);

    if (Math.abs(dx) > 3) {
      dragMoved = true;
      markInteracted();
    }

    const sensitivity = window.innerWidth < 760 ? 0.0082 : 0.0048;
    const dAngle = dx * sensitivity;
    currentAngle += dAngle;
    angularVelocity = 0.65 * angularVelocity + 0.35 * (dAngle / dt);

    lastPointerX = e.clientX;
    lastMoveTime = now;
  }, { passive: true });

  function endPointerDrag() {
    if (!isDragging) return;
    isDragging = false;
    stage.classList.remove('is-dragging');

    if (dragMoved) {
      mode = 'inertia';
      scheduleAutoResume(4500);
    } else {
      scheduleAutoResume(3500);
    }
  }

  window.addEventListener('pointerup', endPointerDrag);
  window.addEventListener('pointercancel', endPointerDrag);

  items.forEach((item, idx) => {
    item.addEventListener('click', (e) => {
      if (dragMoved) {
        e.preventDefault();
        return;
      }
      markInteracted();
      snapToIndex(idx);
    });
  });

  stage.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      e.preventDefault();
      markInteracted();
      const delta = (e.deltaX || e.deltaY) * 0.0032;
      currentAngle -= delta;
      angularVelocity = -delta * 8;
      mode = 'inertia';
      scheduleAutoResume(4200);
    }
  }, { passive: false });

  $('#previousLook').addEventListener('click', () => {
    markInteracted();
    stepBy(-1);
  });

  $('#nextLook').addEventListener('click', () => {
    markInteracted();
    stepBy(1);
  });

  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      markInteracted();
      stepBy(1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      markInteracted();
      stepBy(-1);
    }
  });

  autoplayBtn.addEventListener('click', () => {
    autoPlayEnabled = !autoPlayEnabled;
    autoplayBtn.classList.toggle('is-playing', autoPlayEnabled);
    autoplayBtn.setAttribute('aria-pressed', String(autoPlayEnabled));
    autoplayText.textContent = autoPlayEnabled ? 'چرخش خودکار: فعال' : 'چرخش خودکار: متوقف';

    if (autoPlayEnabled) {
      mode = 'autoplay';
    } else {
      clearTimeout(idleResumeTimer);
      snapToIndex(activeIndex);
    }
  });

  // =========================================================
  // سبد خرید پویا، جست‌وجوی واقعی و منوهای کشویی
  // =========================================================
  const menu = $('#mobileMenu');
  const scrim = $('#scrim');
  const cartPanel = $('#cartPanel');
  const searchPanel = $('#searchPanel');
  const searchInput = $('#searchInput');
  const clearSearchBtn = $('#clearSearch');
  const searchResultsEl = $('#searchResults');
  const searchMetaEl = $('#searchMeta');
  const cartItemsEl = $('#cartItems');
  const emptyCartEl = $('#emptyCart');
  const cartSummaryEl = $('#cartSummary');
  const cartTotalText = $('#cartTotalText');
  const cartBadge = $('#cartBadge');
  const cartState = new Map();

  const formatToman = (num) => toPersianDigits(num.toLocaleString('en-US')) + ' تومان';

  function lockBody(locked) {
    document.body.style.overflow = locked ? 'hidden' : '';
  }

  function closeAllDrawers() {
    menu.classList.remove('active');
    cartPanel.classList.remove('active');
    searchPanel.classList.remove('active');
    scrim.classList.remove('active');
    menu.setAttribute('aria-hidden', 'true');
    cartPanel.setAttribute('aria-hidden', 'true');
    searchPanel.setAttribute('aria-hidden', 'true');
    $('#menuToggle').setAttribute('aria-expanded', 'false');
    lockBody(false);
  }

  function openMenu() {
    menu.classList.add('active');
    scrim.classList.add('active');
    menu.setAttribute('aria-hidden', 'false');
    $('#menuToggle').setAttribute('aria-expanded', 'true');
    lockBody(true);
  }

  function openCart() {
    cartPanel.classList.add('active');
    scrim.classList.add('active');
    cartPanel.setAttribute('aria-hidden', 'false');
    lockBody(true);
  }

  $('#menuToggle').addEventListener('click', openMenu);
  $('#closeMenu').addEventListener('click', closeAllDrawers);
  $$('.mobile-link').forEach((link) => link.addEventListener('click', closeAllDrawers));

  $('#openCart').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeAllDrawers);
  scrim.addEventListener('click', closeAllDrawers);

  $('#goToCollection').addEventListener('click', () => {
    closeAllDrawers();
    $('#looks').scrollIntoView({ behavior: 'smooth' });
  });

  let toastTimer = null;
  function showToast(message) {
    const el = $('#toast');
    el.querySelector('p').textContent = message;
    el.classList.add('active');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('active'), 3200);
  }

  function addLookToCart(index) {
    const chosen = LOOKS[index];
    const prev = cartState.get(chosen.code);
    cartState.set(chosen.code, {
      look: chosen,
      qty: prev ? prev.qty + 1 : 1
    });
    renderCart();
    showToast(`«${chosen.title}» به سبد خرید اضافه شد.`);
  }

  function renderCart() {
    let totalCount = 0;
    let totalPrice = 0;
    cartItemsEl.innerHTML = '';

    cartState.forEach(({ look, qty }) => {
      totalCount += qty;
      totalPrice += look.price * qty;

      const row = document.createElement('div');
      row.className = 'cart-row';
      row.innerHTML = `
        <img src="${look.image}" alt="${look.title}">
        <div class="cart-row-info">
          <strong>${look.title} (${look.code})</strong>
          <small>${look.priceFormatted}</small>
        </div>
        <span class="cart-row-qty">${toPersianDigits(qty)} عدد</span>
      `;
      cartItemsEl.appendChild(row);
    });

    cartBadge.textContent = toPersianDigits(totalCount);
    const hasItems = totalCount > 0;
    emptyCartEl.style.display = hasItems ? 'none' : 'flex';
    cartSummaryEl.hidden = !hasItems;
    cartTotalText.textContent = formatToman(totalPrice);
  }

  $('#buyLook').addEventListener('click', () => {
    addLookToCart(activeIndex);
  });

  $('#checkoutBtn').addEventListener('click', () => {
    closeAllDrawers();
    showToast('در حال انتقال به درگاه پرداخت امن وگا...');
  });

  // =========================================================
  // موتور جست‌وجوی زنده و واقعی محصولات ویترین
  // =========================================================
  let currentMatches = LOOKS.map((look, index) => ({ look, index }));

  function selectLookFromSearch(index) {
    closeAllDrawers();
    markInteracted();
    $('#looks').scrollIntoView({ behavior: 'smooth', block: 'start' });
    snapToIndex(index);
    showToast(`ویترین روی «${LOOKS[index].title}» چرخید.`);
  }

  function runSearch(rawQuery) {
    const q = normalizeText(rawQuery);
    clearSearchBtn.hidden = q.length === 0;

    const terms = q ? q.split(' ') : [];
    currentMatches = LOOKS
      .map((look, index) => ({ look, index }))
      .filter(({ look }) => {
        if (!terms.length) return true;
        const haystack = normalizeText(`${look.code} ${look.title} ${look.subtitle} ${look.keywords}`);
        return terms.every((term) => haystack.includes(term));
      });

    if (!q) {
      searchMetaEl.textContent = `نمایش همه ${toPersianDigits(LOOKS.length)} استایل موجود در ویترین`;
    } else if (currentMatches.length > 0) {
      searchMetaEl.textContent = `${toPersianDigits(currentMatches.length)} نتیجه برای «${rawQuery.trim()}» پیدا شد`;
    } else {
      searchMetaEl.textContent = `نتیجه‌ای برای «${rawQuery.trim()}» پیدا نشد`;
    }

    searchResultsEl.innerHTML = '';

    if (currentMatches.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'search-empty';
      empty.textContent = 'استایلی با این عبارت یافت نشد. کلیدواژه‌هایی مثل «VG7»، «هودی»، «جین»، «بامبر» یا «سرمه‌ای» را امتحان کنید.';
      searchResultsEl.appendChild(empty);
      return;
    }

    currentMatches.forEach(({ look, index }) => {
      const card = document.createElement('article');
      card.className = 'search-card';
      card.innerHTML = `
        <img class="search-card-thumb" src="${look.image}" alt="${look.title}">
        <div class="search-card-body">
          <span class="search-card-code">${look.code}</span>
          <h3 class="search-card-title">${look.title}</h3>
          <p class="search-card-desc">${look.subtitle}</p>
          <span class="search-card-price">${look.priceFormatted}</span>
          <div class="search-card-actions">
            <button type="button" class="search-view-btn">چرخش روی سکو</button>
            <button type="button" class="search-add-btn">+ سبد خرید</button>
          </div>
        </div>
      `;

      card.querySelector('.search-card-thumb').addEventListener('click', () => selectLookFromSearch(index));
      card.querySelector('.search-card-title').addEventListener('click', () => selectLookFromSearch(index));
      card.querySelector('.search-view-btn').addEventListener('click', () => selectLookFromSearch(index));
      card.querySelector('.search-add-btn').addEventListener('click', () => addLookToCart(index));

      searchResultsEl.appendChild(card);
    });
  }

  $('#openSearch').addEventListener('click', () => {
    searchPanel.classList.add('active');
    searchPanel.setAttribute('aria-hidden', 'false');
    lockBody(true);
    runSearch(searchInput.value);
    setTimeout(() => searchInput.focus(), 180);
  });

  $('#closeSearch').addEventListener('click', closeAllDrawers);

  searchInput.addEventListener('input', (e) => {
    runSearch(e.target.value);
  });

  // با زدن Enter در باکس سرچ، مستقیماً اولین نتیجه روی سکوی چرخان انتخاب می‌شود
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && currentMatches.length > 0) {
      e.preventDefault();
      selectLookFromSearch(currentMatches[0].index);
    }
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    runSearch('');
    searchInput.focus();
  });

  $$('#searchTags button').forEach((chip) => {
    chip.addEventListener('click', () => {
      searchInput.value = chip.dataset.query || '';
      runSearch(searchInput.value);
      searchInput.focus();
    });
  });

  $('#backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  $('#closeAnnouncement').addEventListener('click', (e) => {
    e.currentTarget.parentElement.style.display = 'none';
  });

  window.addEventListener('scroll', () => {
    $('#siteHeader').classList.toggle('is-scrolled', window.scrollY > 40);
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllDrawers();
  });
})();
