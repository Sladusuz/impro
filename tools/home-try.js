// ---- "Saytingizni sinab ko'ring": nom yoziladi, namuna sayt shu zahoti o'zgaradi ----
(function () {
  var D = TRY, inp = $('#tyn'), w = $('#tyw'), m = $('#tym'), key = Object.keys(D)[0], manual = false, timer = 0, seen = false;
  if (!inp || !w) return;
  var CYR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h' };
  function slug(s) { return s.toLowerCase().replace(/[а-яёўқғҳ]/g, function (c) { return CYR[c] == null ? '' : CYR[c]; }).replace(/['ʻʼ’‘`]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function name(n) {
    var d = D[key]; n = n.trim() || d.e;
    $$('[data-tn]').forEach(function (e) { e.textContent = n; });
    $('#tyi').textContent = (Array.from(n)[0] || '').toUpperCase(); $('#tyu').textContent = (slug(n) || 'biznes') + '.uz'; $('#tyq').textContent = d.q.replace('{n}', function () { return n; });
  }
  function look(k) {
    key = k; var d = D[k], t = $('#tyt');
    w.style.setProperty('--c', d.c); w.style.setProperty('--i', d.i); w.style.setProperty('--k', d.a); w.style.setProperty('--o', d.o); w.classList.toggle('sf', !!d.s);
    t.textContent = ''; d.h.split('*').forEach(function (p, i) { var e = document.createElement(i % 2 ? 'em' : 'span'); e.textContent = p; t.appendChild(e); });
    $('#typ').textContent = d.p; $('#tyb').textContent = d.b; $('#tyg').src = $('#tyh').src = '/img/p/' + d.img + '.jpg'; $('#tyd').href = '/demo/' + d.demo + '/';
    $$('#tyc button').forEach(function (b) { var on = b.dataset.k === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    w.classList.remove('sw'); void w.offsetWidth; w.classList.add('sw'); name(inp.value);
  }
  function stop() { manual = true; clearInterval(timer); }
  $$('#tyc button').forEach(function (b) { b.addEventListener('click', function () { stop(); look(b.dataset.k); }); });
  inp.addEventListener('focus', stop); inp.addEventListener('input', function () { stop(); name(inp.value); });
  $('#tyo').addEventListener('click', function () { var d = D[key], n = inp.value.trim(); if (!n) { stop(); inp.focus(); return; } toForm(d.r.replace('{n}', function () { return n; })); });
  look(key);
  // foydalanuvchi tegmaguncha sohalar o'zi almashib turadi
  if (!reduce && window.IntersectionObserver) new IntersectionObserver(function (es) { clearInterval(timer); if (es[0].isIntersecting && !manual) timer = setInterval(function () { var k = Object.keys(D); look(k[(k.indexOf(key) + 1) % k.length]); }, 3600); }, { threshold: .35 }).observe(m);
  if (fine && !reduce) { m.addEventListener('pointermove', function (e) { var r = m.getBoundingClientRect(); w.style.setProperty('--ty', ((e.clientX - r.left) / r.width - .5) * 12 + 'deg'); w.style.setProperty('--tx', (.5 - (e.clientY - r.top) / r.height) * 8 + 'deg'); }); m.addEventListener('pointerleave', function () { w.style.removeProperty('--ty'); w.style.removeProperty('--tx'); }); $$('.bx').forEach(function (b) { b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.setProperty('--mx', e.clientX - r.left + 'px'); b.style.setProperty('--my', e.clientY - r.top + 'px'); }); }); }
  // telefon menyusi
  var mn = $('#mn'), mb = $('#mnb'); function menu(o) { mn.hidden = !o; mb.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; if (o) $('#mnx').focus(); else mb.focus({ preventScroll: true }); }
  mb.addEventListener('click', function () { menu(true); }); $('#mnx').addEventListener('click', function () { menu(false); }); $$('#mn>a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); }); document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !mn.hidden) menu(false); });
})();
