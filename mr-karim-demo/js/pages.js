/* صفحات: الرئيسية، الكورسات، الاشتراك، الواجب */
(function () {
  const U = window.MHUI, D = window.MH;

  function gradeCard(c) {
    return '<a class="grade-card" href="course.html?id=' + c.id + '">' +
      '<div class="gc-cover" style="background:' + D.grad[c.cover] + '">' +
        '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' + U.icon(c.icon).replace(/^.*?<svg[^>]*>|<\/svg>$/g, '') + '</svg>' +
      '</div>' +
      '<div class="gc-body"><b>' + U.catName(c.cat) + '</b>' +
      '<small>' + U.lessonCount(c) + ' درس · ' + c.hours + ' ساعة</small>' +
      '<span class="gc-go">افتح الكورس' + U.icon('arrowLeft') + '</span></div></a>';
  }

  function initHome() {
    const grades = document.getElementById('home-grades');
    if (grades) grades.innerHTML = D.courses.filter(function (c) { return U.catIcon(c.cat) === 'cap'; }).map(gradeCard).join('');

    const skills = document.getElementById('home-skills');
    if (skills) skills.innerHTML = D.courses.filter(function (c) { return U.catIcon(c.cat) !== 'cap'; }).map(U.cardHTML).join('');

    const steps = document.getElementById('home-steps');
    if (steps) steps.innerHTML = D.steps.map(function (s, i) {
      return '<div class="step"><span class="n">' + (i + 1) + '</span><div><b>' + s.t + '</b><p>' + s.d + '</p></div></div>';
    }).join('');

    const feats = document.getElementById('home-feats');
    if (feats) {
      const items = [
        { ic: 'video', t: 'فيديو لكل درس', d: 'شرح مسجل تقدر ترجع له في أي وقت وتكمل من حيث ما وقفت.' },
        { ic: 'doc', t: 'ملخصات وملفات', d: 'ملخص القواعد وكلمات الوحدة وبنك أسئلة مع كل وحدة.' },
        { ic: 'quiz', t: 'كويز بعد كل وحدة', d: 'تصحيح فوري ومراجعة لكل سؤال، وامتحان في آخر الكورس.' },
        { ic: 'clipboard', t: 'واجب بيتصحح', d: 'تسلّم الواجب من المنصة، والمستر يصححه ويبعتلك الملاحظات.' }
      ];
      feats.innerHTML = items.map(function (i) {
        return '<div class="feature"><span class="fi">' + U.icon(i.ic) + '</span><div><b>' + i.t + '</b><p>' + i.d + '</p></div></div>';
      }).join('');
    }

    const revs = document.getElementById('home-reviews');
    if (revs) {
      const r = D.courses[1].reviews.concat(D.courses[2].reviews.slice(0, 1));
      revs.innerHTML = r.map(function (x) {
        return '<div class="review"><div class="top"><span class="ava" style="background:' + x.color + '">' + x.initials + '</span>' +
          '<div><b>' + x.name + '</b><div class="when">' + x.when + '</div></div><div class="spacer"></div>' + U.starsHTML(x.stars) + '</div>' +
          '<p>' + x.text + '</p></div>';
      }).join('');
    }

    const sf = document.getElementById('hero-search');
    if (sf) sf.addEventListener('submit', function (e) {
      e.preventDefault();
      const v = sf.querySelector('input').value.trim();
      location.href = 'courses.html' + (v ? '?q=' + encodeURIComponent(v) : '');
    });
  }

  function initCourses() {
    const params = new URLSearchParams(location.search);
    let state = { q: params.get('q') || '', cat: params.get('cat') || 'all', sort: 'top' };

    const chips = document.getElementById('f-chips');
    const grid = document.getElementById('f-grid');
    const count = document.getElementById('f-count');
    const search = document.getElementById('f-search');

    function render() {
      chips.innerHTML = [{ id: 'all', name: 'الكل', icon: 'grid' }].concat(D.cats).map(function (c) {
        return '<button class="chip ' + (state.cat === c.id ? 'on' : '') + '" data-cat="' + c.id + '">' + U.icon(c.icon) + c.name + '</button>';
      }).join('');
      const q = state.q.trim();
      const list = D.courses.filter(function (c) {
        const hay = c.title + ' ' + c.summary + ' ' + U.catName(c.cat) + ' ' + c.sections.map(function (s) { return s.title; }).join(' ');
        return (!q || hay.indexOf(q) > -1) && (state.cat === 'all' || c.cat === state.cat);
      });
      if (state.sort === 'top') list.sort(function (a, b) { return b.rating - a.rating; });
      if (state.sort === 'students') list.sort(function (a, b) { return b.students - a.students; });
      if (state.sort === 'lessons') list.sort(function (a, b) { return U.lessonCount(b) - U.lessonCount(a); });
      grid.innerHTML = list.length ? list.map(U.cardHTML).join('') :
        '<div class="panel tc" style="padding:34px 18px">' + U.icon('search') +
        '<b style="display:block;margin-top:10px;font-size:14px">مفيش نتايج مطابقة</b>' +
        '<p style="font-size:12.5px;color:var(--muted);margin-top:4px">جرّب كلمة تانية أو اختار صف تاني.</p></div>';
      count.textContent = list.length + ' كورس متاح';
    }

    chips.addEventListener('click', function (e) {
      const b = e.target.closest('[data-cat]');
      if (!b) return;
      state.cat = b.dataset.cat; render();
    });
    search.addEventListener('input', function () { state.q = search.value; render(); });
    document.getElementById('f-sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
    if (state.q) search.value = state.q;
    render();
  }

  function initPlans() {
    const grid = document.getElementById('plan-grid');
    if (grid) grid.innerHTML = D.plans.map(function (p) {
      return '<div class="plan ' + (p.hot ? 'hot' : '') + '">' +
        (p.ribbon ? '<span class="ribbon">' + p.ribbon + '</span>' : '') +
        '<h3>' + p.name + '</h3>' +
        '<div class="amount">' + p.price.toLocaleString('en-US') + ' <span>ج.م / ' + p.per + '</span></div>' +
        '<ul>' + p.items.map(function (i) {
          return '<li><svg class="ic" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7"/></svg>' + i + '</li>';
        }).join('') + '</ul>' +
        '<button class="btn ' + (p.hot ? 'btn-primary' : 'btn-ghost') + ' btn-block mt-16" data-buy="' + p.name + '">اختار ' + p.name + '</button>' +
        '</div>';
    }).join('');

    const input = document.getElementById('code-input');
    const btn = document.getElementById('code-btn');
    const out = document.getElementById('code-out');
    const CODES = { 'KARIM2026': 'الترم كامل (٤ شهور)', 'TRY7': '٧ أيام تجربة' };
    if (btn) btn.addEventListener('click', function () {
      const v = (input.value || '').trim().toUpperCase();
      if (!v) { U.toast('اكتب كود الاشتراك الأول', 'credit'); return; }
      if (CODES[v]) {
        U.store.set('plan', CODES[v]);
        out.className = 'panel mt-12';
        out.innerHTML = '<div class="row gap-10"><span style="color:var(--brand);display:flex">' + U.icon('checkCircle') + '</span>' +
          '<div><b style="font-size:13px">تم تفعيل الكود</b>' +
          '<p style="font-size:12px;color:var(--muted)">اشتراك ' + CODES[v] + ' — كل الكورسات مفتوحة الآن.</p></div></div>' +
          '<a class="btn btn-primary btn-block mt-12" href="courses.html">ابدأ التعلم</a>';
        U.toast('تم تفعيل كود الاشتراك');
      } else {
        out.className = 'panel mt-12';
        out.innerHTML = '<div class="row gap-10"><span style="color:var(--danger);display:flex">' + U.icon('close') + '</span>' +
          '<div><b style="font-size:13px">الكود غير صحيح</b><p style="font-size:12px;color:var(--muted)">في النسخة التجريبية جرّب الكود KARIM2026.</p></div></div>';
      }
    });
    document.querySelectorAll('[data-buy]').forEach(function (b) {
      b.addEventListener('click', function () {
        U.store.set('plan', b.dataset.buy);
        U.toast('تم اختيار ' + b.dataset.buy + ' (تجريبي)');
      });
    });
  }

  /* ============ الواجب ============ */
  const STATUS = {
    done: { t: 'تم التصحيح', c: 'ok' },
    submitted: { t: 'تم التسليم', c: 'soft' },
    late: { t: 'متأخر', c: 'bad' },
    pending: { t: 'مطلوب', c: 'warn' }
  };

  function initHomework() {
    const root = document.getElementById('hw-root');
    const stat = U.store.get('hw', {});
    function statusOf(h) { const cur = U.store.get('hw', {}); return cur[h.id] || h.status; }

    function render() {
      const list = D.homework;
      const open = list.filter(function (h) { const s = statusOf(h); return s === 'pending' || s === 'late'; }).length;
      const doneCount = list.filter(function (h) { return statusOf(h) === 'done'; }).length;
      root.innerHTML =
        '<div class="sec-head"><div><h2>واجباتي</h2><p>' + open + ' واجب مستني تسليم · ' + doneCount + ' تم تصحيحه</p></div></div>' +
        '<div class="stack gap-10">' + list.map(function (h) {
          const s = statusOf(h), st = STATUS[s];
          const feedback = s === 'done' && h.feedback;
          const canSubmit = s === 'pending' || s === 'late';
          return '<div class="hw-card" data-hw="' + h.id + '">' +
            '<div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px">' +
              '<div><b class="hw-title">' + h.title + '</b><div class="hw-meta">' + U.icon('clock') + 'مستحق ' + h.due + ' · ' + h.items + '</div></div>' +
              '<span class="pill ' + st.c + '">' + st.t + '</span>' +
            '</div>' +
            (s === 'done' ? '<div class="hw-grade"><span dir="ltr">' + h.grade + '</span><small>درجة الواجب</small></div>' : '') +
            (feedback ? '<div class="hw-feedback"><b>ملاحظة المستر</b><p>' + h.feedback + '</p></div>' : '') +
            (canSubmit ? '<div class="hw-actions"><button class="btn btn-primary btn-sm" data-open="' + h.id + '">' + U.icon('pen') + 'سلّم الواجب</button>' +
              '<a class="btn btn-ghost btn-sm" href="player.html?id=e2&l=0">راجع الدرس</a></div>' : '') +
            '<div class="hw-form" hidden><textarea class="note-area" placeholder="اكتب إجابتك هنا... (في النسخة التجريبية مش محتاج ترفع ملف)"></textarea>' +
              '<div class="file-row mt-8"><span class="fi">' + U.icon('download') + '</span><div style="flex:1"><b style="font-size:12px">ارفع صورة أو ملف</b><small>تجريبي — الملفات مش بتترفع فعلاً</small></div>' +
              '<button class="btn btn-ghost btn-sm" onclick="MHUI.toast(\'رفع الملفات في النسخة الكاملة\',\'download\')">اختار ملف</button></div>' +
              '<button class="btn btn-primary btn-block mt-12" data-send="' + h.id + '">تأكيد التسليم</button></div>' +
          '</div>';
        }).join('') + '</div>';

      root.querySelectorAll('[data-open]').forEach(function (b) {
        b.addEventListener('click', function () {
          const card = b.closest('.hw-card');
          const form = card.querySelector('.hw-form');
          form.hidden = !form.hidden;
          b.textContent = form.hidden ? 'سلّم الواجب' : 'إلغاء';
        });
      });
      root.querySelectorAll('[data-send]').forEach(function (b) {
        b.addEventListener('click', function () {
          const id = b.dataset.send;
          const cur = U.store.get('hw', {});
          cur[id] = 'submitted';
          U.store.set('hw', cur);
          stat[id] = 'submitted';
          U.toast('تم تسليم الواجب — المستر هيصححه ويبعتلك ملاحظاته');
          render();
        });
      });
    }
    if (root) render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    const p = document.body.dataset.page;
    if (p === 'home') initHome();
    if (p === 'courses') initCourses();
    if (p === 'plans') initPlans();
    if (p === 'homework') initHomework();
  });
})();
