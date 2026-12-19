/* PHONEX demo storefront — vanilla JS */
(function () {
  'use strict';

  var PRODUCTS = [
    { id: 'ip15pm', name: 'آيفون 15 برو ماكس', cat: 'phones', price: 62900, img: 'img/p-iphone.jpg',
      badge: 'الأكثر طلبًا', badgeHot: true, specs: ['256 جيجا', 'تيتانيوم', 'كاميرا 48MP'],
      long: ['الشاشة: 6.7 بوصة Super Retina', 'المعالج: A17 Pro', 'الكاميرا: 48 + 12 + 12 ميجا', 'البطارية: تدوم يوم كامل', 'الضمان: 12 شهر وكيل'] },
    { id: 's24u', name: 'جالاكسي S24 ألترا', cat: 'phones', price: 54900, img: 'img/p-samsung.jpg',
      badge: 'جديد', specs: ['256 جيجا', 'قلم S-Pen', 'كاميرا 200MP'],
      long: ['الشاشة: 6.8 بوصة AMOLED 120Hz', 'المعالج: Snapdragon 8 Gen 3', 'الكاميرا: 200 ميجا', 'البطارية: 5000 مللي أمبير', 'الضمان: 12 شهر وكيل'] },
    { id: 'mi14', name: 'شاومي 14', cat: 'phones', price: 32500, img: 'img/p-xiaomi.jpg',
      badge: '', specs: ['256 جيجا', 'كاميرا Leica', 'شحن 90W'],
      long: ['الشاشة: 6.36 بوصة AMOLED', 'المعالج: Snapdragon 8 Gen 3', 'الكاميرا: 50 ميجا Leica', 'الشحن: 90 وات سلكي', 'الضمان: 12 شهر وكيل'] },
    { id: 'rn13p', name: 'ريدمي نوت 13 برو', cat: 'phones', price: 12900, img: 'img/p-budget.jpg',
      badge: 'أفضل قيمة', specs: ['128 جيجا', 'كاميرا 200MP', 'بطارية 5100'],
      long: ['الشاشة: 6.67 بوصة AMOLED', 'المعالج: Helio G99 Ultra', 'الكاميرا: 200 ميجا', 'البطارية: 5100 مللي أمبير', 'الضمان: 12 شهر وكيل'] },
    { id: 'ipadair', name: 'آيباد إير 11', cat: 'tablet', price: 34900, img: 'img/p-tablet.jpg',
      badge: '', specs: ['128 جيجا', 'شاشة 11 بوصة', 'يدعم القلم'],
      long: ['الشاشة: 11 بوصة Liquid Retina', 'المعالج: M2', 'التخزين: 128 جيجا', 'يدعم Apple Pencil', 'الضمان: 12 شهر وكيل'] },
    { id: 'gw6', name: 'جالاكسي ووتش 6', cat: 'watch', price: 11500, img: 'img/p-watch.jpg',
      badge: '', specs: ['44 مم', 'GPS', 'قياس النوم'],
      long: ['المقاس: 44 مم', 'الشاشة: AMOLED دائمة العرض', 'متابعة النوم والنبض', 'GPS مدمج', 'الضمان: 12 شهر وكيل'] },
    { id: 'app2', name: 'إيربودز برو 2', cat: 'audio', price: 9900, img: 'img/p-buds.jpg',
      badge: 'الأكثر مبيعًا', specs: ['عزل ضوضاء', 'شحن لاسلكي', 'حتى 30 ساعة'],
      long: ['عزل ضوضاء نشط', 'صوت مكاني', 'علبة شحن لاسلكي', 'مقاومة للعرق والماء', 'الضمان: 12 شهر وكيل'] },
    { id: 'ch45', name: 'شاحن سريع 45 وات + كابل', cat: 'acc', price: 950, img: 'img/p-charger.jpg',
      badge: '', specs: ['45 وات', 'USB-C', 'كابل مضفر'],
      long: ['القدرة: 45 وات', 'منفذ USB-C', 'كابل مضفر 1.5 متر', 'حماية من السخونة', 'الضمان: 6 شهور'] }
  ];

  var CART_KEY = 'phonex_cart_v1';
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem(CART_KEY) || '{}') || {}; } catch (e) { cart = {}; }
  var compare = [];
  var state = { cat: 'all', q: '', sort: 'pop' };

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function egp(n) { return n.toLocaleString('en-US') + ' ج'; }
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }

  /* ---------- grid ---------- */
  function filtered() {
    var q = state.q.trim().toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      if (state.cat !== 'all' && p.cat !== state.cat) return false;
      if (q && (p.name + ' ' + p.specs.join(' ')).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    if (state.sort === 'low') list.sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === 'high') list.sort(function (a, b) { return b.price - a.price; });
    return list;
  }

  function card(p) {
    var inCmp = compare.indexOf(p.id) > -1;
    var el = document.createElement('article');
    el.className = 'p-card reveal';
    el.innerHTML =
      '<div class="p-media">' +
        '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" width="768" height="768">' +
        (p.badge ? '<span class="p-badge' + (p.badgeHot ? ' hot' : '') + '">' + p.badge + '</span>' : '') +
        '<button class="p-cmp' + (inCmp ? ' is-on' : '') + '" data-cmp="' + p.id + '" aria-pressed="' + inCmp + '" aria-label="أضف ' + p.name + ' للمقارنة">⇄</button>' +
      '</div>' +
      '<div class="p-body">' +
        '<h3 class="p-name">' + p.name + '</h3>' +
        '<div class="p-specs">' + p.specs.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div>' +
        '<div class="p-price"><b>' + egp(p.price) + '</b></div>' +
        '<div class="p-inst">قسط ' + egp(Math.round(p.price / 12)) + ' × 12 شهر</div>' +
        '<div class="p-actions">' +
          '<button class="p-add" data-add="' + p.id + '">أضف للسلة</button>' +
          '<button class="p-eye" data-view="' + p.id + '" aria-label="تفاصيل ' + p.name + '">' +
            '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="2.6"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>';
    return el;
  }

  function renderGrid() {
    var g = $('#productGrid');
    var list = filtered();
    g.innerHTML = '';
    list.forEach(function (p) { g.appendChild(card(p)); });
    $('#emptyState').hidden = list.length > 0;
    observeReveals();
  }

  /* ---------- reveal ---------- */
  var io = null;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(function (e) { e.classList.add('in'); }); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    }
    $$('.reveal:not(.in)').forEach(function (e) { io.observe(e); });
  }

  /* ---------- toast ---------- */
  var toastT = null;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('is-on'); }, 2200);
  }

  /* ---------- cart ---------- */
  function cartCount() { var n = 0; for (var k in cart) n += cart[k]; return n; }
  function cartTotal() { var s = 0; for (var k in cart) { var p = byId(k); if (p) s += p.price * cart[k]; } return s; }
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }

  function renderCart() {
    var n = cartCount();
    var badge = $('#cartCount');
    badge.textContent = n;
    badge.hidden = n === 0;
    var body = $('#cartBody');
    var ids = Object.keys(cart);
    if (!ids.length) {
      body.innerHTML = '<p class="cart-empty">السلة فاضية. اختار جهاز وابدأ.</p>';
    } else {
      body.innerHTML = ids.map(function (id) {
        var p = byId(id); if (!p) return '';
        return '<div class="ci"><img src="' + p.img + '" alt="" width="56" height="56">' +
          '<div class="ci-main"><b>' + p.name + '</b><span>' + egp(p.price * cart[id]) + '</span></div>' +
          '<div class="qty"><button data-dec="' + id + '" aria-label="أقل">−</button><span>' + cart[id] + '</span><button data-inc="' + id + '" aria-label="أكتر">+</button></div>' +
        '</div>';
      }).join('');
    }
    $('#cartTotal').textContent = egp(cartTotal());
  }

  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    saveCart(); renderCart();
    toast('اتضاف للسلة — ' + byId(id).name);
  }

  /* ---------- sheets ---------- */
  function openSheet(which) {
    var el = $('#' + which + 'Sheet');
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
    var f = el.querySelector('button');
    if (f) f.focus();
  }
  function closeSheet(which) {
    var el = $('#' + which + 'Sheet');
    if (!el) return;
    el.hidden = true;
    document.body.style.overflow = '';
  }

  /* ---------- quick view ---------- */
  function openQV(id) {
    var p = byId(id); if (!p) return;
    $('#qvName').textContent = p.name;
    $('#qvBody').innerHTML =
      '<div class="qv-top"><img src="' + p.img + '" alt="' + p.name + '" width="768" height="768">' +
        '<div><ul class="qv-list">' + p.long.map(function (l) {
          var i = l.indexOf(':');
          return '<li><span>' + (i > -1 ? l.slice(0, i) : '') + '</span><span>' + (i > -1 ? l.slice(i + 1) : l) + '</span></li>';
        }).join('') + '</ul></div>' +
      '</div>' +
      '<div class="qv-buy"><div><b>' + egp(p.price) + '</b><div class="p-inst">قسط ' + egp(Math.round(p.price / 12)) + ' × 12 شهر</div></div>' +
      '<button class="btn btn-primary btn-sm" data-add="' + p.id + '">أضف للسلة</button></div>' +
      '<p class="fine">المواصفات والأسعار محتوى تجريبي في نسخة العرض.</p>';
    openSheet('qv');
  }

  /* ---------- compare ---------- */
  function renderCmpBar() {
    var bar = $('#cmpBar');
    if (!compare.length) { bar.hidden = true; return; }
    bar.hidden = false;
    $('#cmpCount').textContent = compare.length + ' أجهزة مختارة';
  }
  function toggleCmp(id) {
    var i = compare.indexOf(id);
    if (i > -1) compare.splice(i, 1);
    else {
      if (compare.length >= 3) { toast('تقدر تقارن 3 أجهزة كحد أقصى'); return; }
      compare.push(id);
    }
    renderCmpBar();
    $$('.p-cmp').forEach(function (b) {
      var on = compare.indexOf(b.getAttribute('data-cmp')) > -1;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function openCompare() {
    var ps = compare.map(byId).filter(Boolean);
    if (ps.length < 2) { toast('اختار جهازين على الأقل'); return; }
    var rows = [['السعر', function (p) { return egp(p.price); }], ['القسط الشهري', function (p) { return egp(Math.round(p.price / 12)); }],
      ['المواصفات', function (p) { return p.specs.join(' · '); }], ['الفئة', function (p) { return ({ phones: 'موبايل', tablet: 'تابلت', watch: 'ساعة', audio: 'سماعات', acc: 'إكسسوار' })[p.cat]; }]];
    var html = '<table class="cmp-table"><thead><tr><th></th>' + ps.map(function (p) {
      return '<th><img class="cmp-thumb" src="' + p.img + '" alt=""><div>' + p.name + '</div></th>';
    }).join('') + '</tr></thead><tbody>' + rows.map(function (r) {
      return '<tr><td>' + r[0] + '</td>' + ps.map(function (p) { return '<td>' + r[1](p) + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table>';
    $('#cmpBody').innerHTML = html;
    openSheet('cmp');
  }

  /* ---------- calculator ---------- */
  var calcMonths = 12;
  function renderCalc() {
    var price = parseInt($('#calcPrice').value, 10);
    var down = Math.round(price * 0.2);
    var monthly = Math.round((price - down) / calcMonths);
    $('#calcPriceOut').textContent = egp(price);
    $('#calcMonthly').textContent = egp(monthly);
    $('#calcDown').textContent = egp(down);
  }

  /* ---------- trade-in ---------- */
  function renderTrade() {
    var base = parseInt($('#tradeModel').value, 10);
    var brand = parseFloat($('#tradeBrand').value);
    var cond = parseFloat($('#tradeCond').value);
    $('#tradeValue').textContent = egp(Math.round(base * brand * cond / 50) * 50);
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-add],[data-view],[data-cmp],[data-inc],[data-dec],[data-close],.chip,.mchip');
    if (!t) return;

    if (t.hasAttribute('data-add')) { addToCart(t.getAttribute('data-add')); return; }
    if (t.hasAttribute('data-view')) { openQV(t.getAttribute('data-view')); return; }
    if (t.hasAttribute('data-cmp')) { toggleCmp(t.getAttribute('data-cmp')); return; }
    if (t.hasAttribute('data-inc')) { cart[t.getAttribute('data-inc')]++; saveCart(); renderCart(); return; }
    if (t.hasAttribute('data-dec')) {
      var id = t.getAttribute('data-dec');
      cart[id]--; if (cart[id] <= 0) delete cart[id];
      saveCart(); renderCart(); return;
    }
    if (t.hasAttribute('data-close')) { closeSheet(t.getAttribute('data-close')); return; }
    if (t.classList.contains('chip')) {
      state.cat = t.getAttribute('data-cat');
      $$('.chip').forEach(function (c) { var on = c === t; c.classList.toggle('is-on', on); c.setAttribute('aria-selected', on ? 'true' : 'false'); });
      renderGrid(); return;
    }
    if (t.classList.contains('mchip')) {
      calcMonths = parseInt(t.getAttribute('data-m'), 10);
      $$('.mchip').forEach(function (c) { c.classList.toggle('is-on', c === t); });
      renderCalc(); return;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { ['cart', 'qv', 'cmp'].forEach(closeSheet); }
  });

  $('#cartBtn').addEventListener('click', function () { openSheet('cart'); });
  $('#searchToggle').addEventListener('click', function () {
    var bar = $('#searchBar');
    bar.hidden = !bar.hidden;
    this.setAttribute('aria-expanded', bar.hidden ? 'false' : 'true');
    if (!bar.hidden) $('#searchInput').focus();
  });
  $('#searchInput').addEventListener('input', function () { state.q = this.value; renderGrid(); });
  $('#sortSelect').addEventListener('change', function () { state.sort = this.value; renderGrid(); });
  $('#calcPrice').addEventListener('input', renderCalc);
  ['tradeBrand', 'tradeModel', 'tradeCond'].forEach(function (id) {
    $('#' + id).addEventListener('change', renderTrade);
  });
  $('#cmpOpen').addEventListener('click', openCompare);
  $('#cmpClear').addEventListener('click', function () {
    compare = []; renderCmpBar();
    $$('.p-cmp').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
  });
  $('#checkoutBtn').addEventListener('click', function () {
    if (!cartCount()) { toast('السلة فاضية'); return; }
    var body = $('#cartBody');
    body.innerHTML = '<div class="cart-empty"><b style="color:var(--text);font-size:15px">دي نسخة تجريبية</b><p style="margin-top:8px">الطلب مش بيتبعت لأي حد، ومفيش دفع. لو ده موقع حقيقي، الطلب كان هيوصل للمحل على طول.</p></div>';
    $('#cartTotal').textContent = egp(0);
    cart = {}; saveCart(); renderCart();
    setTimeout(function () { $('#cartTotal').textContent = egp(0); }, 0);
    toast('نسخة تجريبية — مفيش طلب اتبعت');
  });

  /* init */
  renderGrid();
  renderCart();
  renderCalc();
  renderTrade();
  renderCmpBar();
  observeReveals();
})();
