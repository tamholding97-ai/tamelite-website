(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ------------------------------------------------------------------ i18n */
  var AR = {
    nav_card: 'البطاقة', nav_priv: 'الامتيازات', nav_values: 'القيم', nav_partners: 'الشركاء', nav_join: 'انضم',
    hero_eyebrow: 'عضوية أسلوب حياة مميزة',
    hero_h1: 'طريقة أفضل <em>لتجربة الحياة</em>',
    hero_lead: 'تمنح TAM Elite أعضاءها وصولاً ذكياً إلى امتيازات وتجارب مختارة بعناية — وليست بطاقة خصومات تقليدية.',
    btn_card: 'اكتشف البطاقة', btn_how: 'كيف تعمل', btn_card2: 'اكتشف البطاقة', in_partnership: 'بالشراكة مع',
    about_eyebrow: 'نبذة عن TAM Elite',
    about_h2: 'أكثر من مجرد توفير — <em>إنه أسلوب حياة.</em>',
    pl1: 'الراحة', pl2: 'القيمة', pl3: 'التميّز',
    about_p1: 'TAM Elite <strong>عضوية أسلوب حياة مميزة</strong> تمنح أعضاءها وصولاً ذكياً إلى امتيازات وتجارب مختارة بعناية — وليست بطاقة خصومات تقليدية. ومن خلال شراكات استراتيجية مع أرقى العلامات والمؤسسات، نقدّم لأعضاء TAM Elite تجربة حصرية تجمع بين الراحة والقيمة والتميّز.',
    about_p2: 'سواء كنت تبحث عن أماكن طعام مميزة، أو رحلات استثنائية، أو تجارب ترفيهية فريدة، فإن TAM Elite تمنحك أكثر من مجرد خصم — <strong>إنها تمنحك أسلوب حياة.</strong> انضم إلينا اليوم واكتشف عالماً من الامتيازات.',
    card_eyebrow: 'بطاقة العضوية',
    card_h2: 'بوابتك إلى <em>عالم من الامتيازات.</em>',
    tab_premium: 'بريميوم',
    tier_premium: 'أردوازي عميق بلمعة بلاتينية.',
    tier_vip: 'برونزي دافئ يتدرّج إلى لمسة شامبانيا ناعمة.',
    cap_front_t: 'الواجهة', cap_front: 'اسمك، ورقمك، وفئتك.',
    cap_back_t: 'الخلف', cap_back: 'امسح الرمز في المولات والمتاجر المشاركة.',
    f1_t: 'امسح لتوفّر', f1_d: 'اعرض رمز QR في المولات والمتاجر المشاركة.',
    f2_t: 'عائلة واحدة، فئتان', f2_d: 'تتشارك Premium وVIP لغة تصميم واحدة.',
    f3_t: 'عضوية لا بطاقة دفع', f3_d: 'بلا Visa أو Mastercard — فقط امسح واستمتع.',
    turn: 'قلّب البطاقة', lbl_front: 'الواجهة', lbl_back: 'الخلف',
    how_eyebrow: 'كيف تعمل',
    how_h2: 'بسيطة <em>بتصميمها.</em>',
    step1_no: 'الخطوة ١', step1_t: 'انضم كعضو', step1_d: 'اختر Premium أو VIP واحصل على بطاقة TAM Elite.',
    step2_no: 'الخطوة ٢', step2_t: 'امسح بطاقتك', step2_d: 'اعرضها في المولات والمتاجر المشاركة.',
    step3_no: 'الخطوة ٣', step3_t: 'استمتع بامتيازاتك', step3_d: 'عروض وتجارب مختارة بعناية، بكل سهولة.',
    priv_eyebrow: 'الامتيازات',
    priv_h2: 'امتيازات <em>مختارة بعناية.</em>',
    pv1_t: 'المطاعم', pv1_d: 'أماكن طعام مميزة، مختارة بعناية.',
    pv2_t: 'السفر', pv2_d: 'رحلات استثنائية تجعل الرحلة جزءاً من الامتياز.',
    pv3_t: 'الترفيه', pv3_d: 'تجارب ترفيهية فريدة، تُفتح بمسحة واحدة.',
    pv4_t: 'المولات والمتاجر', pv4_d: 'امسح بطاقتك في المولات والمتاجر المشاركة.',
    vm_eyebrow: 'الرؤية والرسالة',
    vm_h2: 'ننطلق من قطر، <em>ونتطلع إلى العالم.</em>',
    vision_t: 'الرؤية', vision_d: 'أن تصبح TAM Elite علامة رائدة في عضويات أسلوب الحياة المميزة، تنطلق من قطر إلى العالم، لتفتح لأعضائها أبواب الامتيازات والتجارب الاستثنائية أينما كانوا.',
    mission_t: 'الرسالة', mission_d: 'إعادة تعريف العضوية عبر تقديم امتيازات وعروض مختارة بعناية تجمع بين القيمة والحصرية وسهولة الوصول — لتمنح أعضاء TAM Elite أسلوب حياة أكثر تميّزاً، محلياً وعالمياً.',
    values_t: 'القيم الأساسية',
    v1: 'الحصرية', v2: 'التميّز', v3: 'الثقة', v4: 'القيمة', v5: 'الابتكار', v6: 'الفكر العالمي',
    story_eyebrow: 'قصتنا',
    story_h2: 'حيث <em>وُلدت TAM Elite.</em>',
    story_p1: 'في عالم تتزايد فيه الخيارات، أصبحت قيمة الوقت والجودة والتجربة أكبر من أي وقت مضى — ومن هنا وُلدت TAM Elite.',
    story_p2: 'بدأت TAM Elite في قطر برؤية تتجاوز مفهوم بطاقات الخصم التقليدية، لتقدّم عضوية تجمع القيمة والحصرية والراحة والتجارب المميزة في منصة واحدة. نختار لأعضائنا بعناية مجموعة من الامتيازات والعروض والتجارب، ليسهل عليهم اكتشاف أماكن وخدمات وفرص استثنائية تضيف قيمة حقيقية إلى أسلوب حياتهم.',
    story_p3: 'ومع نمو رؤيتنا، لا تتوقف TAM Elite عند حدود قطر — نبني شبكة عضوية ذات نظرة عالمية، تتيح للأعضاء الاستمتاع بعالم من الامتيازات أينما أخذتهم الحياة.',
    story_q: 'TAM Elite أكثر من مجرد عضوية — إنها طريقة أكثر تميّزاً لتجربة الحياة.',
    pt_eyebrow: 'الشراكة',
    pt_h2: 'بالشراكة <em>مع</em>',
    pt_sub: 'تُقدَّم TAM Elite بالشراكة مع مجموعة تم القابضة والشرقي القابضة، وتعمل تحت مظلة مجموعة تم القابضة.',
    pt1_t: 'مجموعة تم القابضة', pt1_d: 'الشركة الأم. تعمل TAM Elite تحت مظلتها.',
    pt2_t: 'الشرقي القابضة', pt2_d: 'شريك في TAM Elite.',
    join_eyebrow: 'انضم إلى TAM Elite',
    join_h2: 'انضم إلينا اليوم واكتشف <em>عالماً من الامتيازات.</em>',
    join_p: 'كن عضواً وادخل إلى طريقة أرقى للعيش.',
    foot_tag: 'طريقة أفضل لتجربة الحياة',
    foot_copy: '© 2026 TAM Elite. جزء من مجموعة تم القابضة.'
  };
  var MQ = {
    en: ['Exclusive Access. Exceptional Experiences.', 'Discover a More Elevated Way to Live.', 'Your Access to a World of Privileges.', 'More Than Savings — A Lifestyle.'],
    ar: ['وصول حصري. تجارب استثنائية.', 'اكتشف طريقة أرقى للعيش.', 'بوابتك إلى عالم من الامتيازات.', 'أكثر من مجرد توفير — إنه أسلوب حياة.']
  };
  var mq = $('#mqTrack');
  function buildMarquee(l) {
    var star = '<svg class="mq-star" aria-hidden="true"><use href="#star8"/></svg>';
    var one = '<div class="mq-group">' + MQ[l].map(function (t) { return '<span class="mq-item"' + (l === 'ar' ? ' dir="rtl"' : '') + '>' + t + '</span>' + star; }).join('') + '</div>';
    var hid = one.replace('class="mq-group"', 'class="mq-group" aria-hidden="true"');
    mq.innerHTML = one + hid + hid + hid;
  }
  var langBtns = $$('.lang');
  function setLang(l) {
    var root = document.documentElement;
    root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
    $$('[data-k]').forEach(function (el) {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      var k = el.dataset.k;
      el.innerHTML = (l === 'ar' && AR[k] !== undefined) ? AR[k] : el.dataset.en;
    });
    buildMarquee(l);
    langBtns.forEach(function (b) {
      b.textContent = l === 'ar' ? 'EN' : 'ع';
      b.setAttribute('aria-label', l === 'ar' ? 'Switch language to English' : 'Switch language to Arabic');
    });
    try { localStorage.setItem('tam-lang', l); } catch (e) { }
  }
  var saved = 'en';
  try { saved = localStorage.getItem('tam-lang') || 'en'; } catch (e) { }
  buildMarquee('en');
  if (saved === 'ar') setLang('ar');
  langBtns.forEach(function (b) { b.addEventListener('click', function () { setLang(document.documentElement.lang === 'ar' ? 'en' : 'ar'); }); });

  /* ---------------------------------------------------------------- reveal */
  var nav = $('#nav');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach(function (el) { io.observe(el); });
  } else { $$('.rv').forEach(function (el) { el.classList.add('in'); }); }

  /* ------------------------------------------------------ per-card 3D tilt */
  $$('.js-tilt').forEach(function (t) {
    var glare = $('.glare', t);
    t.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var r = t.getBoundingClientRect();
      var px = clamp((e.clientX - r.left) / r.width, 0, 1), py = clamp((e.clientY - r.top) / r.height, 0, 1);
      t.classList.add('hot');
      t.style.setProperty('--ry', ((px - .5) * 18).toFixed(2) + 'deg');
      t.style.setProperty('--rx', ((.5 - py) * 14).toFixed(2) + 'deg');
      t.style.setProperty('--s', '1.035');
      if (glare) { glare.style.setProperty('--gx', (px * 100).toFixed(1) + '%'); glare.style.setProperty('--gy', (py * 100).toFixed(1) + '%'); }
    });
    t.addEventListener('pointerleave', function () {
      t.classList.remove('hot');
      t.style.setProperty('--ry', '0deg'); t.style.setProperty('--rx', '0deg'); t.style.setProperty('--s', '1');
    });
  });

  /* --------------------------------------------------------- card showcase */
  var sticky = $('.cs-sticky'), cs = $('#card'), track = $('#csTrack'), flipper = $('#flipper'), floor = $('#floor'), bar = $('#csBar'), stage = $('#csStage'), turnBtn = $('#turnBtn');
  var mode = RM ? 'manual' : 'scroll';
  cs.dataset.mode = mode;
  var manual = 0;
  var cur = { ry: -16, rx: 8 }, tilt = { x: 0, y: 0 }, tiltT = { x: 0, y: 0 };
  var faces = $$('.face', cs);

  function csFrame() {
    var flipT, prog;
    if (mode === 'scroll') {
      var r = track.getBoundingClientRect();
      var total = Math.max(1, r.height - sticky.getBoundingClientRect().height);
      prog = clamp(-r.top / total, 0, 1);
      flipT = ease(clamp((prog - .12) / .62, 0, 1));
    } else { flipT = manual; prog = manual; }
    var tRy = -16 + flipT * 208;
    var tRx = 8 * (1 - flipT) + Math.sin(flipT * Math.PI) * 8;
    if (RM) { cur.ry = tRy; cur.rx = tRx; tilt.x = 0; tilt.y = 0; }
    else {
      cur.ry = lerp(cur.ry, tRy, .13); cur.rx = lerp(cur.rx, tRx, .13);
      tilt.x = lerp(tilt.x, tiltT.x, .12); tilt.y = lerp(tilt.y, tiltT.y, .12);
    }
    flipper.style.setProperty('--fry', (cur.ry + tilt.y).toFixed(2) + 'deg');
    flipper.style.setProperty('--frx', (cur.rx + tilt.x).toFixed(2) + 'deg');
    var ang = ((cur.ry % 360) + 360) % 360;
    var face = (ang > 90 && ang < 270) ? 'back' : 'front';
    if (cs.dataset.face !== face) cs.dataset.face = face;
    floor.style.setProperty('--fs', (.42 + .58 * Math.abs(Math.cos(cur.ry * Math.PI / 180))).toFixed(3));
    bar.style.setProperty('--p', prog.toFixed(3));
  }

  function turn() {
    if (mode === 'scroll') {
      var r = track.getBoundingClientRect();
      var total = Math.max(1, r.height - sticky.getBoundingClientRect().height);
      var want = cs.dataset.face === 'front' ? .84 : .04;
      window.scrollTo({ top: window.scrollY + r.top + total * want, behavior: 'smooth' });
    } else { manual = manual ? 0 : 1; csFrame(); }
  }
  if (turnBtn) turnBtn.addEventListener('click', turn);
  stage.addEventListener('click', function (e) { if (e.target.closest('.turn')) return; turn(); });
  stage.style.cursor = 'pointer';

  if (FINE) {
    var persp = $('.cs-persp', cs);
    stage.addEventListener('pointermove', function (e) {
      var r = persp.getBoundingClientRect();
      var nx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1.2, 1.2);
      var ny = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1.2, 1.2);
      tiltT.y = nx * 9; tiltT.x = -ny * 7;
      var px = clamp((e.clientX - r.left) / r.width, 0, 1), py = clamp((e.clientY - r.top) / r.height, 0, 1);
      faces.forEach(function (f) {
        f.classList.add('hot');
        var g = $('.glare', f);
        g.style.setProperty('--gx', ((cs.dataset.face === 'back' ? 1 - px : px) * 100).toFixed(1) + '%');
        g.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      });
    });
    stage.addEventListener('pointerleave', function () {
      tiltT.x = 0; tiltT.y = 0;
      faces.forEach(function (f) { f.classList.remove('hot'); });
    });
  }

  /* tier tabs */
  var tabs = $$('.tab', cs);
  function setTier(t) {
    cs.dataset.tier = t;
    tabs.forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tier === t ? 'true' : 'false'); b.tabIndex = b.dataset.tier === t ? 0 : -1; });
  }
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function (e) { e.stopPropagation(); setTier(b.dataset.tier); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { var n = tabs[(i + 1) % tabs.length]; setTier(n.dataset.tier); n.focus(); }
    });
  });
  setTier('premium');

  /* ----------------------------------------------------- global animation */
  var heroInner = $('#hsInner'), bgGlass = $('#bgGlass'), bgGlow = $('#bgGlow');
  var st = { mx: 0, my: 0, px: 0, py: 0, tx: window.innerWidth * .5, ty: window.innerHeight * .3, gx: window.innerWidth * .5, gy: window.innerHeight * .3 };
  if (!FINE && bgGlow) bgGlow.style.display = 'none';
  if (FINE) {
    window.addEventListener('pointermove', function (e) {
      st.mx = (e.clientX / window.innerWidth - .5) * 2; st.my = (e.clientY / window.innerHeight - .5) * 2;
      st.tx = e.clientX; st.ty = e.clientY;
    }, { passive: true });
  }
  function frame() {
    if (!document.hidden) {
      var sy = window.scrollY || 0;
      nav.classList.toggle('scrolled', sy > 30);
      st.px = lerp(st.px, st.mx, .06); st.py = lerp(st.py, st.my, .06);
      heroInner.style.setProperty('--hry', (st.px * 8).toFixed(2) + 'deg');
      heroInner.style.setProperty('--hrx', (-st.py * 5).toFixed(2) + 'deg');
      bgGlass.style.setProperty('--gx', (-st.px * 16).toFixed(1) + 'px');
      bgGlass.style.setProperty('--gy', (-st.py * 10 + Math.sin(sy / 1400) * 34).toFixed(1) + 'px');
      st.gx = lerp(st.gx, st.tx, .08); st.gy = lerp(st.gy, st.ty, .08);
      bgGlow.style.transform = 'translate3d(' + st.gx.toFixed(1) + 'px,' + st.gy.toFixed(1) + 'px,0)';
      csFrame();
    }
    requestAnimationFrame(frame);
  }
  if (RM) {
    csFrame();
    window.addEventListener('resize', csFrame);
  } else { requestAnimationFrame(frame); }
})();

