/* Kıbrıs Transfer & Tur — yapılandırma ve çok dilli içerik */
const CONFIG = {
  phone: "+905391090737",
  whatsapp: "905391090737",
  email: "info@kibristransfervetur.com",
  endpoint: "https://script.google.com/macros/s/AKfycbx5--LwcfI6cFzeWbgIzORSdpzNzQ-3TGKxVGvX1oxmSOBYqUOnxyBGrXcyAsEfJZydEg/exec",
  currency: "₺"
};

const ROUTES = [
  { tr: "Ercan Havalimanı → Lefkoşa", en: "Ercan Airport → Nicosia", ru: "Аэропорт Эрджан → Никосия", price: 900, mins: 25 },
  { tr: "Ercan Havalimanı → Girne", en: "Ercan Airport → Kyrenia", ru: "Аэропорт Эрджан → Кериния", price: 1400, mins: 45 },
  { tr: "Ercan Havalimanı → Mağusa", en: "Ercan Airport → Famagusta", ru: "Аэропорт Эрджан → Фамагуста", price: 1900, mins: 60 },
  { tr: "Ercan Havalimanı → İskele / Bafra", en: "Ercan Airport → Iskele / Bafra", ru: "Аэропорт Эрджан → Искеле / Бафра", price: 2300, mins: 70 },
  { tr: "Ercan Havalimanı → Güzelyurt", en: "Ercan Airport → Morphou", ru: "Аэропорт Эрджан → Гюзельюрт", price: 1800, mins: 55 },
  { tr: "Ercan Havalimanı → Lefke", en: "Ercan Airport → Lefke", ru: "Аэропорт Эрджан → Лефке", price: 2400, mins: 80 },
  { tr: "Girne → Lefkoşa", en: "Kyrenia → Nicosia", ru: "Кериния → Никосия", price: 1100, mins: 30 },
  { tr: "Şehir içi otel / adres transferi", en: "In-city hotel / address transfer", ru: "Трансфер внутри города", price: 700, mins: 20 }
];

