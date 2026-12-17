// Header language menu. The page's own language link stays as the no-JavaScript fallback.
// Arabic and English are real versions; the other entries open the English page.
(function () {
  var link = document.querySelector('a.lang-switch');
  var actions = document.querySelector('.nav-actions');
  if (!link && !actions) return;
  // Pages with no Arabic twin have no link: "Arabic" then opens the Arabic home page.
  var isArabic = document.documentElement.lang === 'ar';
  var here = location.pathname + location.search;
  var english = isArabic && link ? link.getAttribute('href') : here;
  var arabic = isArabic ? here : link ? link.getAttribute('href') : '/ar/';

  var style = document.createElement('style');
  style.textContent =
    '.lang-menu{position:relative;display:inline-flex}' +
    '.lang-menu>button{gap:6px;cursor:pointer;font-family:inherit;color:inherit;text-transform:uppercase}' +
    '.lang-menu>button::after{content:"";width:6px;height:6px;border:solid currentColor;border-width:0 2px 2px 0;transform:translateY(-2px) rotate(45deg)}' +
    '.lang-menu ul{position:absolute;top:calc(100% + 8px);inset-inline-end:0;z-index:200;min-width:170px;margin:0;padding:6px;list-style:none;background:#fff;border:1px solid rgba(11,13,15,.14);border-radius:12px;box-shadow:0 14px 34px rgba(11,13,15,.18)}' +
    '.lang-menu ul[hidden]{display:none}' +
    '.lang-menu li a{display:block;padding:8px 12px;border-radius:8px;color:#0b0d0f;font-size:.9rem;font-weight:600;text-align:start;text-decoration:none;white-space:nowrap}' +
    '.lang-menu li a:hover,.lang-menu li a:focus-visible{background:#fbe12a}' +
    '.lang-menu li a[aria-current]{background:#f1f1f1}';
  document.head.appendChild(style);

  var box = document.createElement('div');
  box.className = 'lang-menu';
  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'lang-switch';
  button.textContent = 'Languages';
  button.setAttribute('aria-expanded', 'false');
  var list = document.createElement('ul');
  list.hidden = true;

  [['English', 'en', english], ['العربية', 'ar', arabic], ['Deutsch', 'de'], ['中文', 'zh'],
   ['Français', 'fr'], ['Español', 'es'], ['Italiano', 'it'], ['Türkçe', 'tr'],
   ['Русский', 'ru'], ['हिन्दी', 'hi']].forEach(function (entry) {
    var item = document.createElement('li');
    var a = document.createElement('a');
    a.textContent = entry[0];
    a.lang = entry[1];
    a.href = entry[2] || english;
    if (!entry[2]) a.rel = 'nofollow';
    if (entry[1] === (isArabic ? 'ar' : 'en')) a.setAttribute('aria-current', 'true');
    item.appendChild(a);
    list.appendChild(item);
  });

  function open(state) {
    list.hidden = !state;
    button.setAttribute('aria-expanded', String(state));
  }
  button.addEventListener('click', function () { open(list.hidden); });
  document.addEventListener('click', function (e) { if (!box.contains(e.target)) open(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !list.hidden) { open(false); button.focus(); }
  });

  box.appendChild(button);
  box.appendChild(list);
  if (link) link.replaceWith(box);
  else actions.prepend(box);
})();
