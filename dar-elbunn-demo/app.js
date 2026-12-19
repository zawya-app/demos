(function () {
  'use strict';
  var ITEMS = [
    { cat:'hot', name:'لاتيه', desc:'إسبريسو مزدوج وحليب مبخّر — 240 مل', price:65, img:'img/latte.jpg' },
    { cat:'hot', name:'إسبريسو', desc:'جرعة واحدة من تحميصة الأسبوع', price:40, img:'img/espresso.jpg' },
    { cat:'hot', name:'فلات وايت', desc:'حليب أكتر وطبقة كريمة خفيفة', price:70, img:'img/latte.jpg' },
    { cat:'cold', name:'آيس لاتيه', desc:'إسبريسو على تلج وحليب بارد', price:75, img:'img/iced.jpg' },
    { cat:'cold', name:'آيس سبانيش', desc:'حليب مكثف مع إسبريسو وتلج', price:85, img:'img/iced.jpg' },
    { cat:'food', name:'فطار دار البُنّ', desc:'بيض، أفوكادو توست وطماطم شيري', price:145, img:'img/breakfast.jpg' },
    { cat:'food', name:'كرواسون بالزبدة', desc:'مخبوز الصبح — يخلص بدري', price:55, img:'img/croissant.jpg' },
    { cat:'sweet', name:'تشيز كيك', desc:'قطعة مع صوص التوت', price:80, img:'img/cake.jpg' },
    { cat:'sweet', name:'براوني', desc:'شوكولاتة داكنة ومكسرات', price:70, img:'img/cake.jpg' }
  ];
  var cat = 'hot';
  function $(s){ return document.querySelector(s); }
  function egp(n){ return n + ' ج'; }

  function render() {
    var g = $('#menuGrid');
    g.innerHTML = ITEMS.filter(function (i) { return i.cat === cat; }).map(function (i) {
      return '<article class="item rv in">' +
        '<img src="' + i.img + '" alt="' + i.name + '" loading="lazy" width="112" height="112">' +
        '<div class="item-main"><div class="item-top"><h3>' + i.name + '</h3><span class="price">' + egp(i.price) + '</span></div>' +
        '<p>' + i.desc + '</p></div></article>';
    }).join('');
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('.tab');
    if (!t) return;
    cat = t.getAttribute('data-cat');
    document.querySelectorAll('.tab').forEach(function (b) {
      var on = b === t;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    render();
  });

  $('#bookForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var g = $('#guests').value, d = $('#day').value, t = $('#time').value;
    var ok = $('#bookOk');
    ok.hidden = false;
    ok.innerHTML = '<b>دي نسخة تجريبية.</b><br>الحجز (' + g + ' أفراد · ' + d + ' · ' + t + ') مش بيتبعت لأي حد، ومفيش تأكيد حقيقي. في موقع حقيقي الحجز كان هيوصل للمحل على طول.';
  });

  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: .08 }) : null;
  document.querySelectorAll('.rv').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });

  render();
})();