const I18N = {
  tr: {
    brand: "Kıbrıs Transfer & Tur",
    nav_routes: "Güzergâhlar",
    nav_how: "Nasıl çalışır",
    nav_book: "Rezervasyon",
    nav_contact: "İletişim",
    hero_title: "Kıbrıs'ta kapıdan kapıya transfer",
    hero_sub: "Ercan Havalimanı, Girne, Lefkoşa ve Mağusa arasında sabit fiyatlı, konforlu ulaşım. Uçuşunuzu takip ederiz, beklemek yok.",
    hero_cta: "Hemen rezervasyon yap",
    hero_wa: "WhatsApp'tan yaz",
    trust_1: "7/24 hizmet",
    trust_2: "Sabit fiyat",
    trust_3: "Uçuş takibi",
    trust_4: "Konforlu araçlar",
    routes_title: "Güzergâhlar ve fiyatlar",
    routes_note: "Fiyatlar 1–4 kişi için tek yön ve bagaj dahildir. 4 kişiden kalabalık gruplar için teklif alın.",
    col_route: "Güzergâh",
    col_time: "Süre",
    col_price: "Fiyat",
    book_now: "Rezervasyon",
    how_title: "Nasıl çalışır",
    how_1_t: "Talebinizi bırakın",
    how_1_d: "Tarih, saat ve güzergâhı yazın. 10 dakika içinde dönüş yaparız.",
    how_2_t: "Fiyatı onaylayın",
    how_2_d: "Sabit fiyatı ve aracı yazılı olarak teyit ederiz, sürpriz yok.",
    how_3_t: "Karşılamaya hazır olun",
    how_3_d: "Uçuşunuzu takip ederiz; rötar olsa da şoförünüz sizi bekler.",
    form_title: "Rezervasyon talebi",
    form_sub: "Formu doldurun, en kısa sürede arayıp teyit edelim.",
    f_name: "Ad Soyad",
    f_phone: "Telefon / WhatsApp",
    f_email: "E-posta",
    f_date: "Tarih",
    f_time: "Saat",
    f_from: "Nereden",
    f_to: "Nereye",
    f_pax: "Kişi sayısı",
    f_flight: "Uçuş numarası",
    f_note: "Notunuz",
    f_send: "Talebi gönder",
    f_privacy: "Bilgileriniz yalnızca rezervasyon için kullanılır, üçüncü taraflarla paylaşılmaz.",
    f_required: "Yıldızlı alanlar zorunludur.",
    thanks_title: "Talebiniz alındı",
    thanks_sub: "En kısa sürede sizi arayacağız. Acil durumlar için WhatsApp'tan yazabilirsiniz.",
    back: "Ana sayfaya dön",
    faq_title: "Sık sorulan sorular",
    q1: "Uçuşum rötar yaparsa ne olur?",
    a1: "Uçuş numaranızı paylaşırsanız uçuşunuzu takip ederiz. Rötarda şoförünüz sizi bekler, ek ücret alınmaz.",
    q2: "Ödeme nasıl yapılıyor?",
    a2: "Nakit, kredi kartı veya havale ile ödeyebilirsiniz. Yolculuk öncesi ön ödeme talep etmiyoruz.",
    q3: "Bebek koltuğu var mı?",
    a3: "Bebek ve çocuk koltuğu talebinizi formda not alanına yazın, ücretsiz hazırlarız.",
    q4: "Yolcularım 4'ten fazla olabilir mi?",
    a4: "Evet. Minibüs ve grup aracı için teklif veriyoruz; kişi sayısını yazmanız yeterli.",
    contact_title: "İletişim",
    call_now: "Hemen ara",
    wa_now: "WhatsApp",
    footer_note: "Kıbrıs Transfer & Tur · Ercan Havalimanı ve şehirler arası transfer hizmeti",
    invalid_phone: "Lütfen geçerli bir telefon numarası yazın.",
    invalid_date: "Lütfen bir tarih seçin.",
    sending: "Gönderiliyor…"
  },
  en: {
    brand: "Cyprus Transfer & Tours",
    nav_routes: "Routes",
    nav_how: "How it works",
    nav_book: "Book",
    nav_contact: "Contact",
    hero_title: "Door-to-door transfers in Cyprus",
    hero_sub: "Fixed-price, comfortable rides between Ercan Airport, Kyrenia, Nicosia and Famagusta. We track your flight, so you never wait.",
    hero_cta: "Book your transfer",
    hero_wa: "Message on WhatsApp",
    trust_1: "24/7 service",
    trust_2: "Fixed prices",
    trust_3: "Flight tracking",
    trust_4: "Comfortable cars",
    routes_title: "Routes and prices",
    routes_note: "Prices are one way for 1–4 passengers, luggage included. Contact us for larger groups.",
    col_route: "Route",
    col_time: "Duration",
    col_price: "Price",
    book_now: "Book",
    how_title: "How it works",
    how_1_t: "Send your request",
    how_1_d: "Tell us your date, time and route. We reply within 10 minutes.",
    how_2_t: "Confirm the price",
    how_2_d: "We confirm the fixed price and your car in writing. No surprises.",
    how_3_t: "Meet your driver",
    how_3_d: "We track your flight, so your driver is there even if you are delayed.",
    form_title: "Booking request",
    form_sub: "Fill in the form and we will call you back to confirm.",
    f_name: "Full name",
    f_phone: "Phone / WhatsApp",
    f_email: "Email",
    f_date: "Date",
    f_time: "Time",
    f_from: "Pick-up",
    f_to: "Drop-off",
    f_pax: "Passengers",
    f_flight: "Flight number",
    f_note: "Notes",
    f_send: "Send request",
    f_privacy: "Your details are used only for your booking and never shared with third parties.",
    f_required: "Fields marked with * are required.",
    thanks_title: "Request received",
    thanks_sub: "We will call you shortly. For anything urgent, message us on WhatsApp.",
    back: "Back to home",
    faq_title: "Frequently asked questions",
    q1: "What if my flight is delayed?",
    a1: "Share your flight number and we will track it. Your driver waits at no extra cost.",
    q2: "How can I pay?",
    a2: "Cash, credit card or bank transfer. We do not ask for deposits before the ride.",
    q3: "Do you provide child seats?",
    a3: "Yes — mention it in the notes and we will fit a child or baby seat free of charge.",
    q4: "Can we book for more than 4 passengers?",
    a4: "Yes. We arrange minibuses for groups; just tell us the number of passengers.",
    contact_title: "Contact",
    call_now: "Call now",
    wa_now: "WhatsApp",
    footer_note: "Cyprus Transfer & Tours · Ercan Airport and intercity transfers",
    invalid_phone: "Please enter a valid phone number.",
    invalid_date: "Please choose a date.",
    sending: "Sending…"
  },
  ru: {
    brand: "Трансфер и Туры Кипр",
    nav_routes: "Маршруты",
    nav_how: "Как это работает",
    nav_book: "Бронирование",
    nav_contact: "Контакты",
    hero_title: "Трансфер от двери до двери на Кипре",
    hero_sub: "Фиксированные цены и комфортные автомобили между аэропортом Эрджан, Керинией, Никосией и Фамагустой. Мы отслеживаем ваш рейс.",
    hero_cta: "Забронировать трансфер",
    hero_wa: "Написать в WhatsApp",
    trust_1: "Круглосуточно",
    trust_2: "Фиксированная цена",
    trust_3: "Отслеживание рейса",
    trust_4: "Комфортные авто",
    routes_title: "Маршруты и цены",
    routes_note: "Цены в одну сторону для 1–4 пассажиров, багаж включён. Для больших групп запросите предложение.",
    col_route: "Маршрут",
    col_time: "Время",
    col_price: "Цена",
    book_now: "Забронировать",
    how_title: "Как это работает",
    how_1_t: "Оставьте заявку",
    how_1_d: "Укажите дату, время и маршрут. Ответим в течение 10 минут.",
    how_2_t: "Подтвердите цену",
    how_2_d: "Мы письменно подтверждаем фиксированную цену и автомобиль.",
    how_3_t: "Встречайте водителя",
    how_3_d: "Мы следим за рейсом, водитель будет ждать даже при задержке.",
    form_title: "Заявка на трансфер",
    form_sub: "Заполните форму, и мы перезвоним для подтверждения.",
    f_name: "Имя и фамилия",
    f_phone: "Телефон / WhatsApp",
    f_email: "Эл. почта",
    f_date: "Дата",
    f_time: "Время",
    f_from: "Откуда",
    f_to: "Куда",
    f_pax: "Пассажиры",
    f_flight: "Номер рейса",
    f_note: "Примечание",
    f_send: "Отправить заявку",
    f_privacy: "Ваши данные используются только для бронирования и не передаются третьим лицам.",
    f_required: "Поля со звёздочкой обязательны.",
    thanks_title: "Заявка получена",
    thanks_sub: "Мы скоро свяжемся с вами. Срочные вопросы — в WhatsApp.",
    back: "На главную",
    faq_title: "Частые вопросы",
    q1: "Что если рейс задержат?",
    a1: "Сообщите номер рейса — мы его отследим. Водитель подождёт без доплаты.",
    q2: "Как можно оплатить?",
    a2: "Наличными, картой или переводом. Предоплату не требуем.",
    q3: "Есть детское кресло?",
    a3: "Да, укажите в примечании — подготовим бесплатно.",
    q4: "Можно заказать на 5 и более человек?",
    a4: "Да, организуем минивэн. Просто укажите число пассажиров.",
    contact_title: "Контакты",
    call_now: "Позвонить",
    wa_now: "WhatsApp",
    footer_note: "Трансфер и Туры Кипр · Аэропорт Эрджан и межгородские поездки",
    invalid_phone: "Пожалуйста, введите корректный номер телефона.",
    invalid_date: "Пожалуйста, выберите дату.",
    sending: "Отправка…"
  }
};

