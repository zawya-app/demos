/* منصة مستر كريم — shared UI helpers */
(function () {
  const ICONS = {
    home: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 18.5V5.5"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4S18.3 16.4 19.5 20"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    star: '<path d="m12 3.8 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.9l5.8-.8z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/>',
    play: '<path d="M8 5.5v13l11-6.5z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    checkCircle: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.3 2.4 2.4 4.6-4.9"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    chevron: '<path d="m6 9.5 6 6 6-6"/>',
    back: '<path d="m14 6-6 6 6 6"/>',
    backR: '<path d="m10 6 6 6-6 6"/>',
    share: '<circle cx="17.5" cy="6" r="2.5"/><circle cx="6.5" cy="12" r="2.5"/><circle cx="17.5" cy="18" r="2.5"/><path d="m8.8 10.8 6.4-3.6M8.8 13.2l6.4 3.6"/>',
    bell: '<path d="M6 9a6 6 0 1 1 12 0c0 3.5 1 5 1 5H5s1-1.5 1-5z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
    video: '<rect x="3" y="6" width="12.5" height="12" rx="2.5"/><path d="m15.5 12 5.5-3v6z"/>',
    doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h5M10 16h5"/>',
    quiz: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.6 2.6 0 1 1 3.4 2.5c-.7.3-1 .8-1 1.6"/><path d="M12 16.8h.01"/>',
    download: '<path d="M12 4v10"/><path d="m8 11 4 4 4-4"/><path d="M5 19h14"/>',
    spark: '<path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9z"/><path d="M18.5 16.5 19.2 18l1.5.7-1.5.7-.7 1.5-.7-1.5-1.5-.7 1.5-.7z"/>',
    shield: '<path d="M12 3.5 19 6v5.5c0 4.2-2.9 7.4-7 9-4.1-1.6-7-4.8-7-9V6z"/><path d="m9 12 2.2 2.2L15 10.5"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5.5H5.5V7A3 3 0 0 0 8 10M16 5.5h2.5V7A3 3 0 0 1 16 10"/><path d="M12 13v4M9 20h6"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    timer: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.5M9 2.5h6"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
    brush: '<path d="M15.5 3.5 20 8l-8.5 8.5-4.5-4.5z"/><path d="m7 12-2 6 6-2"/>',
    code: '<path d="m9 8-4 4 4 4M15 8l4 4-4 4"/>',
    megaphone: '<path d="M4 10.5v3l11 5V5.5z"/><path d="M15 9a3 3 0 0 1 0 6"/><path d="M7.5 14v4.5h2.5V15"/>',
    camera: '<rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><circle cx="12" cy="13.2" r="3.4"/><path d="M9 7l1.4-2.5h3.2L15 7"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5S9.6 5.8 12 3.5z"/>',
    briefcase: '<rect x="3" y="7.5" width="18" height="12" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 12.5h18"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
    whatsapp: '<path d="M20 11.7a8 8 0 0 1-11.9 7L4 20l1.4-4A8 8 0 1 1 20 11.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1-.5 1-1l-1.4-.8-1 .8c-1-.4-1.9-1.3-2.3-2.3l.8-1L10.8 9c-.5 0-1.3.1-1.8.5z"/>',
    credit: '<rect x="3" y="6" width="18" height="12.5" rx="2.5"/><path d="M3 10.5h18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    cap: '<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11.2v5.3c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-5.3"/>',
    clipboard: '<rect x="5.5" y="4.5" width="13" height="16" rx="2.4"/><path d="M9.5 4.5V3h5v1.5"/><path d="m9 13 2 2 4-4"/>',
    volume: '<path d="M5 10v4h3l4 3.5v-11L8 10z"/><path d="M16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m14.5 5.5 4 4"/>',
    send: '<path d="M4.5 12 20 5l-5.5 15-3-6z"/>'
  };

  function icon(name, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  const store = {
    get: function (k, d) {
      try { const v = localStorage.getItem('mh.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; }
    },
    set: function (k, v) { try { localStorage.setItem('mh.' + k, JSON.stringify(v)); } catch (e) {} }
  };

  function money(n) {
    if (!n) return 'مجاني';
    return n.toLocaleString('en-US') + ' <small>ج.م</small>';
  }

  function quizFor(id) { return window.MH.quizzes[id] || window.MH.quizzes.e2; }

  function courseById(id) { return window.MH.courses.filter(function (c) { return c.id === id; })[0]; }
  function catName(id) { const c = window.MH.cats.filter(function (x) { return x.id === id; })[0]; return c ? c.name : ''; }
  function catIcon(id) { const c = window.MH.cats.filter(function (x) { return x.id === id; })[0]; return c ? c.icon : 'book'; }
  function lessonCount(c) { return c.sections.reduce(function (n, s) { return n + s.lessons.length; }, 0); }
  function flatLessons(c) {
    const out = [];
    c.sections.forEach(function (s, si) {
      s.lessons.forEach(function (l, li) { out.push({ s: si, i: li, sec: s.title, title: l.title, dur: l.dur, type: l.type, free: l.free }); });
    });
    return out;
  }
  function progressOf(c) {
    const done = store.get('done.' + c.id, []);
    const total = flatLessons(c).length;
    return { done: done.length, total: total, pct: total ? Math.round(done.length / total * 100) : 0 };
  }
  function isEnrolled(id) { return store.get('enrolled', []).indexOf(id) > -1; }

  function coverHTML(c, extraTag, mini) {
    let tag = '';
    if (extraTag) tag = '<span class="tag ' + (c.badgeStyle || '') + '">' + extraTag + '</span>';
    else if (c.badge) tag = '<span class="tag ' + (c.badgeStyle || '') + '">' + c.badge + '</span>';
    return '<div class="cover' + (mini ? ' mini' : '') + '" style="background:' + window.MH.grad[c.cover] + '">' +
      tag +
      '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' + ICONS[c.icon] + '</svg>' +
      '<span class="dur">' + icon('video') + c.hours + ' ساعة</span></div>';
  }

  function starsHTML(n) {
    let s = '';
    for (let i = 0; i < 5; i++) s += '<svg class="ic" viewBox="0 0 24 24"><path d="' + ICONS.star.replace(/<\/?path[^>]*>/g, '') + '"/></svg>';
    return '<span class="stars">' + s + '</span>';
  }

  function cardHTML(c) {
    return '<a class="course-card" href="course.html?id=' + c.id + '">' +
      coverHTML(c) +
      '<div class="cc-body">' +
        '<span class="cc-cat">' + catName(c.cat) + '</span>' +
        '<h3 class="cc-title">' + c.title + '</h3>' +
        '<div class="cc-inst"><span class="ava" style="background:' + window.MH.teacher.color + '">' + window.MH.teacher.initials + '</span>' + window.MH.teacher.name + '</div>' +
        '<div class="cc-meta">' +
          '<span class="star">' + icon('star') + c.rating.toFixed(1) + ' <span style="color:var(--muted-2);font-weight:400">(' + c.ratings + ')</span></span>' +
          '<span>' + icon('book') + lessonCount(c) + ' درس</span>' +
          '<span>' + icon('clock') + c.hours + ' س</span>' +
        '</div>' +
        '<div class="cc-foot"><div class="price free" style="font-size:12.5px">ضمن الاشتراك</div>' +
        '<span class="btn btn-soft btn-sm">التفاصيل</span></div>' +
      '</div></a>';
  }

  function toast(msg, ico) {
    let el = document.getElementById('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); }
    el.innerHTML = '<div class="t"><span style="color:#7DE3B6;display:flex">' + icon(ico || 'checkCircle') + '</span><span>' + msg + '</span></div>';
    const t = el.firstChild;
    requestAnimationFrame(function () { t.classList.add('show'); });
    clearTimeout(el._h);
    el._h = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  function logoHTML(sub) {
    return '<a class="logo" href="index.html"><span class="mark k-mark">K</span>' +
      '<span>مستر كريم' + (sub === false ? '' : '<small>English Platform</small>') + '</span></a>';
  }

  function mountChrome() {
    const page = document.body.dataset.page;
    const headerSlot = document.querySelector('[data-header]');
    if (headerSlot) {
      headerSlot.innerHTML = '<div class="topbar"><div class="wrap"><div class="inner">' +
        logoHTML() +
        '<div class="spacer"></div>' +
        '<button class="icon-btn" onclick="location.href=\'courses.html\'" aria-label="بحث">' + icon('search') + '</button>' +
        '<button class="icon-btn" onclick="MHUI.toast(\'الإشعارات في النسخة التجريبية\',\'bell\')" aria-label="تنبيهات">' + icon('bell') + '</button>' +
        '<a class="avatar" href="dashboard.html">أ</a>' +
        '</div></div></div>';
    }
    const navSlot = document.querySelector('[data-nav]');
    if (navSlot) {
      const items = [
        { p: 'home', href: 'index.html', ic: 'home', t: 'الرئيسية' },
        { p: 'courses', href: 'courses.html', ic: 'grid', t: 'الكورسات' },
        { p: 'homework', href: 'homework.html', ic: 'clipboard', t: 'الواجب' },
        { p: 'dashboard', href: 'dashboard.html', ic: 'book', t: 'كورساتي' },
        { p: 'plans', href: 'plans.html', ic: 'credit', t: 'الاشتراك' }
      ];
      navSlot.innerHTML = '<nav class="bottom-nav">' + items.map(function (i) {
        return '<a href="' + i.href + '" class="' + (page === i.p ? 'on' : '') + '">' + icon(i.ic) + '<span>' + i.t + '</span></a>';
      }).join('') + '</nav>';
    }
    const footSlot = document.querySelector('[data-footer]');
    if (footSlot) {
      footSlot.innerHTML = '<footer class="footer">' + logoHTML() +
        '<p>منصة مستر كريم منصور — إنجليزي إعدادي وثانوي: فيديوهات، ملفات، كويزات، وواجب بيتصحح.</p>' +
        '<div class="links"><a href="courses.html">الكورسات</a><a href="homework.html">الواجب</a><a href="plans.html">الاشتراك</a></div>' +
        '<div class="demo-note">' + icon('shield') + 'نسخة تجريبية — البيانات والأسعار للعرض فقط</div></footer>';
    }
  }

  document.addEventListener('DOMContentLoaded', mountChrome);

  window.MHUI = { icon: icon, store: store, money: money, quizFor: quizFor, courseById: courseById, catName: catName, catIcon: catIcon,
    lessonCount: lessonCount, flatLessons: flatLessons, progressOf: progressOf, isEnrolled: isEnrolled,
    coverHTML: coverHTML, cardHTML: cardHTML, toast: toast, logoHTML: logoHTML, starsHTML: starsHTML };
})();
