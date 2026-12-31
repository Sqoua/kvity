/* KVITY landing — behaviour. Plain JavaScript, no dependencies. Loaded with `defer`. */
(function () {
  'use strict';

  /* ---------------------------------------------------------------
     Settings you may want to change
     --------------------------------------------------------------- */
  // TODO: paste the form endpoint here (Formspree, Web3Forms, Getform, own server...).
  // While these are empty the forms run in DEMO mode: validation + success message, nothing is sent anywhere.
  var ORDER_ENDPOINT = '';
  var NEWSLETTER_ENDPOINT = '';

  /* ---------------------------------------------------------------
     Texts: [English, Ukrainian]
     --------------------------------------------------------------- */
  var I18N = {
 "aClose": [
  "Close",
  "Закрити"
 ],
 "aEmail": [
  "Email",
  "Email"
 ],
 "aLang": [
  "Language",
  "Мова"
 ],
 "aMenu": [
  "Menu",
  "Меню"
 ],
 "aTop": [
  "Back to top",
  "Нагору"
 ],
 "altEnjoy": [
  "Pink and white bouquet in a glass vase by a window",
  "Рожево-білий букет у скляній вазі біля вікна"
 ],
 "altHome": [
  "Dining table set with small bouquets and candles",
  "Обідній стіл із невеликими букетами та свічками"
 ],
 "altMeet": [
  "A small flowering plant in a white pot on a shelf in soft light",
  "Невелика квітуча рослина в білому горщику на полиці в м’якому світлі"
 ],
 "altOffice": [
  "Meeting room with a bouquet on the table",
  "Переговорна кімната з букетом на столі"
 ],
 "altPlan": [
  "Hands wrapping a pink and white bouquet on a wooden workbench",
  "Руки загортають рожево-білий букет на дерев’яному столі"
 ],
 "altResto": [
  "Restaurant table with a low bouquet among the glasses",
  "Стіл у ресторані з низьким букетом серед келихів"
 ],
 "altRevDesk": [
  "Olive branch in a small vase next to a laptop",
  "Гілка оливи в невеликій вазі поруч із ноутбуком"
 ],
 "altRevGift": [
  "Peach and pink dahlia bouquet wrapped in kraft paper",
  "Букет персикових і рожевих жоржин у крафтовому папері"
 ],
 "altRevResto": [
  "Pink flowers in a glass on a candle-lit restaurant table",
  "Рожеві квіти у склянці на столі ресторану при свічках"
 ],
 "altRevStudio": [
  "Red bouquet on the reception desk of a studio",
  "Червоний букет на ресепшені студії"
 ],
 "eName": [
  "Enter your name",
  "Вкажіть ім’я"
 ],
 "ePhone": [
  "Enter a valid phone number",
  "Вкажіть коректний номер телефону"
 ],
 "metaDesc": [
  "Seasonal bouquets for your home, office or restaurant, hand delivered in Kyiv, Lviv, Odesa and Dnipro. Weekly, bi-weekly or monthly. Book a free consultation.",
  "Сезонні букети для дому, офісу чи ресторану з доставкою вручну: Київ, Львів, Одеса, Дніпро. Щотижня, раз на два тижні або щомісяця. Безкоштовна консультація."
 ],
 "metaTitle": [
  "KVITY — flower subscription for home, office & restaurant",
  "KVITY — квіткова підписка для дому, офісу та ресторану"
 ],
 "pBi": [
  "2,100",
  "2 100"
 ],
 "pMonthly": [
  "2,400",
  "2 400"
 ],
 "pWeekly": [
  "1,800",
  "1 800"
 ],
 "t0": [
  "How it works",
  "Як це працює"
 ],
 "t1": [
  "Arrangements",
  "Композиції"
 ],
 "t10": [
  "Fresh every week ✿ Hand delivered ✿ Designed for your space ✿ Seasonal stems ✿ ",
  "Свіжі щотижня ✿ Доставка вручну ✿ Під ваш простір ✿ Сезонні квіти ✿ "
 ],
 "t100": [
  "We use cookies to keep the site working and to understand how it is used. You can turn them off in your browser.",
  "Ми використовуємо cookies, щоб сайт працював і щоб розуміти, як ним користуються. Їх можна вимкнути в налаштуваннях браузера."
 ],
 "t101": [
  "Got it",
  "Зрозуміло"
 ],
 "t11": [
  "Three steps to",
  "Три кроки до"
 ],
 "t12": [
  "a\u00a0room in\u00a0bloom",
  "квітів навколо"
 ],
 "t13": [
  "Bespoke curation, one plan, and fresh flowers always right on time",
  "Індивідуальний підбір, один план і свіжі квіти завжди вчасно"
 ],
 "t14": [
  "Meet",
  "Знайомство"
 ],
 "t15": [
  "Tell us about the room, the light and the colours you love",
  "Розкажіть нам про кімнату, світло та кольори, які ви любите"
 ],
 "t16": [
  "Plan",
  "План"
 ],
 "t17": [
  "Pick your rhythm, weekly, bi-weekly or monthly, and approve the proposal",
  "Оберіть ритм — щотижня, раз на два тижні або щомісяця — і погодьте пропозицію"
 ],
 "t18": [
  "Enjoy",
  "Насолоджуйтесь"
 ],
 "t19": [
  "We bring each arrangement to your door and take the old one away",
  "Ми привозимо кожну композицію до дверей і забираємо стару"
 ],
 "t2": [
  "Subscriptions",
  "Підписки"
 ],
 "t20": [
  "Flowers for ",
  "Квіти в "
 ],
 "t21": [
  "every space",
  "кожен простір"
 ],
 "t22": [
  "At home",
  "Вдома"
 ],
 "t23": [
  "Soft, loose bouquets for the dining table and the hallway",
  "М’які, невимушені букети для обіднього столу та передпокою"
 ],
 "t24": [
  "In the office",
  "В офісі"
 ],
 "t25": [
  "Calm, long-lasting compositions for lobbies and meeting rooms",
  "Спокійні, стійкі композиції для лобі та переговорних"
 ],
 "t26": [
  "At the restaurant",
  "У ресторані"
 ],
 "t27": [
  "Low table pieces that match your menu and never block the view",
  "Низькі композиції для столів, що пасують до меню й не закривають огляд"
 ],
 "t28": [
  "Choose your ",
  "Оберіть свій "
 ],
 "t29": [
  "rhythm",
  "ритм"
 ],
 "t3": [
  "FAQ",
  "Запитання"
 ],
 "t30": [
  "Monthly",
  "Щомісяця"
 ],
 "t31": [
  "Weekly",
  "Щотижня"
 ],
 "t32": [
  "Bi-weekly",
  "Раз на два тижні"
 ],
 "t33": [
  "One statement bouquet a month",
  "Один ефектний букет на місяць"
 ],
 "t34": [
  "Vase included on first delivery",
  "Ваза — у першій доставці"
 ],
 "t35": [
  "Fresh flowers every Monday",
  "Свіжі квіти щопонеділка"
 ],
 "t36": [
  "Seasonal stems, old ones collected",
  "Сезонні стебла, старі забираємо"
 ],
 "t37": [
  "A new arrangement every two weeks",
  "Нова композиція раз на два тижні"
 ],
 "t38": [
  "Free changes to your palette",
  "Безкоштовна зміна палітри"
 ],
 "t39": [
  "Choose",
  "Обрати"
 ],
 "t4": [
  "Book consultation",
  "Консультація"
 ],
 "t40": [
  "Prices are per bouquet",
  "Ціни вказані за один букет"
 ],
 "t41": [
  "Kind words, ",
  "Теплі слова "
 ],
 "t42": [
  "in bloom",
  "квітнуть"
 ],
 "t43": [
  "Our reception used to feel too sterile. Now, that weekly bouquet sets a warm mood the second clients walk in.",
  "Наша рецепція раніше здавалася надто стерильною. Тепер цей щотижневий букет задає теплий настрій, щойно клієнти заходять."
 ],
 "t44": [
  "Staring at a screen all day gets overwhelming. Having fresh eucalyptus next to my laptop lets me slow down and enjoy its scent.",
  "Цілий день дивитися в екран виснажливо. Свіжий евкаліпт біля ноутбука дає змогу сповільнитися й насолодитися його ароматом."
 ],
 "t45": [
  "We got tired of predictable roses. Their wild arrangements bring such an organic aesthetic that guests love taking photos of their table.",
  "Нам набридли передбачувані троянди. Їхні сміливі композиції дарують таку органічну естетику, що гості із задоволенням фотографують свій стіл."
 ],
 "t46": [
  "I sent a surprise bouquet to my mum. She called sounding so happy — admiring the colors and spring scent — before I even saw the delivery note.",
  "Я надіслала мамі букет-сюрприз. Вона зателефонувала така щаслива, захоплена барвами й весняним ароматом, ще до того, як я побачила повідомлення про доставку."
 ],
 "t47": [
  "Daria M. · architecture studio, Kyiv",
  "Дарія М. · архітектурна студія, Київ"
 ],
 "t48": [
  "Taras V. · home subscription, Lviv",
  "Тарас В. · домашня підписка, Львів"
 ],
 "t49": [
  "Andrii K. · restaurant, Odesa",
  "Андрій К. · ресторан, Одеса"
 ],
 "t5": [
  "Where",
  "Там, де"
 ],
 "t50": [
  "Iryna S. · gift delivery, Dnipro",
  "Ірина С. · доставка в подарунок, Дніпро"
 ],
 "t51": [
  "Your story could bloom here.",
  "Ваша історія могла б розквітнути тут."
 ],
 "t52": [
  "Share your story",
  "Поділитися історією"
 ],
 "t53": [
  "Good to",
  "Корисно"
 ],
 "t54": [
  "know",
  "знати"
 ],
 "t55": [
  "Is the consultation really free?",
  "Чи справді консультація безкоштовна?"
 ],
 "t56": [
  "Yes. We visit or call, look at your space and send a proposal with no obligation.",
  "Так. Ми приїздимо або телефонуємо, дивимося на ваш простір і надсилаємо пропозицію без зобов’язань."
 ],
 "t57": [
  "Can I pause my subscription?",
  "Чи можна призупинити підписку?"
 ],
 "t58": [
  "Any time, up to three days before the next delivery.",
  "У будь-який момент, не пізніше ніж за три дні до наступної доставки."
 ],
 "t59": [
  "Which cities do you serve?",
  "У яких містах ви працюєте?"
 ],
 "t6": [
  "spaces",
  "простір"
 ],
 "t60": [
  "Kyiv, Lviv, Odesa and Dnipro.",
  "Київ, Львів, Одеса та Дніпро."
 ],
 "t61": [
  "Do I need my own vase?",
  "Чи потрібна мені власна ваза?"
 ],
 "t62": [
  "No, we bring one with the first delivery.",
  "Ні, ми привеземо її з першою доставкою."
 ],
 "t63": [
  "Let's talk",
  "Поговорімо"
 ],
 "t64": [
  "flowers",
  "про квіти"
 ],
 "t65": [
  "Tell us about your space. A florist will reply within one business day",
  "Розкажіть про свій простір. Флорист(-ка) відповість протягом одного робочого дня"
 ],
 "t66": [
  "Full name",
  "Ім’я та прізвище"
 ],
 "t67": [
  "Phone",
  "Телефон"
 ],
 "t69": [
  "City",
  "Місто"
 ],
 "t7": [
  "bloom",
  "цвіте"
 ],
 "t70": [
  "Kyiv",
  "Київ"
 ],
 "t71": [
  "Lviv",
  "Львів"
 ],
 "t72": [
  "Odesa",
  "Одеса"
 ],
 "t73": [
  "Dnipro",
  "Дніпро"
 ],
 "t74": [
  "Comments",
  "Коментар"
 ],
 "t75": [
  "Send request",
  "Надіслати запит"
 ],
 "t76": [
  "Explore",
  "Меню"
 ],
 "t77": [
  "Say hello",
  "Контакти"
 ],
 "t78": [
  "Kyiv, Yaroslaviv Val St, 00",
  "Київ, Ярославів Вал, 00"
 ],
 "t79": [
  "Mon–Sat, 09:00–19:00",
  "Пн–Сб, 09:00–19:00"
 ],
 "t8": [
  "Seasonal bouquets for your home, office, or restaurant. From ₴1,800 per bouquet",
  "Сезонні букети для вашого дому, офісу чи ресторану. Від 1 800 ₴ за букет"
 ],
 "t80": [
  "Seasonal letters",
  "Сезонні листи"
 ],
 "t81": [
  "New arrangements and flower care tips",
  "Нові композиції та поради з догляду за квітами"
 ],
 "t82": [
  "Your email",
  "Ваш email"
 ],
 "t83": [
  "Subscribe",
  "Підписатися"
 ],
 "t85": [
  "Privacy policy",
  "Політика приватності"
 ],
 "t86": [
  "Privacy ",
  "Політика "
 ],
 "t87": [
  "policy",
  "приватності"
 ],
 "t88": [
  "Kvity flower studio · Kyiv, Ukraine",
  "Квіткова студія Kvity · Київ, Україна"
 ],
 "t89": [
  "What we collect",
  "Які дані ми збираємо"
 ],
 "t9": [
  "Book a free consultation",
  "Безкоштовна консультація"
 ],
 "t90": [
  "Your name, phone number, city, wishes in the comments, and email — if you subscribed to the newsletter.",
  "Ваше ім’я, номер телефону, місто, побажання у коментарі, а також email — якщо ви підписалися на розсилку."
 ],
 "t91": [
  "Why we collect it",
  "Навіщо ми це робимо"
 ],
 "t92": [
  "To arrange your consultation, prepare and deliver your orders, manage your subscription and answer your questions. We send news only if you subscribe.",
  "Щоб домовитися про консультацію, готувати й доставляти замовлення, керувати підпискою та відповідати на запитання. Новини надсилаємо лише за вашою згодою."
 ],
 "t93": [
  "Sharing",
  "Передача третім особам"
 ],
 "t94": [
  "We never sell your data. We share only what is needed with couriers and payment providers who help us fulfil your order, or as required by law.",
  "Ми ніколи не продаємо ваші дані. Передаємо лише необхідне кур’єрам і платіжним сервісам, які допомагають виконати замовлення, або коли цього вимагає закон."
 ],
 "t95": [
  "Storage and security",
  "Зберігання та безпека"
 ],
 "t96": [
  "We keep your data for as long as your account is active or as long as the law requires, and protect it with technical and organisational measures.",
  "Ми зберігаємо дані, поки ваш акаунт активний або поки цього вимагає закон, і захищаємо їх належними технічними й організаційними заходами."
 ],
 "t97": [
  "Your rights",
  "Ваші права"
 ],
 "t98": [
  "Under the Law of Ukraine “On Personal Data Protection” you may ask to see, correct or delete your data, and withdraw your consent at any time. Write to hello@kvity.studio.",
  "Відповідно до Закону України «Про захист персональних даних» ви можете запросити, виправити чи видалити свої дані та в будь-який момент відкликати згоду. Пишіть на hello@kvity.studio."
 ],
 "t99": [
  "Cookies",
  "Cookies"
 ],
 "tFerr1": [
  "We could not send it",
  "Не вдалося надіслати"
 ],
 "tFerr2": [
  "Please check the highlighted fields and try again",
  "Перевірте, будь ласка, підсвічені поля й спробуйте ще раз"
 ],
 "tPlanLabel": [
  "Plan",
  "Підписка"
 ],
 "tPlanNone": [
  "Help me choose",
  "Допоможіть обрати"
 ],
 "tSent1": [
  "Request sent",
  "Запит надіслано"
 ],
 "tSent2": [
  "Thank you! We will call you within one business day",
  "Дякуємо! Ми зателефонуємо вам протягом одного робочого дня"
 ],
 "tToast1": [
  "You are subscribed",
  "Ви підписані на розсилку"
 ],
 "tToast2": [
  "Thank you! Your first letter is on its way. You can unsubscribe any time using the link in every email",
  "Дякуємо! Перший лист надійде найближчим часом. Відписатися можна в будь-який момент за посиланням у кожному листі"
 ],
 "tToastErr": [
  "Please enter a valid email address",
  "Будь ласка, введіть коректну адресу електронної пошти"
 ]
};

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var S = { uk: false, menu: false, policy: false, polClosing: false, errs: {}, scrolled: false, hideBar: false };
  var app = $('#app'), live = $('#live'), tb = $('.tb'), hdr = $('.tb .hdr'), totop = $('.totop');

  function tr(k) { var v = I18N[k]; return v ? v[S.uk ? 1 : 0] : ''; }
  function still() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* ---------------------------------------------------------------
     Language
     --------------------------------------------------------------- */
  function i18n(root) {
    $$('[data-i]', root).forEach(function (el) { var v = tr(el.getAttribute('data-i')); if (el.textContent !== v) el.textContent = v; });
    $$('[data-i-ph]', root).forEach(function (el) { el.placeholder = tr(el.getAttribute('data-i-ph')); });
    $$('[data-i-alt]', root).forEach(function (el) { el.alt = tr(el.getAttribute('data-i-alt')); });
    $$('[data-i-aria]', root).forEach(function (el) { el.setAttribute('aria-label', tr(el.getAttribute('data-i-aria'))); });
    $$('[data-ll]', root).forEach(function (el) { el.textContent = S.uk ? 'EN' : 'UA'; });
    $$('[data-pu]', root).forEach(function (el) { el.classList.toggle('pu', S.uk); });
  }
  function renderLang() {
    document.documentElement.lang = S.uk ? 'uk' : 'en';
    document.title = tr('metaTitle');
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', tr('metaDesc'));
    i18n(document);
    var rr = $('#revRow'); if (rr) rr.classList.toggle('uq', S.uk);
    var faqBud = $('#faq > img[data-bud]'); if (faqBud) faqBud.style.left = S.uk ? 'calc(14% + 44px)' : '14%';
    $$('.cur.cb').forEach(function (e) { e.style.display = S.uk ? 'none' : 'inline'; });
    $$('.cur.ca').forEach(function (e) { e.style.display = S.uk ? 'inline' : 'none'; });
    renderErrs();
  }
  function toggleLang(btn) { if (btn && btn.blur) btn.blur(); S.uk = !S.uk; renderLang(); tick(); }

  /* ---------------------------------------------------------------
     Header bar, back-to-top, menu
     --------------------------------------------------------------- */
  function renderBar() {
    tb.style.background = S.scrolled ? 'rgba(16,23,15,.62)' : 'transparent';
    var bl = S.scrolled ? 'blur(16px)' : 'none';
    tb.style.webkitBackdropFilter = bl; tb.style.backdropFilter = bl;
    tb.style.translate = S.hideBar ? '0 -110%' : '0 0';
    hdr.style.minHeight = (S.scrolled ? 72 : 96) + 'px';
    totop.setAttribute('data-on', S.scrolled ? '1' : '0');
  }
  function setBar(p) {
    var ch = false;
    for (var k in p) if (S[k] !== p[k]) { S[k] = p[k]; ch = true; }
    if (ch) renderBar();
  }
  function mount(id, parent, before) {
    var n = document.getElementById(id).content.firstElementChild.cloneNode(true);
    i18n(n);
    parent.insertBefore(n, before || null);
    return n;
  }
  var overlay = null, mobileMenu = null;
  function setMenu(on) {
    if (on === S.menu) return;
    S.menu = on;
    var burger = $('.bg');
    burger.setAttribute('data-open', on ? '1' : '0');
    burger.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on) {
      $$('.mo.closing, .mn.closing').forEach(function (n) { n.remove(); });   // reopened while the old one was still fading out
      overlay = mount('tpl-mo', app, tb);
      mobileMenu = mount('tpl-mn', hdr);
    } else {
      // fade out in 160 ms (see .closing in style.css), then remove
      var o = overlay, m = mobileMenu;
      overlay = mobileMenu = null;
      [o, m].forEach(function (n) { if (n) n.classList.add('closing'); });
      setTimeout(function () { [o, m].forEach(function (n) { if (n) n.remove(); }); }, 170);
    }
  }

  /* ---------------------------------------------------------------
     Toasts
     --------------------------------------------------------------- */
  var toast = null, toastKind = '', toastTimer = 0;
  function dropToast() { if (toast) toast.remove(); toast = null; toastKind = ''; }
  function showToast(kind, ms) {
    clearTimeout(toastTimer);
    if (toast && toastKind === kind) toast.classList.remove('pop-out');
    else { dropToast(); toast = mount('tpl-toast-' + kind, live); toastKind = kind; $$('[data-i]', live).forEach(function (el) { el.textContent = tr(el.dataset.i); }); }
    toastTimer = setTimeout(function () {
      if (toast) toast.classList.add('pop-out');
      toastTimer = setTimeout(dropToast, 450);
    }, ms);
  }

  /* ---------------------------------------------------------------
     Privacy policy modal
     --------------------------------------------------------------- */
  var modal = null, polTimer = 0, lastFocus = null;
  function openPolicy() {
    clearTimeout(polTimer);
    if (!modal) { lastFocus = document.activeElement; modal = mount('tpl-policy', app); }
    else modal.classList.remove('cl');
    S.policy = true; S.polClosing = false;
    var d = $('[role=dialog]', modal); if (d) d.focus({ preventScroll: true });
  }
  function closePolicy() {
    if (!S.policy || S.polClosing) return;
    S.polClosing = true;
    if (modal) modal.classList.add('cl');
    clearTimeout(polTimer);
    polTimer = setTimeout(function () {
      if (modal) modal.remove();
      modal = null; S.policy = false; S.polClosing = false;
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }, 200);
  }
  function trapTab(e) {
    if (!modal || e.key !== 'Tab') return;
    var f = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modal).filter(function (x) { return !x.disabled && x.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === $('[role=dialog]', modal))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------------------------------------------------------------
     Forms
     --------------------------------------------------------------- */
  function renderErrs() {
    ['name', 'phone'].forEach(function (k) {
      var span = $('[data-err="' + k + '"]'); if (!span) return;
      var input = span.parentNode.querySelector('input');
      var bad = !!S.errs[k];
      span.textContent = bad ? tr(k === 'name' ? 'eName' : 'ePhone') : '';
      input.style.borderBottomColor = bad ? '#FFD6D6' : '#fff';
      if (bad) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    });
  }
  function fitTa(t) {
    var w = t.parentElement;
    if (!w) return;
    var m = t._m;
    if (!m || !m.isConnected) {
      m = t._m = document.createElement('textarea');
      m.setAttribute('aria-hidden', 'true'); m.tabIndex = -1; m.readOnly = true;
      m.style.cssText = 'position:absolute;left:0;top:0;height:0;visibility:hidden;pointer-events:none;overflow:hidden;border:0;margin:0;resize:none;box-sizing:border-box';
      w.appendChild(m);
    }
    var cs = getComputedStyle(t);
    m.style.width = t.clientWidth + 'px';
    m.style.fontFamily = cs.fontFamily; m.style.fontSize = cs.fontSize; m.style.fontWeight = cs.fontWeight;
    m.style.lineHeight = cs.lineHeight; m.style.letterSpacing = cs.letterSpacing; m.style.padding = cs.padding;
    m.value = t.value;
    var sh = m.scrollHeight;
    t.style.height = Math.max(44, Math.min(110, sh)) + 'px';
    w.classList.toggle('sc', sh > 111);
  }
  // Sends the form when an endpoint is configured; otherwise demo mode (calls ok() right away).
  function deliver(endpoint, form, ok, fail) {
    if (!endpoint) { ok(); return; }
    fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); ok(); })
      .catch(fail);
  }
  function submitOrder(e) {
    e.preventDefault();
    var f = e.currentTarget, el = f.elements;
    var errs = {};
    if (el.fullname.value.trim().length < 2) errs.name = 1;
    if (el.phone.value.replace(/\D/g, '').length < 10) errs.phone = 1;
    S.errs = errs; renderErrs();
    if (Object.keys(errs).length) { showToast('ferr', 6000); var first = $('[aria-invalid=true]', f); if (first) first.focus({ preventScroll: true }); return; }
    var done = function () {
      $$('input[type=text], input[type=tel], textarea', f).forEach(function (x) { x.value = ''; if (x.tagName === 'TEXTAREA') fitTa(x); });
      showToast('sent', 6000);
    };
    if (el.website.value) { done(); return; }               // honeypot filled: pretend success, send nothing
    deliver(ORDER_ENDPOINT, f, done, function () { showToast('ferr', 6000); });
  }
  function submitNews(e) {
    e.preventDefault();
    var f = e.currentTarget, inp = f.elements.email;
    var ok = /.+@.+\..+/.test(inp.value.trim());
    if (!ok) { showToast('err', 5500); return; }
    var done = function () { inp.value = ''; showToast('ok', 5500); };
    if (f.elements.website.value) { done(); return; }
    deliver(NEWSLETTER_ENDPOINT, f, done, function () { showToast('err', 5500); });
  }

  /* ---------------------------------------------------------------
     Hero parallax (glass + branch)
     --------------------------------------------------------------- */
  var hx = 0, hy = 0, cx = 0, cy = 0, hraf = 0;
  function heroLoop() {
    if (hraf) return;
    var step = function () {
      hraf = 0;
      cx += (hx - cx) * 0.07; cy += (hy - cy) * 0.07;
      var g = $('[data-glass]'), f = $('[data-fl]');
      if (g) g.style.transform = 'translate(' + (-cx * 36).toFixed(2) + 'px,' + (-cy * 28).toFixed(2) + 'px)';
      if (f) f.style.transform = 'translate(' + (cx * 26).toFixed(2) + 'px,' + (cy * 18).toFixed(2) + 'px)';
      if (Math.abs(hx - cx) > 0.0004 || Math.abs(hy - cy) > 0.0004) hraf = requestAnimationFrame(step);
    };
    hraf = requestAnimationFrame(step);
  }

  /* ---------------------------------------------------------------
     Scroll / pointer effects (buds, photo stack, header)
     --------------------------------------------------------------- */
  // pointer-driven effects (hero parallax, buds pushed by the cursor) only for a real mouse; on touch screens a tap must not move anything
  var FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var mx = -9999, my = FINE ? -9999 : 9999, raf = 0, lastY, dir = 0;
  function tick() { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; frame(); }); }
  function frame() {
    var vh = window.innerHeight;
    var hero = $('[data-hero]');
    var scrolling = vh < 1600;
    var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
    if (still()) {   // reduced motion: only keep header/back-to-top state, no movement
      var nt = hero && hero.nextElementSibling ? hero.nextElementSibling.getBoundingClientRect().top : 9999;
      setBar({ scrolled: !!(scrolling && nt < 100) });
      return;
    }
    var sy = window.scrollY || (document.scrollingElement && document.scrollingElement.scrollTop) || 0;
    if (lastY === undefined) lastY = sy;
    if (Math.abs(sy - lastY) > 6) { dir = sy > lastY ? 1 : -1; lastY = sy; }
    var pastHero = hero ? sy > hero.offsetHeight - 60 : sy > 140;
    setBar({ hideBar: pastHero && dir === 1 && (my == null || my > 70) && !S.menu });
    var set = function (el, k, v) { if (el['_' + k] !== v) { el['_' + k] = v; el.style[k] = v; } };
    var smallScreen = window.matchMedia('(max-width:760px)').matches;   // buds are hidden there: skip the work
    // --- read phase (no writes) ---
    var buds = smallScreen ? [] : $$('[data-bud]').map(function (b) { return { b: b, r: b.getBoundingClientRect(), inHero: !!b.closest('[data-hero]') }; });
    var zooms = $$('[data-zoom]').map(function (z) { return { z: z, top: z.parentElement.getBoundingClientRect().top, r: z.getBoundingClientRect() }; });
    var floats = $$('[data-float]').map(function (e) { return { e: e, top: e.getBoundingClientRect().top }; });
    var nextTop = hero && hero.nextElementSibling ? hero.nextElementSibling.getBoundingClientRect().top : 9999;
    var hh = hero ? hero.offsetHeight : 1;
    // --- write phase ---
    var moving = false;
    buds.forEach(function (o) {
      var b = o.b, r = o.r;
      var bcx = r.left + r.width / 2 - (b._x || 0), bcy = r.top + r.height / 2 - (b._y || 0);
      var dx = bcx - mx, dy = bcy - my;
      var d = Math.hypot(dx, dy) || 1, R = 220;
      var push = d < R ? Math.sin(Math.PI * Math.pow(Math.min(1, d / R), 0.6)) * 46 : 0;
      var drop = scrolling && !o.inHero ? -(1 - clamp((vh - bcy) / (vh * 0.6))) * 50 : 0;
      var tx = dx / d * push, ty = dy / d * push + drop, k = 0.12;
      b._x = (b._x || 0) + (tx - (b._x || 0)) * k;
      b._y = (b._y || 0) + (ty - (b._y || 0)) * k;
      if (Math.abs(tx - b._x) > 0.15 || Math.abs(ty - b._y) > 0.15) moving = true;
      b.style.transform = 'translate(' + b._x.toFixed(2) + 'px,' + b._y.toFixed(2) + 'px)';
    });
    if (moving) tick();
    zooms.forEach(function (o, i) {
      var z = o.z, p = scrolling ? clamp((vh - o.top) / (vh * 0.55)) : 1;
      z.style.transform = 'translate3d(0,' + ((1 - p) * 90).toFixed(2) + 'px,0) scale(' + (0.7 + 0.3 * p).toFixed(4) + ')';
      var next = zooms[i + 1], q = 0;
      if (next && scrolling) q = clamp((o.r.bottom - next.r.top) / o.r.height);
      var dk = $('.dk', z);
      if (dk) dk.style.opacity = q > 0.005 ? (q * 0.55).toFixed(3) : '0';
    });
    floats.forEach(function (o) {
      var e = o.e, top0 = o.top - (e._t || 0);
      var p = scrolling ? clamp((vh - top0) / (vh * 0.9)) : 1;
      e._t = -(1 - p) * 40;
      e.style.translate = '0 ' + e._t.toFixed(1) + 'px';
    });
    if (hero) {
      setBar({ scrolled: !!(scrolling && nextTop < 100) });
      var q2 = scrolling ? clamp(1 - nextTop / hh) : 0;
      $('[data-dim]', hero).style.opacity = (q2 * 0.6).toFixed(3);
      var blur = q2 > 0.01 ? 'blur(' + (q2 * 12).toFixed(1) + 'px)' : 'none';
      var soft = $('[data-soft]', hero);
      set(soft, 'backdropFilter', blur); set(soft, 'webkitBackdropFilter', blur);
    }
  }

  /* ---------------------------------------------------------------
     Footer word: fit "KVITY" to the content width
     --------------------------------------------------------------- */
  var cv;
  function fitKv() {
    var box = $('[data-kv]'); if (!box) return;
    var t = box.firstElementChild, cs0 = getComputedStyle(t);
    var wrap = $('footer .w'); if (!wrap) return;
    var wr = wrap.getBoundingClientRect(), wcs = getComputedStyle(wrap);
    var left = wr.left + (parseFloat(wcs.paddingLeft) || 0), right = wr.right - (parseFloat(wcs.paddingRight) || 0);
    var ctx = (cv = cv || document.createElement('canvas')).getContext('2d');
    var P = 200;
    ctx.font = cs0.fontWeight + ' ' + P + 'px ' + cs0.fontFamily;
    var m = ctx.measureText(t.textContent.trim());
    var inkL = -m.actualBoundingBoxLeft, inkR = m.actualBoundingBoxRight;
    var asc = m.actualBoundingBoxAscent, desc = m.actualBoundingBoxDescent;
    var fa = m.fontBoundingBoxAscent != null ? m.fontBoundingBoxAscent : P * 0.9;
    var fd = m.fontBoundingBoxDescent != null ? m.fontBoundingBoxDescent : P * 0.25;
    var size = (right - left) / (inkR - inkL) * P, f = size / P;
    var base = (size - (fa + fd) * f) / 2 + fa * f;
    var bx = box.getBoundingClientRect().left - (parseFloat(getComputedStyle(box).marginLeft) || 0);
    box.style.marginLeft = (left - bx - inkL * f).toFixed(2) + 'px';
    box.style.height = ((asc + desc) * f).toFixed(2) + 'px';
    t.style.fontSize = size.toFixed(2) + 'px';
    t.style.top = (-(base - asc * f)).toFixed(2) + 'px';
  }

  /* ---------------------------------------------------------------
     Smooth (inertial) mouse-wheel scrolling — fine pointers only
     --------------------------------------------------------------- */
  function initSmooth() {
    if (still() || !window.matchMedia('(any-pointer:fine)').matches) return;
    var de = document.documentElement, target = window.scrollY, cur = target, r = 0;
    var max = function () { return Math.max(0, de.scrollHeight - window.innerHeight); };
    var loop = function () {
      cur += (target - cur) * 0.075;
      if (Math.abs(target - cur) < 0.4) cur = target;
      window.scrollTo({ top: cur, behavior: 'instant' });
      r = cur === target ? 0 : requestAnimationFrame(loop);
    };
    var inner = function (el, dy) {
      for (; el && el !== document.body && el.nodeType === 1; el = el.parentElement) {
        var oy = getComputedStyle(el).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 1) {
          if (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
        }
      }
      return false;
    };
    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (S.policy || inner(e.target, e.deltaY)) return;
      e.preventDefault();
      if (!r) { cur = window.scrollY; target = cur; }
      var dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      target = Math.max(0, Math.min(max(), target + dy));
      if (!r) r = requestAnimationFrame(loop);
    }, { passive: false });
    window.addEventListener('scroll', function () { if (!r) { cur = target = window.scrollY; } }, { passive: true });
  }

  /* ---------------------------------------------------------------
     Init
     --------------------------------------------------------------- */
  function init() {
    // clicks (delegated, also works for content inserted from <template>)
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var plan = t.closest('a[data-plan]');
      if (plan) { var sel = $('#planSel'), v = plan.getAttribute('data-plan'); if (sel && v) sel.value = v; }
      // reviews on touch / narrow screens: tap the photo to open it, tap again or anywhere else to close
      if (!window.matchMedia('(hover:hover) and (min-width:761px)').matches) {
        var hit = t.closest('.rev .av, .rev .pic'), card = hit && hit.closest('.rev');
        $$('.rev.open').forEach(function (r) { if (r !== card) r.classList.remove('open'); });
        if (card) card.classList.toggle('open');
      }
      var a = t.closest('a[href="#"]');                      // placeholder links (socials) must not jump to the top
      if (a) e.preventDefault();
      var act = t.closest('[data-act]');
      if (!act) return;
      switch (act.getAttribute('data-act')) {
        case 'lang': toggleLang(act); break;
        case 'menu': setMenu(!S.menu); break;
        case 'menu-close':
          // tapping a menu link: let the press feedback show for a moment before the menu closes
          if (t.closest('.mn a')) setTimeout(function () { setMenu(false); }, 120); else setMenu(false);
          break;
        case 'policy-open': openPolicy(); break;
        case 'policy-close': closePolicy(); break;
        case 'top': window.scrollTo({ top: 0, behavior: 'smooth' }); break;
        case 'home': e.preventDefault(); setMenu(false); window.scrollTo({ top: 0, behavior: 'smooth' }); if (location.hash) history.replaceState(null, '', location.pathname + location.search); break;
      }
    });
    document.addEventListener('mousedown', function (e) {
      var t = e.target; if (!t || !t.closest) return;
      if (S.policy && !t.closest('[role=dialog]')) closePolicy();
      if (S.menu && !t.closest('.mn,.bg')) setMenu(false);
    });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closePolicy(); setMenu(false); }
      trapTab(e);
    });

    document.addEventListener('touchstart', function () {}, { passive: true });   // lets iOS Safari apply :active
    // visible press state for buttons (see .pressed in style.css): stays at least 140 ms, survives focus/keyboard changes
    document.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' || !e.target.closest) return;
      var b = e.target.closest('.btn, .soc, .bg, .mn a');
      if (b) { b.classList.add('pressed'); b._pt = Date.now(); }
    }, { passive: true });
    var unpress = function () {
      $$('.pressed').forEach(function (b) { setTimeout(function () { b.classList.remove('pressed'); }, Math.max(0, 140 - (Date.now() - (b._pt || 0)))); });
    };
    ['pointerup', 'pointercancel', 'touchend', 'touchcancel'].forEach(function (n) { document.addEventListener(n, unpress, { passive: true }); });

    var order = $('#order'), news = $('#news');
    if (order) order.addEventListener('submit', submitOrder);
    if (news) news.addEventListener('submit', submitNews);
    var ta = order && $('textarea', order);
    if (ta) ta.addEventListener('input', function () { fitTa(ta); });

    var hero = $('[data-hero]');
    if (hero && FINE) {
      hero.addEventListener('mousemove', function (e) {
        if (still()) return;
        var r = hero.getBoundingClientRect();
        hx = (e.clientX - r.left) / r.width - 0.5; hy = (e.clientY - r.top) / r.height - 0.5;
        heroLoop();
      });
      hero.addEventListener('mouseleave', function () { hx = 0; hy = 0; heroLoop(); });
    }

    initSmooth();
    fitKv();
    window.addEventListener('resize', fitKv);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitKv);
    setTimeout(fitKv, 600);

    // order form: reserve the space of error messages / growing textarea so the page below does not jump
    if (order && 'ResizeObserver' in window && ta) {
      var sync = function () {
        var ers = $$('.er', order).filter(function (x) { return x.textContent.trim(); });
        var ge = 0;
        if (ers.length) {
          var h1 = order.offsetHeight, prev = ers.map(function (x) { return x.style.display; });
          ers.forEach(function (x) { x.style.display = 'none'; });
          var h0 = order.offsetHeight;
          ers.forEach(function (x, k) { x.style.display = prev[k]; });
          ge = h1 - h0;
        }
        order.style.marginBottom = -(ge + Math.max(0, ta.offsetHeight - 44)) + 'px';
      };
      new ResizeObserver(sync).observe(order);
      sync();
    }

    window.addEventListener('scroll', tick, true);
    window.addEventListener('resize', tick);
    if (FINE) window.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; tick(); });
    // carousel dots (plans / reviews on small screens)
    window.addEventListener('scroll', function (e) {
      var pl = e.target;
      if (!pl || (pl.id !== 'planRow' && pl.id !== 'revRow')) return;
      var c = pl.scrollLeft + pl.clientWidth / 2;
      var items = Array.prototype.slice.call(pl.children).filter(function (el) { return el.classList.contains('plan') || el.classList.contains('rev'); }).sort(function (a, b) { return a.offsetLeft - b.offsetLeft; });
      var bi = 0, bd = 1e9;
      items.forEach(function (el, i) { var d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - c); if (d < bd) { bd = d; bi = i; } });
      var dots = pl.nextElementSibling;
      if (dots) Array.prototype.forEach.call(dots.children, function (sp, i) { sp.classList.toggle('on', i === bi); });
    }, true);
    setTimeout(tick, 200);

    // scroll reveal for cards
    var cards = $$('.rvl');
    var show = function (el, d) { el.style.transitionDelay = d + 'ms'; el.classList.add('on'); setTimeout(function () { el.style.transitionDelay = ''; }, d + 1400); };
    if (!('IntersectionObserver' in window) || still()) {
      cards.forEach(function (el) { el.classList.add('on'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        var k = 0;
        entries.filter(function (en) { return en.isIntersecting; })
          .sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left; })
          .forEach(function (en) { show(en.target, k++ * 140); io.unobserve(en.target); });
      }, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });
      cards.forEach(function (el) { io.observe(el); });
    }
    renderBar();
  }
  init();
})();