let LANG = "tr";

function t(key) { return (I18N[LANG] && I18N[LANG][key]) || I18N.tr[key] || key; }

function applyLang(lang) {
  LANG = I18N[lang] ? lang : "tr";
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (val) el.textContent = val;
  });
  document.querySelectorAll("[data-lang]").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-lang") === LANG);
    b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === LANG));
  });
  renderRoutes();
  const wa = document.querySelectorAll("[data-wa]");
  const msg = encodeURIComponent(LANG === "tr" ? "Merhaba, transfer hakkında bilgi almak istiyorum." :
    LANG === "en" ? "Hello, I would like to ask about a transfer." : "Здравствуйте, хочу узнать о трансфере.");
  wa.forEach(a => a.href = `https://wa.me/${CONFIG.whatsapp}?text=${msg}`);
  document.querySelectorAll("[data-call]").forEach(a => a.href = `tel:${CONFIG.phone}`);
  try { localStorage.setItem("kt_lang", LANG); } catch (e) {}
  const params = new URLSearchParams(location.search);
  if (params.get("lang") !== LANG) {
    params.set("lang", LANG);
    history.replaceState(null, "", location.pathname + "?" + params.toString());
  }
}

function money(n) { return n.toLocaleString("tr-TR") + " " + CONFIG.currency; }

