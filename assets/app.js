(function(){
  "use strict";

  var DEMO = {lat:55.7558, lon:37.6173};

  var CATS = {
    all:      {label:"Все места",       color:"#1F4BDB"},
    cafe:     {label:"Кафе",            color:"#B7791F"},
    pharmacy: {label:"Аптеки",          color:"#0E7C5A"},
    fuel:     {label:"АЗС",             color:"#8A5A00"},
    parking:  {label:"Парковки",        color:"#2A6FDB"},
    shop:     {label:"Магазины",        color:"#7A3FB5"},
    bank:     {label:"Банкоматы",       color:"#0F7A5A"},
    beauty:   {label:"Красота",         color:"#C0397A"},
    clinic:   {label:"Медицина",        color:"#C0272D"},
    rest:     {label:"Места отдыха",    color:"#1B8A5A"},
    park:     {label:"Парки",           color:"#2E7D32"},
    stop:     {label:"Остановки",       color:"#4A5568"},
    camera:   {label:"Камеры",          color:"#C0272D"},
    light:    {label:"Светофоры",       color:"#B7791F"},
    other:    {label:"Другое",          color:"#6B7280"}
  };

  var POIS = [
    {id:"c1", name:"Кофейня на Тверской", cat:"cafe", lat:55.7630, lon:37.6060, price:420, priceNote:"чек ≈ 420 ₽", rating:4.8, reviews:512, addr:"ул. Тверская, 12", note:"работает до 23:00"},
    {id:"c2", name:"Булочная №1", cat:"cafe", lat:55.7560, lon:37.6060, price:350, priceNote:"чек ≈ 350 ₽", rating:4.7, reviews:388, addr:"Никитский бул., 7", note:"работает до 22:00"},
    {id:"c3", name:"Тёплый хлеб", cat:"cafe", lat:55.7590, lon:37.6430, price:300, priceNote:"чек ≈ 300 ₽", rating:4.9, reviews:640, addr:"ул. Покровка, 12", note:"работает до 21:00"},
    {id:"c4", name:"Прайм стейк-хаус", cat:"cafe", lat:55.7440, lon:37.5660, price:1900, priceNote:"чек ≈ 1 900 ₽", rating:4.6, reviews:220, addr:"Кутузовский пр-т, 12", note:"работает до 00:00"},
    {id:"c5", name:"Обед у дома", cat:"cafe", lat:55.7550, lon:37.6560, price:450, priceNote:"чек ≈ 450 ₽", rating:4.4, reviews:158, addr:"ул. Земляной Вал, 27", note:"работает до 20:00"},
    {id:"c6", name:"Bakery Lab", cat:"cafe", lat:55.7470, lon:37.6120, price:520, priceNote:"чек ≈ 520 ₽", rating:4.8, reviews:301, addr:"Берсеневская наб., 6", note:"работает до 22:00"},
    {id:"c7", name:"Кофе с собой", cat:"cafe", lat:55.7520, lon:37.5900, price:220, priceNote:"чек ≈ 220 ₽", rating:4.5, reviews:97, addr:"ул. Новый Арбат, 15", note:"работает до 21:00"},

    {id:"p1", name:"Аптека 36,6", cat:"pharmacy", lat:55.7646, lon:37.6055, price:350, priceNote:"средний чек 350 ₽", rating:4.5, reviews:210, addr:"ул. Тверская, 18", note:"круглосуточно"},
    {id:"p2", name:"Горздрав", cat:"pharmacy", lat:55.7595, lon:37.6450, price:400, priceNote:"средний чек 400 ₽", rating:4.3, reviews:144, addr:"ул. Покровка, 17", note:"до 22:00"},
    {id:"p3", name:"Аптека у метро", cat:"pharmacy", lat:55.7770, lon:37.6330, price:280, priceNote:"средний чек 280 ₽", rating:4.6, reviews:88, addr:"Проспект Мира, 42", note:"до 23:00"},
    {id:"p4", name:"Ригла", cat:"pharmacy", lat:55.7100, lon:37.5900, price:420, priceNote:"средний чек 420 ₽", rating:4.2, reviews:176, addr:"Ленинский пр-т, 30", note:"до 22:00"},
    {id:"p5", name:"Планета Здоровья", cat:"pharmacy", lat:55.7440, lon:37.5660, price:390, priceNote:"средний чек 390 ₽", rating:4.4, reviews:132, addr:"Кутузовский пр-т, 12", note:"до 21:00"},

    {id:"f1", name:"АЗС Лукойл", cat:"fuel", lat:55.7440, lon:37.5660, price:58.9, priceNote:"АИ-95 · 58,90 ₽/л", rating:4.4, reviews:412, addr:"Кутузовский пр-т, 12", note:"круглосуточно"},
    {id:"f2", name:"Газпромнефть", cat:"fuel", lat:55.7890, lon:37.5560, price:59.3, priceNote:"АИ-95 · 59,30 ₽/л", rating:4.5, reviews:298, addr:"Ленинградский пр-т, 36", note:"круглосуточно"},
    {id:"f3", name:"Роснефть", cat:"fuel", lat:55.7770, lon:37.6330, price:58.4, priceNote:"АИ-95 · 58,40 ₽/л", rating:4.2, reviews:187, addr:"Проспект Мира, 42", note:"до 23:00"},
    {id:"f4", name:"АЗС на Ленинском", cat:"fuel", lat:55.7100, lon:37.5900, price:61.2, priceNote:"АИ-95 · 61,20 ₽/л", rating:4.6, reviews:96, addr:"Ленинский пр-т, 30", note:"круглосуточно"},

    {id:"k1", name:"Парковка «Арбат»", cat:"parking", lat:55.7520, lon:37.5900, price:100, priceNote:"100 ₽/час", rating:4.0, reviews:64, addr:"ул. Новый Арбат, 15", note:"120 мест"},
    {id:"k2", name:"Паркинг «Атриум»", cat:"parking", lat:55.7545, lon:37.6570, price:200, priceNote:"200 ₽/час", rating:4.4, reviews:231, addr:"ул. Земляной Вал, 33", note:"400 мест"},
    {id:"k3", name:"Парковка на Патриарших", cat:"parking", lat:55.7622, lon:37.5930, price:150, priceNote:"150 ₽/час", rating:3.9, reviews:88, addr:"Малая Бронная, 4", note:"40 мест"},
    {id:"k4", name:"Перехватывающая у Динамо", cat:"parking", lat:55.7890, lon:37.5560, price:50, priceNote:"50 ₽/час", rating:4.7, reviews:301, addr:"Ленинградский пр-т, 36", note:"800 мест"},

    {id:"s1", name:"Пятёрочка", cat:"shop", lat:55.7646, lon:37.6055, price:600, priceNote:"чек ≈ 600 ₽", rating:4.1, reviews:520, addr:"ул. Тверская, 18", note:"до 23:00"},
    {id:"s2", name:"Азбука Вкуса", cat:"shop", lat:55.7440, lon:37.5660, price:1800, priceNote:"чек ≈ 1 800 ₽", rating:4.7, reviews:340, addr:"Кутузовский пр-т, 12", note:"до 23:00"},
    {id:"s3", name:"Магнит", cat:"shop", lat:55.7550, lon:37.6560, price:550, priceNote:"чек ≈ 550 ₽", rating:4.0, reviews:412, addr:"ул. Земляной Вал, 27", note:"до 22:00"},
    {id:"s4", name:"Перекрёсток", cat:"shop", lat:55.7100, lon:37.5900, price:900, priceNote:"чек ≈ 900 ₽", rating:4.3, reviews:266, addr:"Ленинский пр-т, 30", note:"до 23:00"},

    {id:"b1", name:"Банкомат Сбер", cat:"bank", lat:55.7646, lon:37.6055, price:0, priceNote:"без комиссии", rating:4.2, reviews:58, addr:"ул. Тверская, 18", note:"вход со двора"},
    {id:"b2", name:"Банкомат Т-Банк", cat:"bank", lat:55.7520, lon:37.5900, price:0, priceNote:"без комиссии", rating:4.6, reviews:74, addr:"ул. Новый Арбат, 15", note:"круглосуточно"},
    {id:"b3", name:"Банкомат ВТБ", cat:"bank", lat:55.7570, lon:37.6280, price:0, priceNote:"без комиссии", rating:4.0, reviews:41, addr:"ул. Никольская, 10", note:"до 21:00"},

    {id:"m1", name:"Салон «Глянец»", cat:"beauty", lat:55.7646, lon:37.6055, price:2100, priceNote:"маникюр от 2 100 ₽", rating:4.7, reviews:264, addr:"ул. Тверская, 18", note:"до 22:00"},
    {id:"m2", name:"Nail Room Арбат", cat:"beauty", lat:55.7520, lon:37.5900, price:2400, priceNote:"маникюр от 2 400 ₽", rating:4.9, reviews:412, addr:"ул. Новый Арбат, 15", note:"до 21:00"},
    {id:"m3", name:"Пудра", cat:"beauty", lat:55.7622, lon:37.5930, price:2600, priceNote:"маникюр от 2 600 ₽", rating:4.9, reviews:507, addr:"Малая Бронная, 4", note:"до 21:00"},

    {id:"h1", name:"Медси", cat:"clinic", lat:55.7770, lon:37.6330, price:2500, priceNote:"приём от 2 500 ₽", rating:4.7, reviews:318, addr:"Проспект Мира, 42", note:"до 21:00"},
    {id:"h2", name:"Инвитро", cat:"clinic", lat:55.7595, lon:37.6450, price:1200, priceNote:"анализ от 1 200 ₽", rating:4.5, reviews:204, addr:"ул. Покровка, 17", note:"до 20:00"},
    {id:"h3", name:"СМ-Клиника", cat:"clinic", lat:55.7890, lon:37.5560, price:1900, priceNote:"приём от 1 900 ₽", rating:4.4, reviews:176, addr:"Ленинградский пр-т, 36", note:"до 22:00"},

    {id:"r1", name:"Сквер на Никитском", cat:"rest", lat:55.7570, lon:37.6010, price:0, priceNote:"бесплатно", rating:4.8, reviews:190, addr:"Никитский бул., 7", note:"скамейки, фонтан"},
    {id:"r2", name:"Патриаршие пруды", cat:"rest", lat:55.7635, lon:37.5920, price:0, priceNote:"бесплатно", rating:4.9, reviews:640, addr:"Б. Патриарший пер.", note:"прогулки у воды"},
    {id:"r3", name:"Парк Горького", cat:"park", lat:55.7290, lon:37.6010, price:0, priceNote:"вход бесплатный", rating:4.9, reviews:1240, addr:"Крымский Вал, 9", note:"до 23:00"},
    {id:"r4", name:"Смотровая на Воробьёвых", cat:"rest", lat:55.7100, lon:37.5600, price:0, priceNote:"бесплатно", rating:4.8, reviews:512, addr:"Воробьёвы горы", note:"вид на город"},
    {id:"r5", name:"Александровский сад", cat:"park", lat:55.7555, lon:37.6110, price:0, priceNote:"вход бесплатный", rating:4.8, reviews:880, addr:"у Кремлёвской стены", note:"до 22:00"},

    {id:"t1", name:"Остановка «Тверская, 12»", cat:"stop", lat:55.7620, lon:37.6060, price:null, priceNote:"автобусы М1, 12", rating:null, reviews:0, addr:"ул. Тверская, 12", note:"рядом метро"},
    {id:"t2", name:"Остановка «Пушкинская»", cat:"stop", lat:55.7645, lon:37.6060, price:null, priceNote:"автобусы М2, Т25", rating:null, reviews:0, addr:"Пушкинская пл.", note:"пересадка"},
    {id:"t3", name:"Остановка «Китай-город»", cat:"stop", lat:55.7550, lon:37.6330, price:null, priceNote:"автобусы 144с, 903", rating:null, reviews:0, addr:"ул. Солянка", note:"пересадка"},
    {id:"t4", name:"Остановка «Библиотека»", cat:"stop", lat:55.7520, lon:37.6100, price:null, priceNote:"автобусы 15, 144с", rating:null, reviews:0, addr:"ул. Моховая", note:"у метро"},
    {id:"t5", name:"Остановка «Арбатская»", cat:"stop", lat:55.7520, lon:37.5930, price:null, priceNote:"автобусы М1, 15", rating:null, reviews:0, addr:"ул. Воздвиженка", note:"у метро"},

    {id:"g1", name:"Камера, Тверская", cat:"camera", lat:55.7590, lon:37.6200, price:null, priceNote:"лимит 60 км/ч", rating:null, reviews:0, addr:"ул. Тверская", note:"направление в центр"},
    {id:"g2", name:"Стрелка, Садовое", cat:"camera", lat:55.7480, lon:37.6150, price:null, priceNote:"лимит 80 км/ч", rating:null, reviews:0, addr:"Садовое кольцо", note:"контроль полосы"},
    {id:"g3", name:"Камера, Никитский", cat:"camera", lat:55.7660, lon:37.6000, price:null, priceNote:"лимит 60 км/ч", rating:null, reviews:0, addr:"Никитский бул.", note:"пешеходный переход"},
    {id:"g4", name:"Камера, Покровка", cat:"camera", lat:55.7530, lon:37.6500, price:null, priceNote:"лимит 60 км/ч", rating:null, reviews:0, addr:"ул. Покровка", note:"контроль светофора"},
    {id:"g5", name:"Камера, Якиманка", cat:"camera", lat:55.7350, lon:37.5900, price:null, priceNote:"лимит 80 км/ч", rating:null, reviews:0, addr:"ул. Б. Якиманка", note:"в центр"},
    {id:"g6", name:"Камера, Проспект Мира", cat:"camera", lat:55.7720, lon:37.6300, price:null, priceNote:"лимит 60 км/ч", rating:null, reviews:0, addr:"Проспект Мира", note:"из центра"},
    {id:"g7", name:"Стрелка, Ленинградский", cat:"camera", lat:55.7820, lon:37.5700, price:null, priceNote:"лимит 90 км/ч", rating:null, reviews:0, addr:"Ленинградский пр-т", note:"скоростной участок"},
    {id:"g8", name:"Камера, Кутузовский", cat:"camera", lat:55.7450, lon:37.5650, price:null, priceNote:"лимит 60 км/ч", rating:null, reviews:0, addr:"Кутузовский пр-т", note:"в центр"},

    {id:"l1", name:"Светофор, Тверская 18", cat:"light", lat:55.7640, lon:37.6060, price:null, priceNote:"пешеходный", rating:null, reviews:0, addr:"ул. Тверская, 18", note:"с кнопкой"},
    {id:"l2", name:"Светофор, Пушкинская", cat:"light", lat:55.7650, lon:37.6010, price:null, priceNote:"регулируемый", rating:null, reviews:0, addr:"Пушкинская пл.", note:"перекрёсток"},
    {id:"l3", name:"Светофор, Никольская", cat:"light", lat:55.7560, lon:37.6280, price:null, priceNote:"пешеходный", rating:null, reviews:0, addr:"ул. Никольская", note:"пешеходная зона"},
    {id:"l4", name:"Светофор, Земляной Вал", cat:"light", lat:55.7540, lon:37.6450, price:null, priceNote:"регулируемый", rating:null, reviews:0, addr:"ул. Земляной Вал", note:"с камерой"},
    {id:"l5", name:"Светофор, Кутузовский", cat:"light", lat:55.7430, lon:37.5700, price:null, priceNote:"регулируемый", rating:null, reviews:0, addr:"Кутузовский пр-т", note:"у моста"},
    {id:"l6", name:"Светофор, Ленинский", cat:"light", lat:55.7150, lon:37.5900, price:null, priceNote:"пешеходный", rating:null, reviews:0, addr:"Ленинский пр-т", note:"у метро"}
  ];

  var TRANSPORT = {
    bus: [
      {id:"М1", num:"М1", name:"Арбат → Покровка", price:65, duration:35, interval:8, stops:12, stop:{name:"Тверская, 12", lat:55.7620, lon:37.6060}, intervalNote:"каждые 8 мин"},
      {id:"М2", num:"М2", name:"Тверская → Земляной Вал", price:65, duration:28, interval:10, stops:9, stop:{name:"Пушкинская", lat:55.7645, lon:37.6060}, intervalNote:"каждые 10 мин"},
      {id:"Т25", num:"Т25", name:"Кутузовский → Китай-город", price:65, duration:42, interval:12, stops:15, stop:{name:"Кутузовский, 12", lat:55.7440, lon:37.5660}, intervalNote:"каждые 12 мин"},
      {id:"144с", num:"144с", name:"Ленинский → Лубянка", price:65, duration:30, interval:9, stops:11, stop:{name:"Ленинский, 30", lat:55.7100, lon:37.5900}, intervalNote:"каждые 9 мин"},
      {id:"903", num:"903", name:"Проспект Мира → Китай-город", price:65, duration:38, interval:7, stops:14, stop:{name:"Проспект Мира, 42", lat:55.7770, lon:37.6330}, intervalNote:"каждые 7 мин"},
      {id:"15", num:"15", name:"Воробьёвы горы → Кропоткинская", price:65, duration:33, interval:11, stops:10, stop:{name:"Библиотека им. Ленина", lat:55.7520, lon:37.6100}, intervalNote:"каждые 11 мин"}
    ],
    train: [
      {id:"Химки", num:"D2", name:"Москва → Химки", price:60, duration:25, interval:15, stops:6, stop:{name:"Белорусский вокзал", lat:55.7760, lon:37.5800}, intervalNote:"каждые 15 мин"},
      {id:"Одинцово", num:"D1", name:"Москва → Одинцово", price:90, duration:32, interval:12, stops:8, stop:{name:"Белорусский вокзал", lat:55.7760, lon:37.5800}, intervalNote:"каждые 12 мин"},
      {id:"Люберцы", num:"D3", name:"Москва → Люберцы", price:75, duration:28, interval:10, stops:7, stop:{name:"Казанский вокзал", lat:55.7740, lon:37.6560}, intervalNote:"каждые 10 мин"},
      {id:"Подольск", num:"D2", name:"Москва → Подольск", price:95, duration:55, interval:14, stops:11, stop:{name:"Курский вокзал", lat:55.7580, lon:37.6600}, intervalNote:"каждые 14 мин"},
      {id:"Шереметьево", num:"АЭ", name:"Белорусский → Шереметьево", price:550, duration:35, interval:30, stops:2, stop:{name:"Белорусский вокзал", lat:55.7760, lon:37.5800}, intervalNote:"каждые 30 мин"},
      {id:"Лобня", num:"D1", name:"Москва → Лобня", price:85, duration:45, interval:16, stops:9, stop:{name:"Савеловский вокзал", lat:55.7930, lon:37.5880}, intervalNote:"каждые 16 мин"}
    ]
  };

  var SUGGESTIONS = ["кафе рядом", "аптека", "АЗС", "парковка", "камера", "светофор", "остановка", "где дешевле", "лучшие отзывы", "места отдыха"];

  var state = {
    pos:{lat:DEMO.lat, lon:DEMO.lon, speed:null, heading:null, live:false, ts:0},
    cat:"all", q:"", sort:"near", radius:6000, selected:null,
    nav:{active:false, target:null, voice:true, voiceURI:null, pitch:1.35, rate:1.08, lastBearing:null, spoken:{}, timer:null, demo:null},
    tab:"yandex", trTab:"bus", trSort:"stop", trQ:"",
    view:{lat:DEMO.lat, lon:DEMO.lon, zoom:15, auto:true},
    source:"demo",
    live:{status:"idle", items:[], at:0, key:""},
    route:null,
    _map:null, _tileKey:null, limit: window.innerWidth < 760 ? 10 : 60
  };

  var $ = function(s, r){ return (r || document).querySelector(s); };
  function on(sel, ev, fn, opts){ var el = $(sel); if (el) el.addEventListener(ev, fn, opts); return el; }
  var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(v){
    return String(v == null ? "" : v).replace(/[&<>"']/g, function(c){
      return ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c];
    });
  }
  function pad(n){ return n < 10 ? "0" + n : "" + n; }
  function plural(n, f){
    var a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return f[0];
    if (a >= 2 && a <= 4 && (b < 10 || b >= 20)) return f[1];
    return f[2];
  }
  function haversine(a, b){
    var R = 6371000, rad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
    var la1 = a.lat * rad, la2 = b.lat * rad;
    var h = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(la1) * Math.cos(la2) * Math.sin(dLon/2) * Math.sin(dLon/2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function bearing(a, b){
    var rad = Math.PI / 180;
    var y = Math.sin((b.lon - a.lon) * rad) * Math.cos(b.lat * rad);
    var x = Math.cos(a.lat * rad) * Math.sin(b.lat * rad) - Math.sin(a.lat * rad) * Math.cos(b.lat * rad) * Math.cos((b.lon - a.lon) * rad);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  }
  function compass(deg){
    if (deg == null) return "";
    var names = ["север", "северо-восток", "восток", "юго-восток", "юг", "юго-запад", "запад", "северо-запад"];
    return names[Math.round(deg / 45) % 8];
  }
  function fmtDist(m){
    if (m < 950) return Math.max(10, Math.round(m / 10) * 10) + " м";
    return (m / 1000).toFixed(1).replace(".", ",") + " км";
  }
  function walkMin(m){ return Math.max(1, Math.round(m / 1000 / 4.6 * 60)); }
  function norm(s){
    return String(s || "").toLowerCase().replace(/ё/g, "е").replace(/[^0-9a-zа-я\s-]/g, " ").replace(/\s+/g, " ").trim();
  }
  function withDist(list){
    return list.map(function(p){
      var c = Object.assign({}, p);
      c.dist = haversine(state.pos, p);
      return c;
    });
  }

  function allPois(){
    return state.source === "live" && state.live.items.length ? state.live.items : POIS;
  }

  var toastTimer;
  function toast(text, ms){
    var t = $("#toast");
    if (!t) return;
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ t.classList.remove("show"); }, ms || 3400);
  }

  /* ---------- выборка и сортировка ---------- */
  var GENERIC = ["рядом","близко","ближайшие","ближайший","места","место","где","и","в","на","с","м","метро","москва","москве"];

  function findPoi(id){
    var arr = allPois();
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
  }

  function filteredPois(){
    var q = norm(state.q).split(" ").filter(function(t){ return t && GENERIC.indexOf(t) === -1; });
    return withDist(allPois()).filter(function(p){
      if (state.cat !== "all" && p.cat !== state.cat) return false;
      if (state.radius && p.dist > state.radius) return false;
      if (!q.length) return true;
      var hay = norm([p.name, p.addr, p.note, (CATS[p.cat] || CATS.other).label].join(" "));
      return q.every(function(t){ return hay.indexOf(t) !== -1; });
    });
  }

  function sortPois(list){
    return list.sort(function(a, b){
      if (state.sort === "price"){
        var pa = a.price == null ? Infinity : a.price;
        var pb = b.price == null ? Infinity : b.price;
        if (pa !== pb) return pa - pb;
        return a.dist - b.dist;
      }
      if (state.sort === "rating"){
        var ra = a.rating == null ? -1 : a.rating;
        var rb = b.rating == null ? -1 : b.rating;
        if (rb !== ra) return rb - ra;
        return a.dist - b.dist;
      }
      return a.dist - b.dist;
    });
  }

  /* ---------- список ---------- */
  function cardHtml(p){
    var c = CATS[p.cat] || CATS.other;
    var right = p.rating != null
      ? '<span class="rate note"><b>' + p.rating.toFixed(1) + '</b> ★ · ' + p.reviews + '</span>'
      : '<span class="rate note">' + esc(p.note) + '</span>';
    return '<article class="poi" data-id="' + p.id + '" data-active="' + (state.selected === p.id) + '" tabindex="0">' +
      '<h3><span>' + esc(p.name) + '</span>' + right + '</h3>' +
      '<p class="addr">' + esc(p.addr) + ' · ' + esc(c.label) + '</p>' +
      '<div class="meta">' +
        '<span class="d">' + fmtDist(p.dist) + '</span>' +
        '<span>' + walkMin(p.dist) + ' мин пешком</span>' +
        (p.price != null ? '<span class="pz">' + esc(p.priceNote) + '</span>' : '<span>' + esc(p.priceNote) + '</span>') +
      '</div>' +
      '<div class="row">' +
        '<a class="lnk" href="https://yandex.ru/maps/?pt=' + p.lon + ',' + p.lat + '&z=17&l=map" target="_blank" rel="noopener">на карте</a>' +
        '<button class="btn small" type="button" data-go="' + p.id + '">Вести</button>' +
      '</div>' +
    '</article>';
  }

  function renderList(){
    if (!$("#poiList")) return;
    var box = $("#poiList");
    var st = $("#listStatus");

    if (state.source === "live" && state.live.status === "loading" && !state.live.items.length){
      box.innerHTML = '<div class="skel"></div><div class="skel"></div><div class="skel"></div><div class="skel"></div><div class="skel"></div>';
      $("#mapHint").textContent = "загрузка…";
      st.className = "status demo";
      st.innerHTML = '<span class="dot" aria-hidden="true"></span><span>Запрашиваю реальные места из OpenStreetMap вокруг вас…</span>';
      return;
    }

    var list = sortPois(filteredPois());
    if (!list.length){
      box.innerHTML = '<div class="empty"><b>Ничего не нашлось</b>Увеличьте радиус или сбросьте фильтр категории.</div>';
    } else {
      var shown = list.slice(0, state.limit);
      box.innerHTML = shown.map(cardHtml).join("") +
        (list.length > shown.length
          ? '<button class="btn ghost small more-btn" type="button" data-more>показать ещё ' + (list.length - shown.length) + "</button>"
          : "");
    }
    $("#mapHint").textContent = list.length + " " + plural(list.length, ["место", "места", "мест"]);

    if (state.source === "live" && state.live.items.length){
      st.className = "status";
      st.innerHTML = '<span class="dot" aria-hidden="true"></span><span>OpenStreetMap · ' + state.live.items.length + ' реальных точек рядом. Расстояния — по прямой.</span>';
    } else if (state.pos.live){
      st.className = "status";
      st.innerHTML = '<span class="dot" aria-hidden="true"></span><span>Демо-набор · местоположение определено. Расстояния — по прямой.</span>';
    } else {
      st.className = "status demo";
      st.innerHTML = '<span class="dot" aria-hidden="true"></span><span>Показан центр Москвы. Нажмите «Моё местоположение», чтобы отсортировать от вас.</span>';
    }
  }

  /* ---------- схема ---------- */
  var NS = "http://www.w3.org/2000/svg";
  function el(name, attrs){
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  /* ---------- карта: тайлы ---------- */
  var TILE = 256;

  function lngToX(lon, z){ return (lon + 180) / 360 * TILE * Math.pow(2, z); }
  var ECC = 0.0818191908426;
  function latToY(lat, z){
    var phi = lat * Math.PI / 180;
    var s = Math.sin(phi);
    var psi = Math.log(Math.tan(Math.PI / 4 + phi / 2) * Math.pow((1 - ECC * s) / (1 + ECC * s), ECC / 2));
    return (0.5 - psi / (2 * Math.PI)) * TILE * Math.pow(2, z);
  }
  function xToLng(x, z){ return x / (TILE * Math.pow(2, z)) * 360 - 180; }
  function yToLat(y, z){
    var n = 0.5 - y / (TILE * Math.pow(2, z));
    var psi = n * 2 * Math.PI;
    var phi = 2 * Math.atan(Math.exp(psi)) - Math.PI / 2;
    for (var i = 0; i < 6; i++){
      var s = Math.sin(phi);
      phi = 2 * Math.atan(Math.exp(psi) * Math.pow((1 + ECC * s) / (1 - ECC * s), ECC / 2)) - Math.PI / 2;
    }
    return phi * 180 / Math.PI;
  }

  function renderTiles(z, ox, oy, W, H){
    var box = $("#tiles");
    if (!box) return;
    var x0 = Math.floor(ox / TILE), x1 = Math.floor((ox + W - 1) / TILE);
    var y0 = Math.floor(oy / TILE), y1 = Math.floor((oy + H - 1) / TILE);
    var key = z + ":" + x0 + ":" + x1 + ":" + y0 + ":" + y1;
    var max = Math.pow(2, z);

    if (state._tileKey !== key){
      state._tileKey = key;
      box.innerHTML = "";
      for (var tx = x0; tx <= x1; tx++){
        for (var ty = y0; ty <= y1; ty++){
          if (ty < 0 || ty >= max) continue;
          var nx = ((tx % max) + max) % max;
          var img = document.createElement("img");
          img.src = "https://core-renderer-tiles.maps.yandex.net/tiles?l=map&v=21.06.28&x=" + nx + "&y=" + ty + "&z=" + z + "&scale=1&lang=ru_RU";
          img.width = TILE;
          img.height = TILE;
          img.alt = "";
          img.dataset.tx = tx;
          img.dataset.ty = ty;
          img.onload = function(){ this.classList.add("on"); };
          img.onerror = function(){ this.remove(); };
          box.appendChild(img);
        }
      }
    }

    var imgs = box.children;
    for (var i = 0; i < imgs.length; i++){
      var im = imgs[i];
      im.style.left = (im.dataset.tx * TILE - ox) + "px";
      im.style.top = (im.dataset.ty * TILE - oy) + "px";
    }
  }

  function renderMap(){
    var stage = $("#stage"), svg = $("#scheme");
    if (!stage || !svg) return;
    var W = stage.clientWidth, H = stage.clientHeight;
    if (!W || !H) return;

    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("width", W);
    svg.setAttribute("height", H);
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var z = state.view.zoom;
    var cx = lngToX(state.view.lon, z), cy = latToY(state.view.lat, z);
    var ox = cx - W / 2, oy = cy - H / 2;
    state._map = {z:z, ox:ox, oy:oy, W:W, H:H};

    renderTiles(z, ox, oy, W, H);

    function px(lat, lon){
      return { x: lngToX(lon, z) - ox, y: latToY(lat, z) - oy };
    }

    var u = state.pos;
    var pts = filteredPois().slice(0, 100);
    var tgt = state.nav.target;
    if (tgt && !pts.some(function(p){ return p.id === tgt.id; })){
      var tc = Object.assign({}, tgt);
      tc.dist = haversine(u, tgt);
      pts.push(tc);
    }

    if (state.route){
      var rd = state.route.coords.map(function(c){
        var q = px(c.lat, c.lon);
        return q.x.toFixed(1) + "," + q.y.toFixed(1);
      }).join(" L");
      svg.appendChild(el("path", {d:"M" + rd, fill:"none", stroke:"rgba(30,111,242,.22)", "stroke-width":16, "stroke-linecap":"round", "stroke-linejoin":"round"}));
      svg.appendChild(el("path", {d:"M" + rd, fill:"none", stroke:"#1E6FF2", "stroke-width":6, "stroke-linecap":"round", "stroke-linejoin":"round"}));
      var flow = el("path", {d:"M" + rd, fill:"none", stroke:"#fff", "stroke-width":1.8, "stroke-linecap":"round", "stroke-dasharray":"3 12", opacity:.9, class:"route-flow"});
      svg.appendChild(flow);
    } else if (tgt){
      var tp = px(tgt.lat, tgt.lon);
      svg.appendChild(el("line", {x1:px(u.lat, u.lon).x, y1:px(u.lat, u.lon).y, x2:tp.x, y2:tp.y, stroke:"#1E6FF2", "stroke-width":2.5, "stroke-dasharray":"7 7", opacity:.8, "stroke-linecap":"round"}));
      var dm = el("text", {x:(px(u.lat, u.lon).x + tp.x) / 2 + 10, y:(px(u.lat, u.lon).y + tp.y) / 2 - 10, fill:"#A9BCFF", "font-size":13, "font-weight":600});
      dm.textContent = fmtDist(haversine(u, tgt));
      svg.appendChild(dm);
    }

    pts.sort(function(a, b){ return b.dist - a.dist; }).forEach(function(p){
      var pos = px(p.lat, p.lon);
      if (pos.x < -40 || pos.x > W + 40 || pos.y < -40 || pos.y > H + 40) return;
      var active = state.selected === p.id || (tgt && tgt.id === p.id);
      var g = el("g", {class:"pin" + (active ? " sel" : ""), transform:"translate(" + pos.x.toFixed(1) + "," + pos.y.toFixed(1) + ")", tabindex:"0", role:"button", "aria-label":p.name + ", " + fmtDist(p.dist)});
      g.appendChild(el("circle", {class:"halo", r: active ? 22 : 16, fill:"rgba(107,140,255,.3)"}));
      g.appendChild(el("circle", {class:"dot", r: active ? 10 : 7, fill:(active ? "#E62117" : (p.cat === "camera" || p.cat === "light" ? "#E62117" : "#F2643C")), stroke:"#fff", "stroke-width":2.5}));
      if (active){
        var tx = el("text", {x:0, y:-18, "text-anchor":"middle"});
        tx.textContent = p.name;
        g.appendChild(tx);
      }
      g.addEventListener("click", function(e){
        if (e && e.stopPropagation) e.stopPropagation();
        selectPoi(p.id);
      });
      g.addEventListener("keydown", function(e){
        if (e.key === "Enter" || e.key === " "){ e.preventDefault(); selectPoi(p.id); }
      });
      svg.appendChild(g);
    });

    var upos = px(u.lat, u.lon);
    var up = el("g", {transform:"translate(" + upos.x.toFixed(1) + "," + upos.y.toFixed(1) + ")"});
    var ring = el("circle", {r:9, fill:"none", stroke:"#1E6FF2", "stroke-width":2});
    ring.setAttribute("class", "user-ring");
    up.appendChild(ring);
    if (u.heading != null){
      var rad = (u.heading - 90) * Math.PI / 180;
      var cone = "M0,0 L" + (Math.cos(rad - 0.34) * 44).toFixed(1) + "," + (Math.sin(rad - 0.34) * 44).toFixed(1) +
        " L" + (Math.cos(rad) * 60).toFixed(1) + "," + (Math.sin(rad) * 60).toFixed(1) +
        " L" + (Math.cos(rad + 0.34) * 44).toFixed(1) + "," + (Math.sin(rad + 0.34) * 44).toFixed(1) + " Z";
      up.appendChild(el("path", {d:cone, fill:"rgba(107,140,255,.25)"}));
    }
    up.appendChild(el("circle", {r:15, fill:"rgba(30,111,242,.2)"}));
    up.appendChild(el("circle", {r:7.5, fill:"#1E6FF2", stroke:"#fff", "stroke-width":2.5}));
    svg.appendChild(up);

    updateScaleBar(z);
  }

  function updateScaleBar(z){
    var bar = $("#scaleBar"), lab = $("#scaleText");
    if (!bar || !lab) return;
    var mpp = 156543.03392 * Math.cos(state.view.lat * Math.PI / 180) / Math.pow(2, z);
    var target = 86 * mpp;
    var vals = [10, 20, 50, 100, 200, 250, 500, 1000, 2000, 5000, 10000, 20000, 50000];
    var nice = vals[0];
    for (var i = 0; i < vals.length; i++){ if (vals[i] <= target) nice = vals[i]; }
    bar.style.width = Math.max(22, Math.round(nice / mpp)) + "px";
    lab.textContent = nice >= 1000 ? (nice / 1000) + " км" : nice + " м";
  }

  function selectPoi(id){
    state.selected = id;
    var p = findPoi(id);
    if (p){
      state.view.auto = false;
      state.view.lat = p.lat;
      state.view.lon = p.lon;
      if (state.view.zoom < 16) state.view.zoom = 16;
      var y = $("#yandexOpen");
      if (y) y.href = "https://yandex.ru/maps/?pt=" + p.lon + "," + p.lat + "&z=17&l=map";
    }
    renderList();
    renderMap();
    if (state.nav.active && p) setTarget(p);
  }

  /* ---------- чипсы ---------- */
  function renderChips(){
    if (!$("#chips")) return;
    var order = ["all", "cafe", "pharmacy", "fuel", "parking", "shop", "bank", "beauty", "clinic", "rest", "park", "stop", "camera", "light"];
    $("#chips").innerHTML = order.map(function(k){
      var c = CATS[k];
      var dot = k === "all" ? "" : '<i style="background:' + c.color + '"></i>';
      return '<button class="chip" type="button" data-cat="' + k + '" aria-pressed="' + (state.cat === k) + '">' + dot + esc(c.label) + "</button>";
    }).join("");

    var quick = $("#quickCats");
    if (quick){
      quick.innerHTML = ["cafe", "pharmacy", "fuel", "camera"].map(function(k){
        return '<button type="button" data-cat="' + k + '">' + esc(CATS[k].label) + " рядом</button>";
      }).join("");
    }
  }

  function setCat(k){
    state.cat = k;
    $$("#chips .chip").forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === k)); });
    if (state.source === "live") loadLive(false, true);
    renderList();
    renderMap();
  }

  /* ---------- подсказки ---------- */
  function intent(text){
    var n = norm(text);
    if (/^(где дешевле|дешевле|что дешевле|цены)$/.test(n)) return "price";
    if (/^(лучшие отзывы|отзывы|по отзывам|рейтинг)$/.test(n)) return "rating";
    return null;
  }

  function hideSuggest(){
    var b = $("#suggest");
    if (!b) return;
    b.hidden = true;
    $("#q").setAttribute("aria-expanded", "false");
  }

  function renderSuggest(){
    var box = $("#suggest"), qEl = $("#q");
    var val = norm(qEl.value);
    var items = SUGGESTIONS.filter(function(s){ return !val || norm(s).indexOf(val) !== -1; });
    var html = "";
    if (items.length) html += '<div class="sug-hint">Популярные запросы</div>';
    html += items.map(function(t){
      var label = esc(t);
      if (val){
        var i = norm(t).indexOf(val);
        if (i !== -1) label = esc(t.slice(0, i)) + "<b>" + esc(t.slice(i, i + val.length)) + "</b>" + esc(t.slice(i + val.length));
      }
      return '<button type="button" role="option" data-s="' + esc(t) + '">' + label + "</button>";
    }).join("");
    box.innerHTML = html;
    box.hidden = false;
    qEl.setAttribute("aria-expanded", "true");
  }

  function applySearch(raw){
    var v = String(raw || "").trim();
    var it = intent(v);
    if (it){
      state.sort = it;
      state.q = "";
      var sortEl = $("#sort"); if (sortEl) sortEl.value = it;
      $("#q").value = "";
    } else {
      state.q = v;
      $("#q").value = v;
    }
    renderList();
    renderMap();
  }

  /* ---------- реальные места: OpenStreetMap ---------- */
  var OSM_TAGS = {
    cafe:     'node["amenity"~"^(cafe|fast_food)$"]',
    pharmacy: 'node["amenity"="pharmacy"]',
    fuel:     'node["amenity"="fuel"]',
    parking:  'node["amenity"="parking"]',
    shop:     'node["shop"~"^(supermarket|convenience)$"]',
    bank:     'node["amenity"~"^(atm|bank)$"]',
    beauty:   'node["shop"~"^(beauty|hairdresser)$"]',
    clinic:   'node["amenity"~"^(clinic|doctors|hospital)$"]',
    rest:     'node["leisure"~"^(park|garden)$"]',
    park:     'node["leisure"~"^(park|garden)$"]',
    stop:     'node["highway"="bus_stop"]',
    camera:   'node["highway"="speed_camera"]',
    light:    'node["highway"="traffic_signals"]'
  };
  var OSM_ALL = ["cafe", "pharmacy", "fuel", "parking", "shop", "bank", "stop", "light"];

  function catFromTags(t){
    var a = t.amenity || "", s = t.shop || "", l = t.leisure || "", h = t.highway || "";
    if (a === "cafe" || a === "fast_food") return "cafe";
    if (a === "pharmacy") return "pharmacy";
    if (a === "fuel") return "fuel";
    if (a === "parking") return "parking";
    if (s === "supermarket" || s === "convenience") return "shop";
    if (a === "atm" || a === "bank") return "bank";
    if (s === "beauty" || s === "hairdresser") return "beauty";
    if (a === "clinic" || a === "doctors" || a === "hospital") return "clinic";
    if (l === "park" || l === "garden") return "rest";
    if (h === "bus_stop") return "stop";
    if (h === "speed_camera") return "camera";
    if (h === "traffic_signals") return "light";
    return "other";
  }

  function overpassQuery(cat, radius){
    var keys = cat === "all" ? OSM_ALL : [cat];
    var sel = keys.map(function(k){
      return OSM_TAGS[k] + "(around:" + radius + "," + state.pos.lat.toFixed(5) + "," + state.pos.lon.toFixed(5) + ");";
    }).join("");
    return "[out:json][timeout:20];(" + sel + ");out center 120;";
  }

  function osmItem(e, requested){
    var t = e.tags || {};
    var lat = e.lat != null ? e.lat : (e.center && e.center.lat);
    var lon = e.lon != null ? e.lon : (e.center && e.center.lon);
    if (lat == null || lon == null) return null;
    var cat = requested === "all" ? catFromTags(t) : requested;
    if (!CATS[cat] || cat === "all") cat = "other";
    var name = t["name:ru"] || t.name || t.brand || (CATS[cat].label + " без названия");
    var addr = [t["addr:street"], t["addr:housenumber"]].filter(Boolean).join(", ");
    var hours = t.opening_hours ? "Часы: " + t.opening_hours : "";
    var note = hours || t.cuisine || t.operator || t.amenity || t.shop || "на карте OSM";
    var pn = "—";
    if (cat === "camera") pn = t.maxspeed ? "лимит " + t.maxspeed : "камера";
    else if (cat === "light") pn = "светофор";
    else if (cat === "stop") pn = t.route_ref || "остановка";
    else if (t.opening_hours) pn = "часы работы";
    return {
      id: "osm" + e.id, name: name, cat: cat, lat: lat, lon: lon,
      price: null, rating: null, reviews: 0, priceNote: pn,
      addr: addr || "адрес не указан", note: note, source: "osm"
    };
  }

  var OSM_EP = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.private.coffee/api/interpreter"
  ];

  function tryOverpass(i, body, done){
    if (i >= OSM_EP.length){ done(null); return; }
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = setTimeout(function(){ if (ctrl) ctrl.abort(); }, 7000);
    fetch(OSM_EP[i], {
      method: "POST",
      headers: {"Content-Type": "application/x-www-form-urlencoded"},
      body: body,
      signal: ctrl ? ctrl.signal : undefined
    }).then(function(r){
      clearTimeout(timer);
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }).then(function(d){
      done(d);
    }).catch(function(){
      clearTimeout(timer);
      setTimeout(function(){ tryOverpass(i + 1, body, done); }, 350);
    });
  }

  function fetchOverpass(body){
    return new Promise(function(resolve){
      var done = false, left = OSM_EP.length;
      var stop = setTimeout(function(){ if (!done){ done = true; resolve(null); } }, 6500);
      OSM_EP.forEach(function(url){
        var ctrl = ("AbortController" in window) ? new AbortController() : null;
        fetch(url, {
          method: "POST",
          headers: {"Content-Type": "application/x-www-form-urlencoded"},
          body: body,
          signal: ctrl ? ctrl.signal : undefined
        }).then(function(r){
          if (!r.ok) throw new Error("http " + r.status);
          return r.json();
        }).then(function(d){
          if (!done){ done = true; clearTimeout(stop); resolve(d); }
        }).catch(function(){
          left--;
          if (left === 0 && !done){ done = true; clearTimeout(stop); resolve(null); }
        });
      });
    });
  }

  function loadLive(force, silent){
    if (state.source !== "live") return;
    var radius = Math.min(state.radius || 1800, 3000);
    if (state.cat === "all") radius = Math.min(radius, 1300);
    radius = Math.max(300, Math.round(radius));
    var key = [state.cat, radius, state.pos.lat.toFixed(3), state.pos.lon.toFixed(3)].join("|");
    if (!force && state.live.key === key && state.live.items.length && Date.now() - state.live.at < 180000) return;
    if (state.live.key === key && state.live.status === "loading") return;

    state.live.key = key;
    state.live.status = "loading";
    renderList();

    fetchOverpass("data=" + encodeURIComponent(overpassQuery(state.cat, radius))).then(function(data){
      if (!data){
        state.live.status = "error";
        state.live.items = [];
        state.source = "demo";
        syncSource();
        renderList();
        renderMap();
        if (!silent) toast("Сервис OpenStreetMap не ответил — включён демо-набор. Попробуйте позже.", 4200);
        return;
      }
      var items = [];
      (data.elements || []).forEach(function(e){
        var it = osmItem(e, state.cat);
        if (it) items.push(it);
      });
      state.live.items = items;
      state.live.status = items.length ? "ok" : "empty";
      state.live.at = Date.now();
      renderList();
      renderMap();
      if (items.length){
        toast("Загружено " + items.length + " " + plural(items.length, ["реальное место", "реальных места", "реальных мест"]) + " рядом", 3000);
      } else if (!silent){
        toast("В этом радиусе ничего не нашлось — показываю демо-набор", 3600);
      }
    });
  }

  function syncSource(){
    $$("[data-src]").forEach(function(b){
      b.setAttribute("aria-selected", String(b.getAttribute("data-src") === state.source));
    });
  }

  /* ---------- маршрут по дорогам (OSRM) ---------- */
  function stepText(s){
    var m = s.maneuver || {};
    var road = s.name ? " на " + s.name : "";
    var mod = m.modifier || "";
    if (m.type === "depart") return s.name ? "Двигайтесь по " + s.name : "Начните движение";
    if (m.type === "arrive") return "Вы на месте";
    if (m.type === "turn" || m.type === "end of road" || m.type === "new name" || m.type === "continue"){
      if (mod === "left") return "Поверните налево" + road;
      if (mod === "right") return "Поверните направо" + road;
      if (mod === "slight left") return "Плавно налево" + road;
      if (mod === "slight right") return "Плавно направо" + road;
      if (mod === "sharp left") return "Резко налево" + road;
      if (mod === "sharp right") return "Резко направо" + road;
      if (mod === "uturn") return "Развернитесь";
      return "Продолжайте движение" + road;
    }
    if (m.type === "merge") return "Выезжайте" + road;
    if (m.type === "fork") return (mod.indexOf("left") >= 0 ? "Держитесь левее" : "Держитесь правее") + road;
    if (m.type === "roundabout" || m.type === "rotary") return "На круговом движении" + road;
    return "Продолжайте движение" + road;
  }

  function cumulate(coords){
    var out = [0], acc = 0;
    for (var i = 1; i < coords.length; i++){
      acc += haversine(coords[i - 1], coords[i]);
      out.push(acc);
    }
    return out;
  }

  function planRoute(silent){
    var t = state.nav.target;
    if (!t){ state.route = null; renderRoute(); return; }
    var from = {lat: state.pos.lat, lon: state.pos.lon};
    if (state.route && state.route.targetId === t.id && haversine(from, state.route.from) < 90){
      renderRoute();
      return;
    }
    var url = "https://router.project-osrm.org/route/v1/driving/" +
      from.lon.toFixed(5) + "," + from.lat.toFixed(5) + ";" +
      t.lon.toFixed(5) + "," + t.lat.toFixed(5) +
      "?overview=full&geometries=geojson&steps=true&alternatives=false";

    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = setTimeout(function(){ if (ctrl) ctrl.abort(); }, 12000);

    fetch(url, {signal: ctrl ? ctrl.signal : undefined})
      .then(function(r){ if (!r.ok) throw new Error("http"); return r.json(); })
      .then(function(d){
        clearTimeout(timer);
        var r0 = d.routes && d.routes[0];
        if (!r0) throw new Error("no route");
        var coords = r0.geometry.coordinates.map(function(c){ return {lon: c[0], lat: c[1]}; });
        var stepsRaw = (r0.legs && r0.legs[0] && r0.legs[0].steps) || [];
        var steps = [], stepCum = [], acc = 0;
        stepsRaw.forEach(function(s){
          steps.push({
            text: stepText(s),
            dist: s.distance,
            lat: s.maneuver.location[1],
            lon: s.maneuver.location[0]
          });
          acc += s.distance;
          stepCum.push(acc);
        });
        state.route = {
          targetId: t.id, from: from, coords: coords, cum: cumulate(coords),
          dist: r0.distance, dur: r0.duration, steps: steps, stepCum: stepCum
        };
        renderRoute();
        renderMap();
        if (!silent) toast("Маршрут построен: " + fmtDist(r0.distance) + " · " + Math.round(r0.duration / 60) + " мин", 3200);
      })
      .catch(function(){
        clearTimeout(timer);
        state.route = null;
        renderRoute();
        renderMap();
        if (!silent) toast("Не удалось построить маршрут — показываю направление по прямой", 4000);
      });
  }

  function renderRoute(){
    var box = $("#routeBox");
    if (!box) return;
    var r = state.route;
    if (!r){ box.setAttribute("data-show", "false"); return; }
    box.setAttribute("data-show", "true");
    $("#routeDist").textContent = fmtDist(r.dist);
    $("#routeTime").textContent = Math.round(r.dur / 60) + " мин в пути";
    $("#routeSteps").innerHTML = r.steps.slice(0, 14).map(function(s){
      var dist = s.dist >= 1000 ? (s.dist / 1000).toFixed(1).replace(".", ",") + " км" : Math.round(s.dist) + " м";
      return "<li><span>" + dist + "</span>" + esc(s.text) + "</li>";
    }).join("");
  }

  function routeProgress(){
    var r = state.route;
    if (!r || !r.coords.length) return null;
    var best = 0, bestD = Infinity;
    for (var i = 0; i < r.coords.length; i++){
      var d = haversine(state.pos, r.coords[i]);
      if (d < bestD){ bestD = d; best = i; }
    }
    return {idx: best, along: r.cum[best], off: bestD};
  }


  var voiceOk = ("speechSynthesis" in window);

  var FEMALE = /(irina|milena|alena|alyona|anna|svetlana|tatiana|elena|elvira|olga|maria|mariya|daria|darya|google|female|женск)/i;
  var MALE = /(pavel|dmitry|dmitri|maksim|maxim|yuri|yury|artem|artemiy|aleksey|alexey|ivan|male|мужск)/i;
  var voices = [];

  function prettifyVoice(v){
    var n = String(v.name).replace(/^Microsoft\s+/i, "").replace(/\s*[-–]\s*Russian.*$/i, "").replace(/^Google\s+/i, "Google ");
    var g = FEMALE.test(v.name) ? "женский" : (MALE.test(v.name) ? "мужской" : "");
    return n + (g ? " · " + g : "");
  }

  function voiceScore(v){
    var s = 0;
    if (FEMALE.test(v.name)) s += 10;
    if (MALE.test(v.name)) s -= 6;
    if (/ru-RU/i.test(v.lang)) s += 3;
    if (/natural|neural|premium|enhanced|нейро/i.test(v.name)) s += 2;
    if (v.localService) s += 1;
    return s;
  }

  function loadVoices(){
    if (!("speechSynthesis" in window)) return;
    var all = window.speechSynthesis.getVoices() || [];
    var ru = all.filter(function(v){ return /^ru/i.test(v.lang); });
    voices = ru.length ? ru : all;
    var sel = $("#voiceSel");
    if (!sel) return;
    if (!voices.length){ sel.innerHTML = "<option value=\"\">системный голос</option>"; return; }
    var best = voices.slice().sort(function(a, b){ return voiceScore(b) - voiceScore(a); })[0];
    var known = voices.some(function(v){ return v.voiceURI === state.nav.voiceURI; });
    if (!state.nav.voiceURI || !known) state.nav.voiceURI = best.voiceURI;
    sel.innerHTML = voices.map(function(v){
      return "<option value=\"" + esc(v.voiceURI) + "\">" + esc(prettifyVoice(v)) + "</option>";
    }).join("");
    sel.value = state.nav.voiceURI;
    var info = $("#voiceInfo");
    if (info){
      var cur = null;
      for (var k = 0; k < voices.length; k++){ if (voices[k].voiceURI === state.nav.voiceURI) cur = voices[k]; }
      info.textContent = "системных русских голосов: " + voices.length + (cur ? " · звучит: " + prettifyVoice(cur) : "");
    }
  }

  function currentVoice(){
    for (var i = 0; i < voices.length; i++){
      if (voices[i].voiceURI === state.nav.voiceURI) return voices[i];
    }
    var all = ("speechSynthesis" in window) ? (window.speechSynthesis.getVoices() || []) : [];
    for (var j = 0; j < all.length; j++) if (/^ru/i.test(all[j].lang)) return all[j];
    return null;
  }

  function say(text, force){
    if (!voiceOk) return;
    if (!state.nav.voice && !force) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "ru-RU";
      var v = currentVoice();
      if (v) u.voice = v;
      var female = v ? FEMALE.test(v.name) : true;
      u.pitch = (state.nav.pitch != null) ? state.nav.pitch : (female ? 1.35 : 1);
      u.rate = (state.nav.rate != null) ? state.nav.rate : 1.08;
      window.speechSynthesis.speak(u);
    } catch (e){}
  }
  function sayDist(m){
    if (m < 950) return Math.round(m / 10) * 10 + " метров";
    return (m / 1000).toFixed(1).replace(".", ",") + " километра";
  }
  function limitText(o){
    var m = String(o.priceNote).match(/\d+/);
    return m ? "ограничение " + m[0] : "ограничение скорости";
  }

  /* ---------- навигация ---------- */
  function nearestAhead(cat, maxDist, spread){
    var best = null;
    var arr = allPois();
    for (var i = 0; i < arr.length; i++){
      var p = arr[i];
      if (p.cat !== cat) continue;
      var d = haversine(state.pos, p);
      if (d > maxDist) continue;
      if (state.pos.heading != null && !(state.pos.speed != null && state.pos.speed < 8)){
        var diff = Math.abs(((bearing(state.pos, p) - state.pos.heading + 540) % 360) - 180);
        if (diff > spread) continue;
      }
      if (!best || d < best.dist){ best = Object.assign({}, p); best.dist = d; }
    }
    return best;
  }
  function nearestNear(cat, maxDist){
    var best = null;
    var arr = allPois();
    for (var i = 0; i < arr.length; i++){
      var p = arr[i];
      if (p.cat !== cat) continue;
      var d = haversine(state.pos, p);
      if (d > maxDist) continue;
      if (!best || d < best.dist){ best = Object.assign({}, p); best.dist = d; }
    }
    return best;
  }

  function setTarget(p){
    state.nav.target = p;
    state.nav.lastBearing = null;
    state.nav.lastTurnAt = 0;
    state.nav.spoken = {};
    state.route = null;
    updateNavUI();
    renderMap();
    planRoute(false);
  }

  function updateNavUI(){
    var t = state.nav.target;
    $("#navTargetName").textContent = t ? t.name : "не выбрана";
    if (t){
      $("#navTargetDist").textContent = fmtDist(haversine(state.pos, t)) + " · " + CATS[t.cat].label;
    } else {
      $("#navTargetDist").textContent = "выберите место в списке";
    }
  }

  function startWatch(){
    if (!navigator.geolocation) return;
    if (state.watchId) return;
    state.watchId = navigator.geolocation.watchPosition(onPos, onPosErr, {enableHighAccuracy:true, maximumAge:2000, timeout:15000});
  }
  function onPosErr(){
    if (state.nav.demo) return;
    $("#navNote").textContent = "Геолокация недоступна: разрешите доступ к местоположению в браузере или используйте демо-поездку.";
  }
  function onPos(pos){
    var c = pos.coords;
    var prev = state.pos;
    var now = Date.now();
    var next = {lat:c.latitude, lon:c.longitude, speed:null, heading:null, live:true, ts:now};
    if (c.speed != null && isFinite(c.speed)) next.speed = Math.max(0, c.speed * 3.6);
    if (c.heading != null && isFinite(c.heading)) next.heading = c.heading;
    var moved = haversine(prev, next);
    if (next.speed == null && prev.ts && now > prev.ts && moved > 3 && moved < 400){
      next.speed = Math.min(250, moved / ((now - prev.ts) / 1000) * 3.6);
    }
    if (next.heading == null && moved > 8) next.heading = bearing(prev, next);
    state.pos = next;
    afterMove();
  }

  function startNav(target){
    if (target) setTarget(target);
    if (!state.nav.target){
      var first = sortPois(filteredPois())[0];
      if (!first){ say("Сначала найдите место."); return; }
      setTarget(first);
    }
    if (state.nav.active){ updateNavUI(); return; }
    state.nav.active = true;
    state.nav.spoken = {};
    state.nav.lastBearing = null;
    $("#hud").hidden = false;
    $("#btnNavStart").textContent = "Остановить навигатор";
    document.body.classList.add("nav-on");
    startWatch();
    if (!state.nav.timer) state.nav.timer = setInterval(tick, 1000);
    tick();
    var d = haversine(state.pos, state.nav.target);
    say("Сара на связи. До цели " + sayDist(d) + ", курс " + compass(bearing(state.pos, state.nav.target)) + ".");
  }

  function stopNav(silent){
    state.nav.active = false;
    document.body.classList.remove("nav-on");
    $("#hud").hidden = true;
    $("#btnNavStart").textContent = "Включить навигатор";
    if (state.nav.timer){ clearInterval(state.nav.timer); state.nav.timer = null; }
    stopDemo();
    if (!silent) say("Навигатор выключен.");
  }

  function announceStep(idx, step, d){
    if (d > 420) return;
    var bucket = d <= 60 ? 60 : (d <= 150 ? 150 : 400);
    var key = "step:" + idx + ":" + bucket;
    if (state.nav.spoken[key]) return;
    state.nav.spoken[key] = true;
    say("Через " + sayDist(d) + ". " + step.text + ".");
  }
  function announce(obj, kind, thresholds, build){    if (!obj) return;
    var th = null;
    for (var i = 0; i < thresholds.length; i++){
      if (obj.dist <= thresholds[i]){ th = thresholds[i]; break; }
    }
    if (th == null) return;
    var key = kind + ":" + obj.id + ":" + th;
    if (state.nav.spoken[key]) return;
    thresholds.forEach(function(v){ if (v >= th) state.nav.spoken[kind + ":" + obj.id + ":" + v] = true; });
    say(build(obj));
  }

  function tick(){
    var p = state.pos;
    var spd = p.speed == null ? 0 : Math.round(p.speed);
    $("#speedValue").textContent = spd;
    $("#hudSpeed").textContent = spd;

    var cam = nearestAhead("camera", 900, 65);
    var light = nearestAhead("light", 600, 65);
    var stop = nearestNear("stop", 1200);
    $("#statCamera").textContent = cam ? fmtDist(cam.dist) : "—";
    $("#statLight").textContent = light ? fmtDist(light.dist) : "—";
    $("#statStop").textContent = stop ? fmtDist(stop.dist) : "—";

    var t = state.nav.target;
    var ins = "Готов к движению. Выберите место и нажмите «Вести».";
    var sub = "";

    if (t){
      var d = haversine(p, t);
      var br = bearing(p, t);
      ins = "До цели " + fmtDist(d) + " · курс " + compass(br);
      sub = "Ориентир: " + t.name;

      if (d < 30){
        ins = "Вы на месте";
        $("#instruction").textContent = ins;
        $("#hudIns").textContent = ins;
        $("#hudSub").textContent = t.name;
        say("Вы на месте.", true);
        stopNav(true);
        return;
      }
      if (state.route){
        var pr = routeProgress();
        if (pr){
          var idx = -1;
          for (var i = 0; i < state.route.stepCum.length; i++){
            if (state.route.stepCum[i] > pr.along + 4){ idx = i; break; }
          }
          if (idx >= 0){
            var step = state.route.steps[idx];
            var dTo = Math.max(5, state.route.stepCum[idx] - pr.along);
            ins = step.text + " · " + fmtDist(dTo);
            var left = Math.max(0, state.route.dist - pr.along);
            sub = "Осталось " + fmtDist(left) + " · " + Math.round(state.route.dur / 60) + " мин";
            if (state.nav.active) announceStep(idx, step, dTo);
          }
        }
      } else if (state.nav.lastBearing != null && d > 60){
        var diff = ((br - state.nav.lastBearing + 540) % 360) - 180;
        if (Math.abs(diff) > 40 && Date.now() - (state.nav.lastTurnAt || 0) > 15000){
          state.nav.lastTurnAt = Date.now();
          var dir = diff > 0 ? "направо" : "налево";
          ins = "Поверните " + dir + " · до цели " + fmtDist(d);
          say("Поверните " + dir + ". До цели " + sayDist(d) + ".");
        }
      }
      state.nav.lastBearing = br;
    }

    if (state.nav.active){
      if (cam) sub += (sub ? " · " : "") + "камера " + fmtDist(cam.dist);
      if (light) sub += (sub ? " · " : "") + "светофор " + fmtDist(light.dist);
      announce(cam, "cam", [500, 300, 150, 50], function(o){
        return "Впереди камера через " + sayDist(o.dist) + ". " + limitText(o) + ".";
      });
      announce(light, "light", [250, 120, 50], function(o){
        return "Через " + sayDist(o.dist) + " светофор.";
      });
    }

    $("#instruction").textContent = ins;
    $("#hudIns").textContent = ins;
    $("#hudSub").textContent = sub || "—";
  }

  var rafPending = false;
  function afterMove(){
    if (rafPending) return;
    rafPending = true;
    setTimeout(function(){ rafPending = false; }, 400);
    renderList();
    renderMap();
    updateNavUI();
    renderTransport();
    if (state.nav.active) tick();
  }

  function stopDemo(){
    if (state.nav.demo && state.nav.demo.timer) clearInterval(state.nav.demo.timer);
    state.nav.demo = null;
  }

  function startDemo(){
    var t = state.nav.target || sortPois(filteredPois())[0];
    if (!t){ say("Сначала выберите место."); return; }
    stopDemo();
    setTarget(t);
    var start = {lat:state.pos.lat, lon:state.pos.lon};
    var pts = [];
    var cam = nearestNear("camera", 1000);
    var light = nearestNear("light", 800);
    if (cam) pts.push({lat:cam.lat, lon:cam.lon});
    if (light && (!cam || haversine(cam, light) > 120)) pts.push({lat:light.lat, lon:light.lon});
    if (!pts.length) pts.push({lat:(start.lat + t.lat)/2 + 0.0016, lon:(start.lon + t.lon)/2 - 0.0020});
    pts.push({lat:t.lat, lon:t.lon});
    state.pos.live = true;
    state.pos.speed = 45;
    state.nav.demo = {pts:pts, i:0};
    $("#navNote").textContent = "Демо-режим: позиция и скорость имитируются. Для реальной езды включите навигатор и разрешите геолокацию.";
    if (!state.nav.active) startNav();
    state.nav.demo.timer = setInterval(demoStep, 700);
    say("Демо-поездка началась. Скорость около сорока пяти километров в час.");
  }

  function demoStep(){
    var d = state.nav.demo;
    if (!d) return;
    var cur = state.pos;
    var tgt = d.pts[d.i];
    if (!tgt){ stopDemo(); return; }
    var dist = haversine(cur, tgt);
    if (dist < 22){
      d.i++;
      if (d.i >= d.pts.length){ stopDemo(); tick(); return; }
      tgt = d.pts[d.i];
      dist = haversine(cur, tgt);
    }
    var br = bearing(cur, tgt);
    var step = 14;
    var rad = br * Math.PI / 180;
    var mPerDegLat = 110574;
    var mPerDegLon = 111320 * Math.cos(cur.lat * Math.PI / 180);
    state.pos = {
      lat: cur.lat + (Math.cos(rad) * step) / mPerDegLat,
      lon: cur.lon + (Math.sin(rad) * step) / mPerDegLon,
      speed: 42 + Math.random() * 8,
      heading: br,
      live: true,
      ts: Date.now()
    };
    afterMove();
  }

  /* ---------- транспорт ---------- */
  function nextDep(interval){
    var m = new Date().getMinutes();
    var w = interval - (m % interval);
    return w === interval ? 0 : w;
  }

  function trCard(t){
    var cls = state.trTab === "train" ? "tr-num train" : "tr-num";
    var wait = nextDep(t.interval);
    var when = wait === 0 ? "отправляется" : "через " + wait + " мин";
    return '<article class="tr">' +
      '<div class="' + cls + '">' + esc(t.num) + '</div>' +
      '<div class="tr-body">' +
        '<h3>' + esc(t.name) + '</h3>' +
        '<p>' + t.stops + ' ' + plural(t.stops, ["остановка", "остановки", "остановок"]) + ' · ' + esc(t.intervalNote) + ' · в пути ' + t.duration + ' мин</p>' +
        '<p class="st">Ближайшая остановка: ' + esc(t.stop.name) + ' — ' + fmtDist(t.stopDist) + '</p>' +
      '</div>' +
      '<div class="tr-side"><b>' + t.price + ' ₽</b><span>' + when + '</span><em>' + t.duration + ' мин в пути</em></div>' +
    '</article>';
  }

  function renderTransport(){
    if (!$("#trList")) return;
    var arr = TRANSPORT[state.trTab].slice();
    var q = norm(state.trQ);
    if (q) arr = arr.filter(function(t){ return norm([t.num, t.name, t.stop.name].join(" ")).indexOf(q) !== -1; });
    arr = arr.map(function(t){ var c = Object.assign({}, t); c.stopDist = haversine(state.pos, t.stop); return c; });
    arr.sort(function(a, b){
      if (state.trSort === "price") return a.price - b.price || a.duration - b.duration;
      if (state.trSort === "time") return a.duration - b.duration || a.price - b.price;
      return a.stopDist - b.stopDist;
    });
    $("#trList").innerHTML = arr.length
      ? arr.map(trCard).join("")
      : '<div class="empty"><b>Ничего не найдено</b>Измените номер маршрута или остановку.</div>';
  }

  /* ---------- геолокация ---------- */
  function locate(){
    if (!navigator.geolocation){
      $("#listStatus").className = "status demo";
      $("#listStatus").lastElementChild.textContent = "Браузер не поддерживает геолокацию.";
      return;
    }
    navigator.geolocation.getCurrentPosition(function(pos){
      onPos(pos);
      renderList();
      renderMap();
      renderTransport();
    }, function(){
      $("#navNote").textContent = "Не удалось получить геопозицию. Разрешите доступ или используйте демо-поездку.";
    }, {enableHighAccuracy:true, timeout:10000, maximumAge:30000});
  }

  /* ---------- установка ---------- */
  function initInstall(){
    if (!$("#installDialog")) return;
    var deferredPrompt = null;
    var isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    var installState = $("#installState");
    var dialog = $("#installDialog");
    var dlgInstall = $("#dlgInstall");
    var dlgNote = $("#dlgNote");

    function setState(t){ if (installState) installState.textContent = t; }
    function openDialog(){
      if (!dialog) return;
      if (typeof dialog.showModal === "function"){ if (!dialog.open) dialog.showModal(); }
      else dialog.setAttribute("open", "open");
    }
    function closeDialog(){
      if (!dialog) return;
      if (typeof dialog.close === "function" && dialog.open) dialog.close();
      else dialog.removeAttribute("open");
    }
    function handleInstall(){
      if (deferredPrompt){
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(function(choice){
          deferredPrompt = null;
          if (dlgInstall) dlgInstall.hidden = true;
          setState(choice.outcome === "accepted" ? "Приложение установлено. Ищите иконку на домашнем экране." : "Установку можно повторить из меню браузера.");
          closeDialog();
        });
        return;
      }
      if (dlgInstall) dlgInstall.hidden = true;
      if (dlgNote){
        dlgNote.textContent = isStandalone
          ? "Приложение уже установлено: вы открыли его с домашнего экрана."
          : "Если браузер не показал окно установки, добавьте сайт на главный экран по инструкции выше. Установка доступна, когда сайт открыт по адресу http(s), а не как файл с диска.";
      }
      openDialog();
    }

    window.addEventListener("beforeinstallprompt", function(e){
      e.preventDefault();
      deferredPrompt = e;
      if (dlgInstall) dlgInstall.hidden = false;
      setState("Приложение можно установить: иконка на домашнем экране, работа без адресной строки.");
    });
    ["btnInstall", "btnInstallTop"].forEach(function(id){
      var b = $("#" + id);
      if (b) b.addEventListener("click", handleInstall);
    });
    if (dlgInstall) dlgInstall.addEventListener("click", handleInstall);
    if (dialog){
      on("#dlgClose", "click", closeDialog);
      on("#dlgOk", "click", closeDialog);
      dialog.addEventListener("click", function(e){ if (e.target === dialog) closeDialog(); });
    }
    window.addEventListener("appinstalled", function(){
      setState("Приложение установлено. Ищите иконку на домашнем экране.");
      if (dlgInstall) dlgInstall.hidden = true;
      closeDialog();
    });
    if (isStandalone) setState("Вы уже в приложении — карта и места доступны с домашнего экрана.");
    if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0){
      navigator.serviceWorker.register("sw.js").catch(function(){});
    }
  }

  var mapPending = false;
  function scheduleMap(){
    if (mapPending) return;
    mapPending = true;
    requestAnimationFrame(function(){ mapPending = false; renderMap(); });
  }

  /* ---------- события ---------- */
  function setActiveTab(name){
    $$("[data-view-btn]").forEach(function(b){
      b.setAttribute("aria-selected", String(b.getAttribute("data-view-btn") === name));
    });
  }

  function switchView(name){
    if (!name) name = "search";
    location.href = (name === "home" ? "index.html" : name + ".html");
  }

  function bind(){
    on("#chips", "click", function(e){
      var b = e.target.closest("[data-cat]");
      if (b) setCat(b.getAttribute("data-cat"));
    });

    on("#sort", "change", function(e){
      state.sort = e.target.value;
      renderList();
    });
    on("#radius", "change", function(e){
      state.radius = parseInt(e.target.value, 10) || 0;
      if (state.source === "live") loadLive(false, true);
      renderList();
      renderMap();
    });

    $$("[data-src]").forEach(function(b){
      b.addEventListener("click", function(){
        state.source = b.getAttribute("data-src");
        syncSource();
        if (state.source === "live"){
          if (!state.live.items.length) loadLive(true, false);
          else { renderList(); renderMap(); }
        } else {
          renderList();
          renderMap();
          toast("Включён демо-набор: цены и отзывы — условные", 3000);
        }
      });
    });

    function setZoom(z){
      state.view.zoom = Math.min(18, Math.max(10, z));
      state._tileKey = null;
      scheduleMap();
    }
    on("#zoomIn", "click", function(){ setZoom(state.view.zoom + 1); });
    on("#zoomOut", "click", function(){ setZoom(state.view.zoom - 1); });
    on("#recenter", "click", function(){
      state.view.auto = true;
      state.view.zoom = 15;
      state._tileKey = null;
      scheduleMap();
      toast("Карта вернулась к вашей точке", 1800);
    });

    var scheme = $("#scheme");
    var drag = null;
    if (scheme) {
    scheme.addEventListener("pointerdown", function(e){
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (!state._map) return;
      drag = {x:e.clientX, y:e.clientY, ox:state._map.ox, oy:state._map.oy};
      scheme.classList.add("dragging");
      if (scheme.setPointerCapture){ try { scheme.setPointerCapture(e.pointerId); } catch (err){} }
    });
    scheme.addEventListener("pointermove", function(e){
      if (!drag || !state._map) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) < 3) return;
      var m = state._map;
      state.view.auto = false;
      state.view.lon = xToLng(drag.ox - dx + m.W / 2, m.z);
      state.view.lat = yToLat(drag.oy - dy + m.H / 2, m.z);
      scheduleMap();
    });
    function endDrag(){
      drag = null;
      scheme.classList.remove("dragging");
    }
    scheme.addEventListener("pointerup", endDrag);
    scheme.addEventListener("pointercancel", endDrag);
    scheme.addEventListener("wheel", function(e){
      e.preventDefault();
      setZoom(state.view.zoom + (e.deltaY > 0 ? -1 : 1));
    }, {passive:false});
    }

    var qEl = $("#q");
    if (qEl) {
    qEl.addEventListener("input", function(){
      state.q = qEl.value;
      renderList();
      renderMap();
      renderSuggest();
    });
    qEl.addEventListener("focus", renderSuggest);
    qEl.addEventListener("keydown", function(e){
      if (e.key === "Escape") hideSuggest();
      if (e.key === "Enter"){
        var first = $("#suggest button");
        if (first && !$("#suggest").hidden){ e.preventDefault(); first.click(); }
        else { hideSuggest(); renderList(); }
      }
    });
    }
    on("#suggest", "click", function(e){
      var b = e.target.closest("button");
      if (!b) return;
      applySearch(b.getAttribute("data-s") || "");
      hideSuggest();
    });
    document.addEventListener("click", function(e){
      if (!e.target.closest(".search-field")) hideSuggest();
    });

    on("#btnGeo", "click", locate);

    var heroInput = $("#qHero");
    var heroBtn = $("#btnHeroSearch");
    function goSearch(val){
      var v = String(val || "").trim();
      location.href = "search.html" + (v ? "?q=" + encodeURIComponent(v) : "");
    }
    if (heroBtn) heroBtn.addEventListener("click", function(){ goSearch(heroInput ? heroInput.value : ""); });
    if (heroInput) heroInput.addEventListener("keydown", function(e){
      if (e.key === "Enter"){ e.preventDefault(); goSearch(heroInput.value); }
    });

    $$("[data-view-btn]").forEach(function(b){
      b.addEventListener("click", function(e){
        e.preventDefault();
        switchView(b.getAttribute("data-view-btn"));
      });
    });

    on("#poiList", "click", function(e){
      if (e.target.closest("[data-more]")){ state.limit += 10; renderList(); return; }
      var go = e.target.closest("[data-go]");
      if (go){
        var p = findPoi(go.getAttribute("data-go"));
        if (p){ state.selected = p.id; setTarget(p); if (!state.nav.active) startNav(); else { startNav(p); } }
        return;
      }
      var card = e.target.closest(".poi");
      if (card) selectPoi(card.getAttribute("data-id"));
    });
    on("#btnNavStart", "click", function(){
      if (state.nav.active) stopNav(); else startNav();
    });
    on("#btnDemo", "click", startDemo);
    on("#btnVoice", "click", function(){
      state.nav.voice = !state.nav.voice;
      syncVoice();
    });
    on("#hudVoice", "click", function(){
      state.nav.voice = !state.nav.voice;
      syncVoice();
    });
    on("#hudStop", "click", stopNav);
    on("#btnVoiceTest", "click", function(){
      say("Привет! Я Сара. Покажу дорогу и предупрежу о камерах и светофорах.", true);
    });

    var vsel = $("#voiceSel");
    if (vsel){
      vsel.addEventListener("change", function(){
        state.nav.voiceURI = vsel.value;
        say("Привет, я Сара. Так звучит мой голос.", true);
      });
    }
    var vp = $("#vPitch"), vr = $("#vRate");
    if (vp){
      vp.addEventListener("input", function(){
        state.nav.pitch = parseFloat(vp.value);
        $("#vPitchVal").textContent = state.nav.pitch.toFixed(2);
      });
      vp.addEventListener("change", function(){ say("Привет, я Сара. Так звучит мой голос.", true); });
    }
    if (vr){
      vr.addEventListener("input", function(){
        state.nav.rate = parseFloat(vr.value);
        $("#vRateVal").textContent = state.nav.rate.toFixed(2);
      });
      vr.addEventListener("change", function(){ say("Привет, я Сара. Так звучит мой голос.", true); });
    }
    if ("speechSynthesis" in window && window.speechSynthesis.addEventListener){
      window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    }

    $$("[data-tr]").forEach(function(b){
      b.addEventListener("click", function(){
        state.trTab = b.getAttribute("data-tr");
        $$("[data-tr]").forEach(function(x){ x.setAttribute("aria-selected", String(x === b)); });
        renderTransport();
      });
    });
    on("#trSort", "change", function(e){
      state.trSort = e.target.value;
      renderTransport();
    });
    on("#trQ", "input", function(e){
      state.trQ = e.target.value;
      renderTransport();
    });


    var rt;
    window.addEventListener("resize", function(){
      clearTimeout(rt);
      rt = setTimeout(function(){ renderMap(); }, 220);
    });
    if (window.ResizeObserver){
      new ResizeObserver(function(){ renderMap(); }).observe($("#stage"));
    }
  }

  function syncVoice(){
    var on = state.nav.voice;
    var b = $("#btnVoice");
    if (b){ b.setAttribute("aria-pressed", String(on)); b.textContent = on ? "Голос: вкл" : "Голос: выкл"; }
    var h = $("#hudVoice");
    if (h) h.setAttribute("aria-pressed", String(on));
    if (!on && voiceOk) window.speechSynthesis.cancel();
  }

  function reveal(){
    var items = $$(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)){
      items.forEach(function(el){ el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, {threshold:0.12});
    items.forEach(function(el){ io.observe(el); });
    setTimeout(function(){ items.forEach(function(el){ el.classList.add("in"); }); }, 1500);
  }
  function initApk(){
    var b = $("#btnApk");
    if (!b) return;
    b.addEventListener("click", function(e){
      e.preventDefault();
      function viaBrowser(){
        toast("APK ещё не собран — поставьте приложение из браузера", 4200);
        var d = $("#installDialog");
        if (d && typeof d.showModal === "function" && !d.open) d.showModal();
      }
      fetch("app.apk", {method:"HEAD"}).then(function(r){
        if (!r.ok){ viaBrowser(); return; }
        var a = document.createElement("a");
        a.href = "app.apk";
        a.download = "umnyi-navigator.apk";
        document.body.appendChild(a);
        a.click();
        a.remove();
      }).catch(viaBrowser);
    });
  }

  function init(){
    var preset = document.body.getAttribute("data-preset");
    if (preset) state.cat = preset;
    renderChips();
    renderList();
    renderMap();
    renderTransport();
    bind();
    initInstall();
    initApk();
    syncVoice();
    if (voiceOk) loadVoices();
    syncSource();
    reveal();

    try {
      var qp = new URLSearchParams(location.search).get("q");
      if (qp){
        var qi = $("#q");
        if (qi) qi.value = qp;
        applySearch(qp);
      }
    } catch (e){}
    if (state.source === "live") loadLive(false, true);
    if (!voiceOk){
      var vt = $("#btnVoiceTest"), nn = $("#navNote");
      if (vt) vt.disabled = true;
      if (nn) nn.textContent = "В этом браузере нет синтеза речи — подсказки будут только на экране.";
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