function renderRoutes() {
  const body = document.getElementById("routes-body");
  const from = document.getElementById("f_from");
  const to = document.getElementById("f_to");
  if (!body || !from || !to) return;
  body.innerHTML = "";
  const fromOpts = new Set([""]);
  ROUTES.forEach(r => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${r[LANG]}</td><td>${r.mins} dk</td><td class="price">${money(r.price)}</td>
      <td><button class="link-btn" type="button" data-pick="${r.tr}">${t("book_now")}</button></td>`;
    body.appendChild(tr);
    fromOpts.add(r[LANG]);
  });
  const selFrom = from.value, selTo = to.value;
  from.innerHTML = `<option value="">—</option>` + Array.from(fromOpts).filter(Boolean).map(o => `<option>${o}</option>`).join("");
  to.innerHTML = `<option value="">—</option>` + Array.from(fromOpts).filter(Boolean).map(o => `<option>${o}</option>`).join("");
  from.value = selFrom; to.value = selTo;
  body.querySelectorAll("[data-pick]").forEach(btn => {
    btn.addEventListener("click", () => {
      const route = ROUTES.find(r => r.tr === btn.getAttribute("data-pick"));
      const parts = route[LANG].split("→");
      if (parts.length === 2) { from.value = parts[0].trim(); to.value = parts[1].trim(); }
      document.getElementById("rezervasyon").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function buildMessage(d) {
  return [
    "YENİ REZERVASYON TALEBİ",
    "Ad Soyad: " + d.name,
    "Telefon: " + d.phone,
    "E-posta: " + (d.email || "-"),
    "Tarih: " + d.date + " " + (d.time || ""),
    "Nereden: " + d.from,
    "Nereye: " + d.to,
    "Kişi: " + d.pax,
    "Uçuş No: " + (d.flight || "-"),
    "Not: " + (d.note || "-"),
    "Dil: " + LANG.toUpperCase(),
    "Sayfa: " + location.href
  ].join("\n");
}

function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const err = document.getElementById("form-error");
  const btn = form.querySelector("button[type=submit]");
  const el = form.elements;
  const data = {
    name: el.name.value.trim(),
    phone: el.phone.value.trim(),
    email: el.email.value.trim(),
    date: el.date.value,
    time: el.time.value,
    from: el["from"].value,
    to: el["to"].value,
    pax: el.pax.value,
    flight: el.flight.value.trim(),
    note: el.note.value.trim(),
    lang: LANG
  };
  err.textContent = "";
  if (data.phone.replace(/\D/g, "").length < 10) { err.textContent = t("invalid_phone"); return; }
  if (!data.date) { err.textContent = t("invalid_date"); return; }
  btn.disabled = true;
  const original = btn.textContent;
  btn.textContent = t("sending");

  const done = () => { window.location.href = "tesekkur.html?lang=" + LANG; };
  const fallback = () => {
    const msg = encodeURIComponent(buildMessage(data));
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${msg}`, "_blank");
    btn.disabled = false; btn.textContent = original;
  };

  if (!CONFIG.endpoint) { fallback(); return; }

  fetch(CONFIG.endpoint, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(data)
  }).then(r => r.json()).then(res => {
    if (res && res.ok) done(); else fallback();
  }).catch(fallback);
}

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(location.search);
  let saved = params.get("lang");
  if (!saved) { try { saved = localStorage.getItem("kt_lang"); } catch (e) {} }
  applyLang(saved || (navigator.language || "tr").slice(0, 2));
  document.querySelectorAll("[data-lang]").forEach(b => {
    b.addEventListener("click", () => applyLang(b.getAttribute("data-lang")));
  });
  const form = document.getElementById("book-form");
  if (form) {
    form.addEventListener("submit", handleSubmit);
    const dateEl = form.querySelector("input[type=date]");
    if (dateEl) dateEl.min = new Date().toISOString().slice(0, 10);
  }
  const yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", ev => {
      const el = document.querySelector(a.getAttribute("href"));
      if (el) { ev.preventDefault(); el.scrollIntoView({ behavior: "smooth" }); }
    });
  });
});
