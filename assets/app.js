(function () {
  "use strict";

  const data = window.XQ_DATA;
  if (!data) {
    document.getElementById("main").innerHTML =
      '<div class="container" style="padding:64px 0"><h1>页面数据未加载</h1><p>请刷新页面后重试。</p></div>';
    return;
  }

  const SITE = data.site;
  const CATEGORIES = data.categories;
  const ARTICLES = data.articles;
  const SCALES = data.scales;
  const HOTLINES = data.hotlines;

  const app = document.getElementById("main");
  const header = document.getElementById("siteHeader");
  const nav = document.getElementById("primaryNav");
  const menuToggle = document.getElementById("menuToggle");
  const announcer = document.getElementById("routeAnnouncer");

  const categoryBySlug = new Map(CATEGORIES.map(function (item) { return [item.slug, item]; }));
  const articleBySlug = new Map(ARTICLES.map(function (item) { return [item.slug, item]; }));
  const scaleBySlug = new Map(SCALES.map(function (item) { return [item.slug, item]; }));

  const CATEGORY_EN = {
    emotion: "EMOTIONS",
    anxiety: "ANXIETY",
    sleep: "SLEEP",
    stress: "STRESS",
    support: "SUPPORT"
  };

  const ICONS = {
    arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    arrowUpRight: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bookOpen: '<path d="M12 7C9.5 5.2 6.5 4.8 3 5.5v13c3.5-.7 6.5-.3 9 1.5 2.5-1.8 5.5-2.2 9-1.5v-13c-3.5-.7-6.5-.3-9 1.5Z"/><path d="M12 7v13"/>',
    clipboardList: '<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4.5V3.8c0-.9.7-1.6 1.6-1.6h2.8c.9 0 1.6.7 1.6 1.6v.7"/><path d="M9 10h6M9 14h6M9 18h3"/>',
    lifeBuoy: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="m5.6 5.6 4 4M14.4 14.4l4 4M18.4 5.6l-4 4M9.6 14.4l-4 4"/>',
    check: '<path d="m5 12.5 4.3 4.3L19 7"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    heart: '<path d="M20.8 5.6a5.1 5.1 0 0 0-7.2 0L12 7.2l-1.6-1.6a5.1 5.1 0 1 0-7.2 7.2L12 21l8.8-8.2a5.1 5.1 0 0 0 0-7.2Z"/>',
    leaf: '<path d="M20 4C11 4 5 8 5 15c0 3 2 5 5 5 7 0 10-8 10-16Z"/><path d="M4 21c2.5-5.5 6.5-9 12-11.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    moon: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/>',
    wind: '<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h16a3 3 0 1 1-3 3"/><path d="M3 16h7a2.5 2.5 0 1 1-2.5 2.5"/>',
    cloud: '<path d="M7.5 18a4.5 4.5 0 0 1-.7-9 6 6 0 0 1 11.5 1.7A3.8 3.8 0 0 1 17.5 18Z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.1 4.3 6.1 4.3 9S15 17.9 12 21c-3-3.1-4.3-6.1-4.3-9S9 6.1 12 3Z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    chat: '<path d="M21 11.5a8.2 8.2 0 0 1-8.4 8.2H5l-2 1.2 1-4.3A8.2 8.2 0 1 1 21 11.5Z"/><circle cx="8" cy="11.5" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="11.5" r="1" fill="currentColor" stroke="none"/><circle cx="16" cy="11.5" r="1" fill="currentColor" stroke="none"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 14.5v2.5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    phone: '<path d="M21 16.5v2.8a1.8 1.8 0 0 1-2 1.8 17.7 17.7 0 0 1-7.7-2.7 17.4 17.4 0 0 1-5.4-5.4A17.7 17.7 0 0 1 3.2 5.2 1.8 1.8 0 0 1 5 3.2h2.8a1.8 1.8 0 0 1 1.8 1.6c.1 1 .4 2 .7 2.9a1.8 1.8 0 0 1-.4 1.9L8.7 10.8a14.4 14.4 0 0 0 5.4 5.4l1.2-1.2a1.8 1.8 0 0 1 1.9-.4c.9.3 1.9.6 2.9.7a1.8 1.8 0 0 1 1.6 1.8Z"/>',
    external: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.7h.01"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r=".8" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r=".8" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r=".8" fill="currentColor" stroke="none"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    sparkle: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>'
  };

  function icon(name, extraClass) {
    const cls = "icon" + (extraClass ? " " + extraClass : "");
    return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCategory(slug) {
    return categoryBySlug.get(slug) || { name: "未分类", tone: "sage", slug: "", short: "", description: "" };
  }

  function sortedArticles() {
    return ARTICLES.slice().sort(function (a, b) {
      return b.date.localeCompare(a.date);
    });
  }

  function formatDate(iso) {
    const parts = String(iso).split("-");
    if (parts.length !== 3) return iso;
    return parts[0] + "年" + Number(parts[1]) + "月" + Number(parts[2]) + "日";
  }

  function cover(article, extraClass) {
    const category = getCategory(article.category);
    const cls = "cover cover--" + article.tone + (extraClass ? " " + extraClass : "");
    return (
      '<div class="' + cls + '" aria-hidden="true">' +
        '<div class="cover-top">' +
          '<span class="cover-series">心晴科普 / ' + esc(category.name) + '</span>' +
          '<span class="cover-icon">' + icon(article.coverIcon) + '</span>' +
        '</div>' +
        '<span class="cover-word">' + esc(article.coverWord) + '</span>' +
        '<span class="cover-en">' + esc(CATEGORY_EN[article.category] || "XINQING") + '</span>' +
        '<span class="cover-orbit cover-orbit--one"></span>' +
        '<span class="cover-orbit cover-orbit--two"></span>' +
      '</div>'
    );
  }

  function articleCard(article) {
    const category = getCategory(article.category);
    return (
      '<article class="article-card">' +
        '<a class="article-card-link" href="#/articles/' + esc(article.slug) + '">' +
          cover(article) +
          '<div class="article-card-body">' +
            '<div class="meta-row">' +
              '<span class="pill pill--' + category.tone + '">' + esc(category.name) + '</span>' +
              '<span class="meta-time">' + icon("clock") + article.readMinutes + ' 分钟阅读</span>' +
            '</div>' +
            '<h3>' + esc(article.title) + '</h3>' +
            '<p class="article-excerpt">' + esc(article.excerpt) + '</p>' +
            '<div class="article-card-foot">' +
              '<time datetime="' + esc(article.date) + '">' + formatDate(article.date) + '</time>' +
              '<span class="arrow-text">阅读全文 ' + icon("arrowRight") + '</span>' +
            '</div>' +
          '</div>' +
        '</a>' +
      '</article>'
    );
  }

  function scaleCard(scale) {
    return (
      '<article class="scale-card scale-card--' + scale.tone + '">' +
        '<a class="scale-card-link" href="#/scales/' + esc(scale.slug) + '">' +
          '<div class="scale-card-head">' +
            '<span class="code-tag code-tag--' + scale.tone + '">' + esc(scale.code) + '</span>' +
            '<span class="scale-card-arrow">' + icon("arrowUpRight") + '</span>' +
          '</div>' +
          '<h3>' + esc(scale.name) + '</h3>' +
          '<p class="scale-fullname">' + esc(scale.fullName) + '</p>' +
          '<p class="scale-summary">' + esc(scale.summary) + '</p>' +
          '<ul class="scale-meta" aria-label="量表基本信息">' +
            '<li>' + icon("list") + '<span>' + scale.items + ' 个条目</span></li>' +
            '<li>' + icon("clock") + '<span>' + esc(scale.time) + '</span></li>' +
            '<li>' + icon("calendar") + '<span>' + esc(scale.recall) + '</span></li>' +
          '</ul>' +
          '<span class="arrow-text scale-card-cta">查看说明并开始自评 ' + icon("arrowRight") + '</span>' +
        '</a>' +
      '</article>'
    );
  }

  function scaleMini(scale) {
    return (
      '<a class="scale-mini scale-mini--' + scale.tone + '" href="#/scales/' + esc(scale.slug) + '">' +
        '<span class="scale-mini-top">' +
          '<span class="code-tag code-tag--dark">' + esc(scale.code) + '</span>' +
          icon("arrowUpRight") +
        '</span>' +
        '<h3>' + esc(scale.name) + '</h3>' +
        '<p>' + scale.items + ' 个条目 · ' + esc(scale.time) + '</p>' +
      '</a>'
    );
  }

  function breadcrumbs(items) {
    return (
      '<nav class="crumbs" aria-label="面包屑">' +
      items.map(function (item, index) {
        const separator = index > 0 ? '<span class="crumb-sep" aria-hidden="true">/</span>' : "";
        if (item.href) {
          return separator + '<a href="' + item.href + '">' + esc(item.label) + "</a>";
        }
        return separator + '<span aria-current="page">' + esc(item.label) + "</span>";
      }).join("") +
      "</nav>"
    );
  }

  function heroArt() {
    return (
      '<svg class="hero-svg" viewBox="0 0 560 560" role="img" aria-label="一扇拱形窗，窗外是日出与层叠的山丘；窗台上放着一盆绿植和两本书。">' +
        '<defs>' +
          '<clipPath id="heroArchClip"><path d="M123 464V264c0-90 68-165 157-165s157 75 157 165v200Z"/></clipPath>' +
          '<linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#173f33"/><stop offset="1" stop-color="#4b7a64"/></linearGradient>' +
          '<linearGradient id="heroSun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe0b9"/><stop offset="1" stop-color="#ee9c69"/></linearGradient>' +
        '</defs>' +
        '<circle cx="481" cy="112" r="78" fill="#efd7bf"/>' +
        '<circle cx="481" cy="112" r="61" fill="none" stroke="#e4c6aa" stroke-width="1.2" stroke-dasharray="1 9" stroke-linecap="round"/>' +
        '<circle cx="72" cy="120" r="6" fill="#e6b48e"/>' +
        '<circle cx="526" cy="392" r="8" fill="#b8cbb8"/>' +
        '<path d="M36 452c86-48 181-66 292-56" fill="none" stroke="#ddcdb9" stroke-width="1.5" stroke-dasharray="1 8" stroke-linecap="round"/>' +
        '<g clip-path="url(#heroArchClip)">' +
          '<rect x="123" y="99" width="314" height="365" fill="url(#heroSky)"/>' +
          '<circle cx="280" cy="250" r="118" fill="#f7d4ab" opacity=".1"/>' +
          '<circle cx="280" cy="250" r="100" fill="#f7d4ab" opacity=".08"/>' +
          '<circle cx="280" cy="250" r="82" fill="url(#heroSun)"/>' +
          '<path d="M170 207c22-12 41-12 63-2 12 5 23 6 36 0" fill="none" stroke="#f6dec3" stroke-width="2" stroke-linecap="round" opacity=".5"/>' +
          '<path d="M345 171q8-8 16 0 8-8 16 0" fill="none" stroke="#f6e6d2" stroke-width="2" stroke-linecap="round" opacity=".65"/>' +
          '<path d="M375 203q6-6 12 0 6-6 12 0" fill="none" stroke="#f6e6d2" stroke-width="1.7" stroke-linecap="round" opacity=".5"/>' +
          '<path d="M90 374c58-48 118-58 181-37 47 17 93 15 142-3 37-13 73-19 110-11v141H90Z" fill="#2d5845"/>' +
          '<path d="M92 421c61-54 122-65 182-40 53 23 101 29 144 15 36-12 69-15 98-8v68H92Z" fill="#3e6e57"/>' +
          '<path d="M92 453c61-41 126-43 184-22 45 17 86 16 122 3 35-13 66-15 100-10v36H92Z" fill="#5e8a70"/>' +
          '<path d="M318 463c-27-30-22-52 10-70 22-13 30-31 23-49" fill="none" stroke="#f8ebd8" stroke-width="5" stroke-linecap="round" opacity=".24"/>' +
        '</g>' +
        '<path d="M123 464V264c0-90 68-165 157-165s157 75 157 165v200" fill="none" stroke="#fff8ed" stroke-width="13"/>' +
        '<path d="M123 464V264c0-90 68-165 157-165s157 75 157 165v200" fill="none" stroke="#eadac6" stroke-width="1.2"/>' +
        '<rect x="66" y="458" width="428" height="28" rx="14" fill="#fff9ef" stroke="#ead9c4" stroke-width="1.2"/>' +
        '<g>' +
          '<rect x="124" y="444" width="106" height="12" rx="4" fill="#c98562"/>' +
          '<rect x="136" y="432" width="84" height="12" rx="4" fill="#d9c5ab"/>' +
          '<rect x="124" y="444" width="106" height="3" rx="1.5" fill="#e8b18f" opacity=".65"/>' +
        '</g>' +
        '<g opacity=".18" fill="#173f33"><ellipse cx="410" cy="467" rx="46" ry="6"/><ellipse cx="178" cy="467" rx="55" ry="5"/></g>' +
        '<g>' +
          '<path d="M449 420c-8-32-1-64 17-91 15 29 8 64-17 91Z" fill="#a5bda0"/>' +
          '<path d="M447 414c-22-22-35-48-37-79 26 16 39 46 37 79Z" fill="#7ba284"/>' +
          '<path d="M455 412c22-13 48-16 78-8-19 25-46 31-78 8Z" fill="#4c7c63"/>' +
          '<path d="M438 424c-27-1-49-13-67-35 28-7 54 4 67 35Z" fill="#3e6d55"/>' +
          '<path d="M462 424c15-22 35-37 62-43-5 28-25 43-62 43Z" fill="#6e987f"/>' +
          '<path d="M450 416c-4-39 6-70 33-108" fill="none" stroke="#3e6a53" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M450 422c-11-31-25-51-47-71" fill="none" stroke="#3e6a53" stroke-width="2.5" stroke-linecap="round"/>' +
          '<path d="M452 416c16-26 32-45 57-61" fill="none" stroke="#3e6a53" stroke-width="2.5" stroke-linecap="round"/>' +
          '<path d="M413 405h74l-8 46c-1 6-5 9-11 9h-36c-6 0-10-3-11-9Z" fill="#c57c5a"/>' +
          '<rect x="408" y="399" width="84" height="16" rx="8" fill="#d79370"/>' +
          '<path d="M426 422h48" stroke="#b56c4c" stroke-width="1.3" stroke-linecap="round" opacity=".5"/>' +
        '</g>' +
      '</svg>'
    );
  }

  function renderHome() {
    const latest = sortedArticles().slice(0, 3);
    return (
      '<section class="hero">' +
        '<div class="container hero-grid">' +
          '<div class="hero-copy">' +
            '<p class="eyebrow"><span class="eyebrow-dot"></span>' + esc(SITE.tagline) + '</p>' +
            '<h1>照顾心身健康，<br>从<span class="mark">读懂自己<svg viewBox="0 0 180 16" preserveAspectRatio="none" aria-hidden="true"><path d="M5 11C42 4 104 2 175 7" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg></span>开始。</h1>' +
            '<p class="hero-desc">用听得懂的语言，分享有依据的心身健康知识；常用心理自评量表可以在线匿名自评，答案不上传、不保存。</p>' +
            '<div class="hero-actions">' +
              '<a class="btn btn--primary" href="#/articles">阅读科普文章' + icon("arrowRight") + '</a>' +
              '<a class="btn btn--ghost" href="#/scales">' + icon("clipboardList") + '浏览标准问卷</a>' +
            '</div>' +
            '<ul class="hero-trust" aria-label="平台特点">' +
              '<li>' + icon("check") + '公益科普</li>' +
              '<li>' + icon("check") + '答案不上传、不保存</li>' +
              '<li>' + icon("check") + '不替代专业诊断</li>' +
            '</ul>' +
          '</div>' +
          '<div class="hero-art">' +
            heroArt() +
            '<div class="hero-note" aria-hidden="true">' +
              '<span class="hero-note-icon">' + icon("leaf") + '</span>' +
              '<span>慢一点，<br>也没关系。</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section quick-section" aria-labelledby="explore-title">' +
        '<div class="container">' +
          '<div class="section-head">' +
            '<div><p class="kicker">从这里开始</p><h2 id="explore-title">想先了解什么？</h2></div>' +
            '<p class="section-side-text">不必按顺序来。选一个此刻最想靠近的入口就好。</p>' +
          '</div>' +
          '<div class="quick-grid">' +
            '<a class="quick-card quick-card--book" href="#/articles">' +
              '<div class="quick-card-top"><span class="quick-index">01</span><span class="quick-icon">' + icon("bookOpen") + '</span></div>' +
              '<h3>读一点科普</h3>' +
              '<p>把情绪、睡眠和压力，讲得清楚一点。</p>' +
              '<span class="quick-foot">' + ARTICLES.length + ' 篇科普 <span class="circle-arrow">' + icon("arrowRight") + '</span></span>' +
            '</a>' +
            '<a class="quick-card quick-card--scales" href="#/scales">' +
              '<div class="quick-card-top"><span class="quick-index">02</span><span class="quick-icon">' + icon("clipboardList") + '</span></div>' +
              '<h3>认识常用量表</h3>' +
              '<p>' + SCALES.length + ' 个常用心理自评工具：先读说明，也可以匿名在线自评。</p>' +
              '<span class="quick-foot">标准问卷目录 <span class="circle-arrow">' + icon("arrowRight") + '</span></span>' +
            '</a>' +
            '<a class="quick-card quick-card--help" href="#/help">' +
              '<div class="quick-card-top"><span class="quick-index">03</span><span class="quick-icon">' + icon("lifeBuoy") + '</span></div>' +
              '<h3>找到支持</h3>' +
              '<p>当你或身边的人需要帮助时，先找到合适的求助入口。</p>' +
              '<span class="quick-foot">查看求助资源 <span class="circle-arrow">' + icon("arrowRight") + '</span></span>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section band-paper">' +
        '<div class="container">' +
          '<div class="section-head">' +
            '<div><p class="kicker">最新科普</p><h2>从一篇刚刚好的文章开始</h2></div>' +
            '<a class="text-link" href="#/articles">全部文章 ' + icon("arrowRight") + '</a>' +
          '</div>' +
          '<div class="article-grid">' + latest.map(articleCard).join("") + '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section scale-section">' +
        '<div class="container">' +
          '<div class="scale-panel">' +
            '<div class="scale-panel-copy">' +
              '<p class="kicker kicker--light">标准问卷</p>' +
              '<h2>先了解，<br>再决定下一步。</h2>' +
              '<p>我们整理了几个常用的心理自评筛查工具。它们可以帮助你更具体地描述最近的状态，但不是诊断，也不是给自己贴标签。</p>' +
              '<p class="panel-availability">' + icon("shield") + '已开放匿名在线自评：答案不上传、不保存，结果仅供参考</p>' +
              '<a class="btn btn--cream" href="#/scales">选择量表开始自评 ' + icon("arrowRight") + '</a>' +
            '</div>' +
            '<div class="scale-mini-grid">' + SCALES.map(scaleMini).join("") + '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section about-preview-section">' +
        '<div class="container">' +
          '<div class="about-card">' +
            '<div class="about-visual">' +
              '<span class="about-visual-kicker">A GENTLE BELIEF</span>' +
              '<p>“了解自己，<br>是照顾自己的开始。”</p>' +
              '<div class="about-visual-sign">心晴 · 小兰姐团队</div>' +
              '<span class="about-visual-leaf">' + icon("leaf") + '</span>' +
            '</div>' +
            '<div class="about-copy">' +
              '<p class="kicker">关于心晴</p>' +
              '<h2>把专业的知识，<br>用温暖的方式讲清楚。</h2>' +
              '<p>心晴由小兰姐发起，团队挂靠于非营利机构。我们希望通过科普文章和常用量表的整理，让心身健康知识更容易被理解，也更容易被用上。</p>' +
              '<p>我们不替你做诊断，也不承诺“治愈”。只希望在你想要了解自己的时候，提供一份可靠、温和的陪伴。</p>' +
              '<a class="text-link" href="#/about">认识我们 ' + icon("arrowRight") + '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section help-strip-section">' +
        '<div class="container">' +
          '<div class="help-strip">' +
            '<div class="help-strip-icon">' + icon("lifeBuoy") + '</div>' +
            '<div class="help-strip-copy">' +
              '<p class="kicker">需要支持时</p>' +
              '<h2>不必一个人扛着。</h2>' +
              '<p>如果你或身边的人正处在痛苦中，可以从这里找到即时求助渠道。</p>' +
            '</div>' +
            '<a class="btn btn--primary" href="#/help">查看求助资源 ' + icon("arrowRight") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderArticles(query) {
    const requested = query.get("category");
    const active = categoryBySlug.get(requested) || null;
    const all = sortedArticles();
    const list = active ? all.filter(function (item) { return item.category === active.slug; }) : all;

    return (
      '<section class="page-hero page-hero--articles">' +
        '<div class="container">' +
          breadcrumbs([{ label: "首页", href: "#/" }, { label: "科普文章" }]) +
          '<p class="kicker">科普文章</p>' +
          '<h1>把心身健康，<br>讲得明白一点。</h1>' +
          '<p class="page-lead">从情绪、焦虑、睡眠，到压力与求助。我们用平实的语言，把那些说不清的感受讲清楚一点。</p>' +
        '</div>' +
      '</section>' +
      '<section class="section section--listing">' +
        '<div class="container">' +
          '<div class="filter-row">' +
            '<div class="filter-scroll" role="navigation" aria-label="按主题筛选">' +
              '<a class="filter-chip' + (!active ? " is-active" : "") + '" href="#/articles"' + (!active ? ' aria-current="true"' : "") + '>全部<span>' + all.length + '</span></a>' +
              CATEGORIES.map(function (category) {
                const count = all.filter(function (item) { return item.category === category.slug; }).length;
                const current = active && active.slug === category.slug;
                return '<a class="filter-chip' + (current ? " is-active" : "") + '" href="#/articles?category=' + category.slug + '"' + (current ? ' aria-current="true"' : "") + '>' + esc(category.name) + '<span>' + count + '</span></a>';
              }).join("") +
            '</div>' +
            '<p class="listing-count" role="status">共 ' + list.length + ' 篇' + (active ? ' · ' + esc(active.description) : '') + '</p>' +
          '</div>' +
          '<div class="article-grid article-grid--listing">' + list.map(articleCard).join("") + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderArticle(slug) {
    const article = articleBySlug.get(slug);
    if (!article) return renderNotFound();

    const category = getCategory(article.category);
    const ordered = sortedArticles();
    const sameCategory = ordered.filter(function (item) { return item.category === article.category && item.slug !== article.slug; });
    const others = ordered.filter(function (item) { return item.category !== article.category && item.slug !== article.slug; });
    const related = sameCategory.concat(others).slice(0, 2);

    return (
      '<article class="article-page">' +
        '<header class="article-header">' +
          '<div class="container article-header-inner">' +
            '<a class="back-link" href="#/articles">' + icon("chevronLeft") + '返回科普文章</a>' +
            '<div class="article-header-tags"><span class="pill pill--' + category.tone + '">' + esc(category.name) + '</span></div>' +
            '<h1>' + esc(article.title) + '</h1>' +
            '<p class="article-deck">' + esc(article.excerpt) + '</p>' +
            '<div class="article-meta">' +
              '<span>' + icon("user") + esc(article.author) + '</span>' +
              '<span>' + icon("calendar") + '<time datetime="' + esc(article.date) + '">' + formatDate(article.date) + '</time></span>' +
              '<span>' + icon("clock") + article.readMinutes + ' 分钟阅读</span>' +
            '</div>' +
          '</div>' +
        '</header>' +
        '<div class="container article-cover-wrap">' + cover(article, "cover--hero") + '</div>' +
        '<div class="container article-container">' +
          '<div class="article-body">' +
            article.content +
            '<div class="article-disclaimer">' +
              '<span class="article-disclaimer-icon">' + icon("info") + '</span>' +
              '<div><strong>温馨提示</strong><p>本文为健康科普，不能替代专业诊断、治疗或个体化的医疗建议。如果你正经历明显痛苦或安全风险，请查看<a href="#/help">求助资源</a>，或联系当地专业人员。</p></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<section class="section related-section" aria-labelledby="related-title">' +
          '<div class="container">' +
            '<div class="section-head">' +
              '<div><p class="kicker">继续读一点</p><h2 id="related-title">也许你还想看看</h2></div>' +
              '<a class="text-link" href="#/articles">全部文章 ' + icon("arrowRight") + '</a>' +
            '</div>' +
            '<div class="article-grid article-grid--two">' + related.map(articleCard).join("") + '</div>' +
          '</div>' +
        '</section>' +
      '</article>'
    );
  }

  function renderScales() {
    return (
      '<section class="page-hero page-hero--scales">' +
        '<div class="container">' +
          breadcrumbs([{ label: "首页", href: "#/" }, { label: "标准问卷" }]) +
          '<p class="kicker">标准问卷</p>' +
          '<h1>认识常用的<br>心理自评量表。</h1>' +
          '<p class="page-lead">它们是帮助了解自己状态的工具，不是考试，也不是诊断。先知道一个量表能做什么、不能做什么，比急着给自己一个结论更重要。</p>' +
        '</div>' +
      '</section>' +
      '<section class="section section--listing">' +
        '<div class="container">' +
          '<div class="notice-card">' +
            '<span class="notice-card-icon">' + icon("shield") + '</span>' +
            '<div><h2>匿名在线自评已开放：答案不上传、不保存</h2><p>这 4 个量表可以在线作答，提交后只在当前页面即时计算并展示本次结果。请按过去两周的真实感受回答；答案和分数不会被上传或保存，刷新、关闭或离开页面后即消失。结果仅供筛查参考，不构成诊断。</p></div>' +
          '</div>' +
          '<div class="scale-grid">' + SCALES.map(scaleCard).join("") + '</div>' +
          '<div class="scale-bottom-note">' +
            '<span class="scale-bottom-icon">' + icon("heart") + '</span>' +
            '<div><h2>分数不能定义你。</h2><p>如果读完这些介绍，你对自己的状态有些担心，不必急着给自己下结论。可以先读一读科普，或者在需要时联系医生、心理专业人士；如果你正处于危险中，请直接查看求助资源。</p></div>' +
            '<a class="btn btn--ghost" href="#/help">查看求助资源 ' + icon("arrowRight") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function scoreZones(scale, activeRange) {
    const isSeverity = scale.zonesKind === "severity";
    return (
      '<div class="' + (isSeverity ? "severity-chart" : "threshold-zones") + '" role="list" aria-label="' + (isSeverity ? "常用参考分级" : "常用筛查界值") + '">' +
        scale.zones.map(function (zone) {
          const isCurrent = activeRange && zone.range === activeRange;
          return (
            '<div class="score-zone score-zone--' + zone.tone + (isCurrent ? " is-current" : "") + '" role="listitem"' + (isCurrent ? ' aria-current="true"' : "") + '>' +
              '<span class="score-range">' + esc(zone.range) + ' 分</span>' +
              '<span class="score-label">' + esc(zone.label) + '</span>' +
            '</div>'
          );
        }).join("") +
      '</div>'
    );
  }

  function getMaxScore(scale) {
    const maxOption = scale.options.reduce(function (max, option) {
      return Math.max(max, option.value);
    }, 0);
    return maxOption * scale.questions.length;
  }

  function getZoneForScore(scale, score) {
    const matched = scale.zones.find(function (zone) {
      const parts = zone.range.split(/[–-]/).map(function (part) { return Number(part.trim()); });
      return parts.length === 2 && score >= parts[0] && score <= parts[1];
    });
    return matched || scale.zones[scale.zones.length - 1];
  }

  function resultInterpretation(scale, zone) {
    const label = zone.label;
    if (scale.zonesKind === "threshold") {
      const isBrief = scale.slug === "phq-2" || scale.slug === "gad-2";
      const fullCode = scale.slug === "phq-2" ? "PHQ-9" : "GAD-7";
      const isPositive = Number(zone.range.split(/[–-]/)[0].trim()) >= 3;
      if (isBrief && isPositive) {
        return [
          "你的总分达到常用筛查界值（3 分），提示可能需要进一步评估。",
          scale.code + " 只覆盖两条核心症状，不能判断严重程度。你可以继续完成 " + fullCode + "，或直接联系医生或心理专业人士；如果对此感到担心，也可以先查看求助资源。"
        ];
      }
      if (isBrief) {
        return [
          "你的总分低于常用筛查界值（3 分）。这不代表“完全没有困扰”。",
          "如果你持续感到痛苦，或学习、工作和关系受到影响，仍可以向医生或心理专业人士求助。"
        ];
      }
      return [
        "你的总分是 " + zone.range + " 分。",
        zone.label + "提示需要结合完整量表和专业评估进一步了解。"
      ];
    }

    const phqCopy = {
      "无或极轻": [
        "你的总分处于常用的“无或极轻”范围。这表示过去两周你报告的相关症状较少。",
        "分数只是筛查参考；如果你仍然感到明显痛苦，或生活受到影响，也可以向专业人员求助。"
      ],
      "轻度": [
        "你的总分处于常用的“轻度”范围。过去两周你可能已经受到一些抑郁相关症状的困扰。",
        "可以先关注休息、日常节律和可信任的支持；如果这些感受持续、加重或影响生活，建议与医生或心理专业人士聊聊。"
      ],
      "中度": [
        "你的总分处于常用的“中度”范围。这提示过去两周你可能承受了较明显的抑郁相关症状。",
        "建议尽快联系医生或心理专业人士做进一步评估；如果情况恶化或你感到难以应对，请及时求助。"
      ],
      "中重度": [
        "你的总分处于常用的“中重度”范围。这提示过去两周你可能承受了较重的抑郁相关症状。",
        "请尽快联系医生或心理专业人士做进一步评估。如果你感到无法保证自己的安全，请立刻联系当地急救服务或危机热线。"
      ],
      "重度": [
        "你的总分处于常用的“重度”范围。这提示过去两周你可能承受了很重的抑郁相关症状。",
        "请尽快联系医生或心理专业人士做进一步评估。如果你感到无法保证自己的安全，请立刻联系当地急救服务或危机热线。"
      ]
    };

    const gadCopy = {
      "无或极轻": [
        "你的总分处于常用的“无或极轻”范围。这表示过去两周你报告的焦虑相关症状较少。",
        "分数只是筛查参考；如果你仍然感到明显痛苦，或生活受到影响，也可以向专业人员求助。"
      ],
      "轻度": [
        "你的总分处于常用的“轻度”范围。过去两周你可能已经受到一些焦虑相关症状的困扰。",
        "可以先关注休息、规律作息、减少反复搜索令人不安的信息，并尝试缓慢呼吸等放松方式；如果焦虑持续或影响生活，建议咨询专业人员。"
      ],
      "中度": [
        "你的总分处于常用的“中度”范围。这提示过去两周你可能承受了较明显的焦虑相关症状。",
        "建议尽快联系医生或心理专业人士做进一步评估；如果出现频繁的惊恐发作或你感到难以应对，请及时求助。"
      ],
      "重度": [
        "你的总分处于常用的“重度”范围。这提示过去两周你可能承受了较重的焦虑相关症状。",
        "请尽快联系医生或心理专业人士做进一步评估。如果你出现伤害自己的想法，或感到无法保证自己的安全，请立刻联系当地急救服务或危机热线。"
      ]
    };
    const dictionary = scale.slug === "gad-7" ? gadCopy : phqCopy;
    return dictionary[label] || [
      "你的总分是 " + zone.range + " 分，落在常用的“" + label + "”参考范围。",
      "结果只供筛查参考，不构成诊断；如有需要，请向专业人员求助。"
    ];
  }

  function riskCardHtml() {
    return (
      '<section class="risk-card" aria-labelledby="risk-title">' +
        '<span class="risk-icon">' + icon("heart") + '</span>' +
        '<div>' +
          '<p class="kicker">请优先照顾自己的安全</p>' +
          '<h2 id="risk-title" tabindex="-1">你刚才的回答，值得被认真对待。</h2>' +
          '<p>你提到最近两周可能有过伤害自己的想法。谢谢你愿意如实回答。请不要独自承受：现在就联系一位可信任的人陪着你，并联系当地的危机支持或急救服务。</p>' +
          '<p>如果你正处于立即危险中，请立刻拨打当地急救电话或前往最近的急诊室。</p>' +
          '<a class="btn btn--primary" href="#/help">查看24小时求助热线 ' + icon("arrowRight") + '</a>' +
        '</div>' +
      '</section>'
    );
  }

  function renderAssessmentResult(scale, result) {
    const zone = result.zone;
    const paragraphs = resultInterpretation(scale, zone);
    const isBrief = scale.slug === "phq-2" || scale.slug === "gad-2";
    const fullCode = scale.slug === "phq-2" ? "PHQ-9" : "GAD-7";
    const fullSlug = scale.slug === "phq-2" ? "phq-9" : "gad-7";
    const isHigh = Number(zone.range.split(/[–-]/)[0].trim()) >= 10;
    let primaryAction = "";
    if (result.risk) {
      primaryAction = '<a class="btn btn--primary" href="#/help">查看求助热线 ' + icon("arrowRight") + '</a>';
    } else if (isBrief && !zone.range.startsWith("0")) {
      primaryAction = '<a class="btn btn--primary" href="#/assess/' + fullSlug + '">继续做 ' + fullCode + ' ' + icon("arrowRight") + '</a>';
    } else if (isHigh) {
      primaryAction = '<a class="btn btn--primary" href="#/help">查看求助资源 ' + icon("arrowRight") + '</a>';
    } else {
      primaryAction = '<a class="btn btn--primary" href="#/articles/when-to-seek-help">什么时候该寻求专业帮助 ' + icon("arrowRight") + '</a>';
    }

    return (
      '<section class="assess-hero assess-hero--result">' +
        '<div class="container">' +
          breadcrumbs([{ label: "首页", href: "#/" }, { label: "标准问卷", href: "#/scales" }, { label: scale.code, href: "#/scales/" + scale.slug }, { label: "本次结果" }]) +
          '<div class="result-header">' +
            '<span class="pill pill--' + scale.tone + '">本次结果 · 未保存</span>' +
            '<h1 id="result-title" tabindex="-1">' + esc(scale.code) + ' 自评结果</h1>' +
            '<p class="page-lead">这是根据你刚才的回答，在浏览器里即时计算出的结果。它只显示在本次页面上，没有被上传或保存。</p>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<section class="section result-section">' +
        '<div class="container result-layout">' +
          (result.risk ? riskCardHtml() : "") +
          '<article class="result-card">' +
            '<div class="result-top">' +
              '<div class="result-score" aria-label="本次总分 ' + result.score + ' 分，满分 ' + result.maxScore + ' 分"><strong>' + result.score + '</strong><span>总分 / ' + result.maxScore + '</span></div>' +
              '<div class="result-top-copy">' +
                '<p class="kicker">本次总分</p>' +
                '<h2>常用参考范围：' + esc(zone.label) + '</h2>' +
                '<p>你的本次总分是 ' + result.score + ' 分（满分 ' + result.maxScore + ' 分）。</p>' +
              '</div>' +
            '</div>' +
            scoreZones(scale, zone.range) +
            '<div class="result-interpretation">' + paragraphs.map(function (paragraph) { return '<p>' + esc(paragraph) + '</p>'; }).join("") + '</div>' +
            '<div class="result-note">' + icon("info") + '<p>分数只是此刻的一个切面，不等于诊断，也不能定义你是谁。若你感到明显痛苦，即使分数不高，也可以向专业人员求助。</p></div>' +
            '<div class="result-actions">' + primaryAction + '<button class="btn btn--ghost" type="button" id="restartAssessment">重新填写</button></div>' +
            '<div class="result-privacy-note">' + icon("shield") + '<span>本次答案和结果没有上传、没有保存，也没有写入浏览器存储。刷新、关闭或离开后不再保留；如想留作就医沟通，请自行截图或记下分数。</span></div>' +
            '<div class="result-next"><a class="text-link" href="#/scales/' + esc(scale.slug) + '">返回 ' + esc(scale.code) + ' 说明</a><a class="text-link" href="#/scales">全部量表 ' + icon("arrowRight") + '</a></div>' +
          '</article>' +
        '</div>' +
      '</section>'
    );
  }

  function initAssessment(scale) {
    const form = document.getElementById("assessForm");
    if (!form) return;
    const total = scale.questions.length;
    const answers = new Array(total).fill(null);
    const progress = document.getElementById("assessProgress");
    const progressText = document.getElementById("assessProgressText");
    const errorBox = document.getElementById("assessError");
    const questionCards = Array.prototype.slice.call(form.querySelectorAll(".question-card"));

    function answeredCount() {
      return answers.filter(function (value) { return value !== null; }).length;
    }

    function updateProgress() {
      const count = answeredCount();
      if (progress) progress.value = count;
      if (progressText) progressText.textContent = "已完成 " + count + " / " + total;
    }

    function clearQuestionError(index) {
      const card = questionCards[index];
      if (!card) return;
      card.classList.remove("is-missing");
      const fieldset = card.querySelector("fieldset");
      if (fieldset) fieldset.removeAttribute("aria-invalid");
    }

    form.addEventListener("change", function (event) {
      const input = event.target.closest ? event.target.closest('input[type="radio"]') : null;
      if (!input || !form.contains(input)) return;
      const index = Number(input.name.slice(1));
      if (!Number.isInteger(index) || index < 0 || index >= total) return;
      answers[index] = Number(input.value);
      clearQuestionError(index);
      updateProgress();
      if (answeredCount() === total && errorBox) {
        errorBox.hidden = true;
        errorBox.textContent = "";
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const missing = [];
      answers.forEach(function (value, index) {
        if (value === null) missing.push(index);
      });
      questionCards.forEach(function (card, index) {
        const isMissing = missing.indexOf(index) !== -1;
        card.classList.toggle("is-missing", isMissing);
        const fieldset = card.querySelector("fieldset");
        if (fieldset) {
          if (isMissing) fieldset.setAttribute("aria-invalid", "true");
          else fieldset.removeAttribute("aria-invalid");
        }
      });
      if (missing.length) {
        if (errorBox) {
          errorBox.hidden = false;
          errorBox.textContent = "还有第 " + missing.map(function (index) { return index + 1; }).join("、") + " 题没有回答，请完成后再查看结果。";
          errorBox.scrollIntoView({ block: "center" });
        }
        const firstMissing = form.querySelector('input[name="q' + missing[0] + '"]');
        if (firstMissing) firstMissing.focus({ preventScroll: true });
        return;
      }

      const score = answers.reduce(function (sum, value) { return sum + value; }, 0);
      const zone = getZoneForScore(scale, score);
      const risk = typeof scale.riskItemIndex === "number" && answers[scale.riskItemIndex] > 0;
      const result = { score: score, zone: zone, risk: risk, maxScore: getMaxScore(scale) };
      answers.length = 0;
      showAssessmentResult(scale, result);
    });

    const resetButton = document.getElementById("resetAssessment");
    if (resetButton) {
      resetButton.addEventListener("click", function () {
        form.reset();
        answers.fill(null);
        questionCards.forEach(function (card, index) { clearQuestionError(index); });
        if (errorBox) {
          errorBox.hidden = true;
          errorBox.textContent = "";
        }
        updateProgress();
        const firstInput = form.querySelector('input[type="radio"]');
        if (firstInput) firstInput.focus();
      });
    }
  }

  function showAssessmentResult(scale, result) {
    app.innerHTML = renderAssessmentResult(scale, result);
    document.title = scale.code + " 自评结果｜心晴";
    setMetaDescription("本次匿名自评结果，仅在当前页面显示，不上传、不保存。");
    window.scrollTo(0, 0);
    const focusTarget = result.risk ? document.getElementById("risk-title") : document.getElementById("result-title");
    if (focusTarget) focusTarget.focus({ preventScroll: true });
    announcer.textContent = result.risk
      ? "本次自评结果已生成，未保存。请优先查看安全提示。"
      : "本次自评结果已生成，没有保存。";
    const restartButton = document.getElementById("restartAssessment");
    if (restartButton) {
      restartButton.addEventListener("click", function () {
        render(false);
      });
    }
  }

  function renderAssessment(slug) {
    const scale = scaleBySlug.get(slug);
    if (!scale) return renderNotFound();
    const total = scale.questions.length;
    return (
      '<section class="assess-hero">' +
        '<div class="container">' +
          breadcrumbs([{ label: "首页", href: "#/" }, { label: "标准问卷", href: "#/scales" }, { label: scale.code, href: "#/scales/" + scale.slug }, { label: "匿名自评" }]) +
          '<div class="assess-hero-grid">' +
            '<div class="assess-hero-copy">' +
              '<div class="scale-header-tags"><span class="pill pill--' + scale.tone + '">匿名自评</span><span class="pill pill--plain">' + esc(scale.category) + '</span></div>' +
              '<h1>' + esc(scale.name) + ' <span class="assess-hero-code">' + esc(scale.code) + '</span></h1>' +
              '<p class="page-lead">请根据' + esc(scale.recall) + '的实际感受作答。这里没有“对错”，也不必挑看起来更好的答案。</p>' +
              '<ul class="assess-meta">' +
                '<li>' + icon("list") + scale.questions.length + ' 个条目</li>' +
                '<li>' + icon("clock") + esc(scale.time) + '</li>' +
                '<li>' + icon("calendar") + esc(scale.recall) + '</li>' +
              '</ul>' +
            '</div>' +
            '<div class="assess-privacy-card">' +
              '<span class="assess-privacy-icon">' + icon("shield") + '</span>' +
              '<div><strong>这页不会上传或保存你的答案</strong><p>所有作答只在当前页面里计算。刷新、关闭或离开后，答案和结果都会消失；没有账号，也没有历史记录。</p></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<section class="section assess-section">' +
        '<div class="container assess-layout">' +
          '<div class="assess-main">' +
            '<form id="assessForm" class="assess-form" novalidate autocomplete="off">' +
              '<div class="assess-progress-row">' +
                '<span id="assessProgressText" aria-live="polite">已完成 0 / ' + total + '</span>' +
                '<progress id="assessProgress" max="' + total + '" value="0" aria-label="答题进度">0 / ' + total + '</progress>' +
              '</div>' +
              '<p class="assess-prompt">' + esc(scale.prompt) + '</p>' +
              '<ol class="question-list">' +
                scale.questions.map(function (question, index) {
                  return (
                    '<li class="question-card" id="question-' + index + '" data-question="' + index + '">' +
                      '<fieldset>' +
                        '<legend class="question-legend"><span class="question-number" aria-hidden="true">' + (index + 1) + '</span><span class="question-text">' + esc(question) + '</span></legend>' +
                        '<div class="option-grid">' +
                          scale.options.map(function (option) {
                            return (
                              '<label class="option">' +
                                '<input type="radio" name="q' + index + '" value="' + option.value + '">' +
                                '<span class="option-content">' + esc(option.label) + '</span>' +
                              '</label>'
                            );
                          }).join("") +
                        '</div>' +
                      '</fieldset>' +
                    '</li>'
                  );
                }).join("") +
              '</ol>' +
              '<div class="form-error" id="assessError" role="alert" hidden></div>' +
              '<div class="assess-actions">' +
                '<button class="btn btn--primary" type="submit">查看本次结果 ' + icon("arrowRight") + '</button>' +
                '<button class="btn btn--ghost" type="button" id="resetAssessment">清空重填</button>' +
              '</div>' +
              '<p class="assess-footnote">' + icon("lock") + '结果在你的浏览器里即时计算，本站不会收到你的答案、分数或结果。</p>' +
            '</form>' +
          '</div>' +
          '<aside class="assess-aside" aria-label="作答提示与求助">' +
            '<div class="aside-card">' +
              '<span class="aside-label">作答前请知道</span>' +
              '<ul class="assess-tips">' +
                '<li>' + icon("check") + '<span>按过去两周的实际感受回答。<br>不需要追求“正确”答案。</span></li>' +
                '<li>' + icon("heart") + '<span>如果某道题让你不舒服，可以随时暂停或离开。</span></li>' +
                '<li>' + icon("info") + '<span>结果是筛查参考，不是诊断，也不能说明症状的原因。</span></li>' +
              '</ul>' +
              '<a class="text-link" href="#/scales/' + esc(scale.slug) + '">先读 ' + esc(scale.code) + ' 的完整说明 ' + icon("arrowRight") + '</a>' +
            '</div>' +
            '<div class="aside-card aside-card--help">' +
              '<span class="aside-label">需要立即帮助？</span>' +
              '<h2>如果你或他人正处于危险中</h2>' +
              '<p>请立刻拨打当地急救电话，或前往最近的急诊室。</p>' +
              '<a class="btn btn--soft btn--full" href="#/help">查看求助资源 ' + icon("arrowRight") + '</a>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</section>'
    );
  }

  function renderScale(slug) {
    const scale = scaleBySlug.get(slug);
    if (!scale) return renderNotFound();
    const next = SCALES.filter(function (item) { return item.slug !== scale.slug; }).slice(0, 3);

    return (
      '<div class="container">' +
        '<div class="scale-crumbs">' +
          breadcrumbs([{ label: "首页", href: "#/" }, { label: "标准问卷", href: "#/scales" }, { label: scale.code }]) +
        '</div>' +
      '</div>' +
      '<header class="scale-detail-header">' +
        '<div class="container scale-header-grid">' +
          '<div class="scale-symbol scale-symbol--' + scale.tone + '" aria-hidden="true">' +
            '<span class="scale-symbol-code">' + esc(scale.code) + '</span>' +
            '<span class="scale-symbol-icon">' + icon(scale.coverIcon) + '</span>' +
            '<span class="scale-symbol-ring"></span>' +
          '</div>' +
          '<div class="scale-header-copy">' +
            '<div class="scale-header-tags"><span class="pill pill--' + scale.tone + '">' + esc(scale.category) + '</span><span class="pill pill--plain">' + esc(scale.kind) + '</span></div>' +
            '<h1>' + esc(scale.name) + '</h1>' +
            '<p class="scale-fullname-large">' + esc(scale.fullName) + '</p>' +
            '<p class="scale-deck">' + esc(scale.summary) + '</p>' +
            '<dl class="scale-facts">' +
              '<div><dt>条目数量</dt><dd>' + scale.items + ' 个</dd></div>' +
              '<div><dt>大约用时</dt><dd>' + esc(scale.time.replace("约 ", "")) + '</dd></div>' +
              '<div><dt>回忆时间</dt><dd>' + esc(scale.recall) + '</dd></div>' +
              '<div><dt>适用对象</dt><dd>' + esc(scale.audience) + '</dd></div>' +
            '</dl>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<div class="container scale-detail-layout">' +
        '<div class="scale-detail-main">' +
          '<div class="notice-inline notice-inline--ready">' +
            '<span class="notice-inline-icon">' + icon("shield") + '</span>' +
            '<div><strong>匿名在线自评已开放</strong><p>答案只在这个页面里处理，不上传、不保存；刷新或关闭后，本次答案和结果都会消失。结果仅供筛查参考，不构成诊断。</p></div>' +
            '<a class="btn btn--primary notice-inline-action" href="#/assess/' + esc(scale.slug) + '">开始自评 ' + icon("arrowRight") + '</a>' +
          '</div>' +
          '<section class="detail-block" aria-labelledby="what-title">' +
            '<p class="kicker">01 / 认识它</p>' +
            '<h2 id="what-title">这个量表是什么？</h2>' +
            scale.intro.map(function (paragraph) { return '<p>' + paragraph + '</p>'; }).join("") +
          '</section>' +
          '<section class="detail-block" aria-labelledby="can-title">' +
            '<p class="kicker">02 / 它的边界</p>' +
            '<h2 id="can-title">它能做什么，不能做什么？</h2>' +
            '<div class="strengths-grid">' +
              '<div class="strength-panel strength-panel--yes">' +
                '<h3>' + icon("check") + '适合用来</h3>' +
                '<ul>' + scale.helps.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join("") + '</ul>' +
              '</div>' +
              '<div class="strength-panel strength-panel--no">' +
                '<h3>' + icon("x") + '不能用来</h3>' +
                '<ul>' + scale.limits.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join("") + '</ul>' +
              '</div>' +
            '</div>' +
          '</section>' +
          '<section class="detail-block" aria-labelledby="score-title">' +
            '<p class="kicker">03 / 如何看待分数</p>' +
            '<h2 id="score-title">分数怎么理解？</h2>' +
            scale.scoring.map(function (paragraph) { return '<p>' + paragraph + '</p>'; }).join("") +
            scoreZones(scale) +
            '<p class="scoring-note">' + icon("info") + '<span>' + esc(scale.scoringNote) + '</span></p>' +
          '</section>' +
          '<section class="detail-block" aria-labelledby="tips-title">' +
            '<p class="kicker">04 / 如果要填写</p>' +
            '<h2 id="tips-title">填写前需要知道</h2>' +
            '<ul class="tips-list">' + scale.tips.map(function (item) { return '<li>' + icon("check") + '<span>' + esc(item) + '</span></li>'; }).join("") + '</ul>' +
          '</section>' +
          '<section class="detail-block source-block" aria-labelledby="source-title">' +
            '<p class="kicker">05 / 来源</p>' +
            '<h2 id="source-title">来源与授权</h2>' +
            '<p><strong>原始文献：</strong>' + esc(scale.citation) + '</p>' +
            '<p><strong>开发者：</strong>' + esc(scale.developers) + '</p>' +
            '<p><strong>中文题目：</strong>' + esc(scale.chineseSource.note) + '</p>' +
            '<p>' + esc(scale.source.licenseNote) + '</p>' +
            '<a class="text-link text-link--external" href="' + esc(scale.source.officialUrl) + '" target="_blank" rel="noopener noreferrer">访问 ' + esc(scale.source.organization) + icon("external") + '</a>' +
            '<br><a class="text-link text-link--external" href="' + esc(scale.chineseSource.url) + '" target="_blank" rel="noopener noreferrer">' + esc(scale.chineseSource.label) + '（PDF）' + icon("external") + '</a>' +
            '<p class="source-date">资料核对日期：' + formatDate(SITE.reviewedAt) + '</p>' +
          '</section>' +
        '</div>' +
        '<aside class="scale-aside" aria-label="量表状态与相关阅读">' +
          '<div class="aside-card">' +
            '<span class="aside-label">当前状态</span>' +
            '<div class="status-pill status-pill--ready">' + icon("check") + '匿名自评已开放</div>' +
            '<p>可以在线作答并即时查看本次结果。答案不上传、不保存，结果只作筛查参考，不构成诊断。</p>' +
            '<a class="btn btn--primary btn--full" href="#/assess/' + esc(scale.slug) + '">开始匿名自评 ' + icon("arrowRight") + '</a>' +
            '<a class="aside-help-link" href="#/help">需要帮助？查看求助资源</a>' +
          '</div>' +
          '<div class="aside-card aside-card--small">' +
            '<span class="aside-label">不确定从哪里开始？</span>' +
            '<h2>先了解什么时候该寻求专业帮助。</h2>' +
            '<a class="text-link" href="#/articles/when-to-seek-help">阅读这篇科普 ' + icon("arrowRight") + '</a>' +
          '</div>' +
        '</aside>' +
      '</div>' +
      '<section class="section more-scales-section" aria-labelledby="more-scales-title">' +
        '<div class="container">' +
          '<div class="section-head">' +
            '<div><p class="kicker">再看看</p><h2 id="more-scales-title">其他常用量表</h2></div>' +
            '<a class="text-link" href="#/scales">返回量表目录 ' + icon("arrowRight") + '</a>' +
          '</div>' +
          '<div class="more-scales-grid">' + next.map(function (item) { return scaleMini(item).replace("scale-mini ", "scale-mini scale-mini--light "); }).join("") + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderAbout() {
    return (
      '<section class="page-hero page-hero--about">' +
        '<div class="container">' +
          breadcrumbs([{ label: "首页", href: "#/" }, { label: "关于我们" }]) +
          '<p class="kicker">关于我们</p>' +
          '<h1>让了解自己，<br>成为一件更容易开始的事。</h1>' +
          '<p class="page-lead">心晴是一个面向海外华人的公益性心身健康科普平台。我们整理可靠、易懂的内容，也把常用的心理自评工具集中呈现。</p>' +
        '</div>' +
      '</section>' +

      '<section class="section about-story-section">' +
        '<div class="container about-story-grid">' +
          '<div class="about-story-art">' +
            '<span class="about-story-mark">' + icon("heart") + '</span>' +
            '<p>“我们相信，<br>了解自己的情绪和身体，<br>是照顾自己的第一步。”</p>' +
            '<span class="about-story-sign">心晴 · 小兰姐团队</span>' +
            '<span class="about-story-orbit"></span>' +
          '</div>' +
          '<div class="about-story-copy">' +
            '<p class="kicker">我们为什么做这件事</p>' +
            '<h2>在异乡，找得到一个<br>温和、清楚的入口。</h2>' +
            '<p>在异国生活，语言、文化、学业、工作和家庭责任常常交织在一起。很多时候，我们不知道自己的难受是不是“正常的”，也不知道可以去哪里求助。</p>' +
            '<p>心晴希望成为一个温和、清楚的入口：先听懂自己的感受，再决定下一步。</p>' +
            '<h3>我们是谁</h3>' +
            '<p>心晴由小兰姐发起，团队挂靠于非营利机构，通过微信公众号分享心身健康内容。现在，我们把科普文章和常用的心理自评工具整理到这个网站，方便你慢慢读、慢慢了解。</p>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section band-paper about-values-section">' +
        '<div class="container">' +
          '<div class="section-head">' +
            '<div><p class="kicker">我们坚持的事</p><h2>有依据，也有人说人话。</h2></div>' +
            '<p class="section-side-text">心身健康的信息很多，我们希望自己提供的那一份，是清楚、克制而尊重的。</p>' +
          '</div>' +
          '<div class="values-grid">' +
            '<article class="value-card">' +
              '<span class="value-icon value-icon--peach">' + icon("shield") + '</span>' +
              '<h3>有依据</h3><p>尊重专业证据，写清来源与边界；不夸大效果，不制造恐慌。</p>' +
            '</article>' +
            '<article class="value-card">' +
              '<span class="value-icon value-icon--blue">' + icon("chat") + '</span>' +
              '<h3>听得懂</h3><p>用平实的语言解释心身健康，让知识真正能被用上。</p>' +
            '</article>' +
            '<article class="value-card">' +
              '<span class="value-icon value-icon--lilac">' + icon("heart") + '</span>' +
              '<h3>有温度</h3><p>不评判、不贴标签，尊重每个人不同的节奏和选择。</p>' +
            '</article>' +
            '<article class="value-card">' +
              '<span class="value-icon value-icon--sage">' + icon("compass") + '</span>' +
              '<h3>守边界</h3><p>我们做科普，不替代诊断与治疗；需要时，帮助找到专业支持。</p>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section about-contact-section">' +
        '<div class="container">' +
          '<div class="contact-card">' +
            '<div class="qr-placeholder" role="img" aria-label="微信公众号二维码占位，正式上线前替换为实际二维码">' +
              '<span class="qr-placeholder-icon">' + icon("chat") + '</span>' +
              '<span>公众号二维码<br><small>上线前替换</small></span>' +
            '</div>' +
            '<div class="contact-copy">' +
              '<p class="kicker">保持联系</p>' +
              '<h2>在微信里，继续和我们保持联系。</h2>' +
              '<p>关注微信公众号，阅读最新科普、了解平台的后续进展，也可以通过公众号留言反馈或纠错。</p>' +
              '<p class="contact-placeholder">微信公众号名称：【待补充】</p>' +
            '</div>' +
            '<span class="contact-deco" aria-hidden="true">' + icon("leaf") + '</span>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function hotlineCard(item) {
    const numbers = item.numbers.map(function (number) {
      const isExternal = /^https?:/.test(number.href);
      const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
      return (
        '<li class="hotline-line">' +
          '<a class="hotline-number" href="' + esc(number.href) + '"' + attrs + '>' + esc(number.display) + '</a>' +
          '<span class="hotline-mode">' + esc(number.mode) + '</span>' +
        '</li>'
      );
    }).join("");

    return (
      '<article class="hotline-card hotline-card--' + item.tone + '">' +
        '<div class="hotline-head">' +
          '<div class="hotline-region"><span class="hotline-code">' + esc(item.code) + '</span><h3>' + esc(item.region) + '</h3></div>' +
          '<span class="hotline-hours">' + icon("clock") + esc(item.hours) + '</span>' +
        '</div>' +
        '<ul class="hotline-list">' + numbers + '</ul>' +
        '<p class="hotline-note">' + esc(item.note) + '</p>' +
        '<a class="hotline-site" href="' + esc(item.site) + '" target="_blank" rel="noopener noreferrer">访问官方网站 ' + icon("arrowUpRight") + '</a>' +
      '</article>'
    );
  }

  function renderHelp() {
    return (
      '<section class="page-hero page-hero--help">' +
        '<div class="container">' +
          breadcrumbs([{ label: "首页", href: "#/" }, { label: "需要帮助" }]) +
          '<p class="kicker">帮助与支持</p>' +
          '<h1>需要支持时，<br>可以先联系这些资源。</h1>' +
          '<p class="page-lead">如果你或身边的人正在经历心理痛苦，不必独自承受。下面是部分地区可用的即时支持热线；热线信息可能调整，请以官方页面为准。</p>' +
        '</div>' +
      '</section>' +
      '<section class="section help-section">' +
        '<div class="container">' +
          '<div class="urgent-card">' +
            '<span class="urgent-icon">' + icon("phone") + '</span>' +
            '<div><h2>如果你或他人正处于立即危险中</h2><p>请立刻拨打当地急救电话，或前往最近的急诊室。尽量不要独处，并联系一个可信任的人陪在身边。</p></div>' +
            '<span class="urgent-tag">请优先寻求紧急帮助</span>' +
          '</div>' +
          '<div class="help-list-head">' +
            '<div><p class="kicker">常用地区求助热线</p><h2>找到一个能听你说的地方。</h2></div>' +
            '<p>点击号码可直接拨打；在部分国家，也可以发送短信或使用在线聊天。</p>' +
          '</div>' +
          '<div class="hotline-grid">' + HOTLINES.map(hotlineCard).join("") + '</div>' +
          '<div class="global-directory">' +
            '<span class="global-directory-icon">' + icon("globe") + '</span>' +
            '<div><h3>不在列表中，或想查找其他国家和地区？</h3><p>可以访问国际求助热线目录 Find A Helpline，按地区查找当地可用的支持服务。</p></div>' +
            '<a class="btn btn--ghost" href="https://findahelpline.com/" target="_blank" rel="noopener noreferrer">Find A Helpline ' + icon("external") + '</a>' +
          '</div>' +
          '<div class="help-read-grid">' +
            '<a class="help-read-card" href="#/articles/when-to-seek-help">' +
              '<span class="help-read-icon">' + icon("compass") + '</span>' +
              '<div><span class="help-read-label">不确定要不要找专业人士？</span><h3>什么时候该寻求专业帮助？</h3></div>' +
              icon("arrowRight") +
            '</a>' +
            '<a class="help-read-card" href="#/articles/support-a-friend">' +
              '<span class="help-read-icon">' + icon("chat") + '</span>' +
              '<div><span class="help-read-label">想帮助身边的人？</span><h3>怎样陪伴一个情绪低落的朋友？</h3></div>' +
              icon("arrowRight") +
            '</a>' +
          '</div>' +
          '<p class="help-footnote">' + icon("info") + '<span>热线号码、服务时间和语言支持可能变化。以上信息核对日期为 ' + formatDate(SITE.reviewedAt) + '，请以各机构官网为准。本站不是紧急救援服务，也无法通过网站实时接收求助信息。</span></p>' +
        '</div>' +
      '</section>'
    );
  }

  function legalShell(kicker, title, lead, content) {
    return (
      '<section class="legal-header">' +
        '<div class="container container--narrow">' +
          breadcrumbs([{ label: "首页", href: "#/" }, { label: title }]) +
          '<p class="kicker">' + kicker + '</p>' +
          '<h1>' + title + '</h1>' +
          '<p class="page-lead">' + lead + '</p>' +
        '</div>' +
      '</section>' +
      '<section class="section legal-section">' +
        '<div class="container container--narrow">' +
          '<div class="legal-body">' + content + '</div>' +
          '<p class="legal-updated">最后更新：' + formatDate(SITE.reviewedAt) + '</p>' +
        '</div>' +
      '</section>'
    );
  }

  function renderDisclaimer() {
    const content =
      '<p>感谢你访问心晴。为了让你更安心地使用本站，请了解以下说明。</p>' +
      '<h2>一、本站提供什么</h2>' +
      '<p>心晴是一个面向海外华人的公益性心身健康科普平台。我们提供健康科普文章、心理自评量表的介绍与匿名在线自评，以及求助资源的导航。本站不是医疗机构，也不提供医疗服务。</p>' +
      '<h2>二、科普内容不构成医疗建议</h2>' +
      '<p>本站的文章和量表介绍仅用于健康教育与信息参考，不能替代医生、心理治疗师、精神科医生或其他合格专业人员的面诊、诊断、治疗和个体化建议。任何有关健康状况的决定，请结合自身情况咨询合适的专业人士。</p>' +
      '<h2>三、量表与在线自评的边界</h2>' +
      '<p>标准化自评量表是筛查和了解症状的工具，不是诊断工具。分数会受到近期压力、身体状况、睡眠、理解方式等多种因素影响。本站的在线自评根据你选择的答案在浏览器中即时计分，答案和结果不上传、不保存；结果只用于健康教育与自我了解，不能作为诊断依据，也不能替代专业评估或治疗建议。请勿仅凭结果自行诊断、停药或调整治疗方案。</p>' +
      '<h2>四、紧急情况</h2>' +
      '<p>如果你出现伤害自己或他人的念头，或正处于立即危险中，请立刻拨打当地急救电话或前往最近的急诊室。也可以查看我们的<a href="#/help">求助资源页</a>，联系当地的危机支持服务。本站无法实时接收或回应求助信息。</p>' +
      '<h2>五、外部链接与第三方服务</h2>' +
      '<p>本站可能链接到其他机构运营的网站、热线或服务。这些内容由第三方独立提供，适用其自身的政策与条款。我们会在上线前核对链接，但无法对其后续的变化作出保证。</p>' +
      '<h2>六、内容更新与联系</h2>' +
      '<p>我们会定期检查并更新内容。如果你发现信息有误、表述不准确或链接失效，欢迎通过微信公众号联系我们反馈。正式上线前，本页运营主体与联系渠道信息将以实际信息补充。</p>';
    return legalShell("免责声明", "免责声明", "请花一分钟了解本站能做什么、不能做什么。", content);
  }

  function renderPrivacy() {
    const content =
      '<p>我们重视你的隐私。这份说明解释“心晴”网站如何处理与访问相关的信息，以及在线自评功能如何保护你的答案。</p>' +
      '<h2>一、匿名在线自评：不上传、不保存</h2>' +
      '<p>本站提供匿名在线自评。你选择的答案只在当前页面中由浏览器即时计算，不会发送到我们的服务器，也不会写入 Cookie、localStorage、sessionStorage 或其他浏览器存储。我们不会保存你的原始答案、总分、结果、填写时间，也不会把答卷与 IP 地址或其他标识关联起来。本站没有账号系统，不提供个人历史记录。刷新、关闭或离开页面后，本次作答和结果不再保留。</p>' +
      '<h2>二、其他个人信息</h2>' +
      '<p>本站不要求你注册、登录，不提供评论、留言或联系表单，也不要求你填写姓名、邮箱、电话、微信号、位置或健康信息。除了你主动通过微信公众号等站外渠道联系我们之外，我们不会通过网站主动收集可识别你身份的个人信息。</p>' +
      '<h2>三、网站运行产生的技术信息</h2>' +
      '<p>本站是托管在 GitHub Pages 上的静态网站。你访问时，GitHub 可能按其隐私声明处理为提供、保护和运营服务所需的技术信息，例如 IP 地址、设备与浏览器类型、访问时间及所请求的页面，并可能设置维持服务安全所必需的 Cookie。这些技术信息不会与你的自评答案合并，因为答案根本没有离开你的浏览器。我们未添加任何第三方统计、广告或追踪脚本，也不会把这些信息用于推断你的健康状况。实际处理以<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">GitHub 隐私声明</a>为准。</p>' +
      '<h2>四、第三方链接</h2>' +
      '<p>求助资源页可能链接到第三方网站或热线。这些服务由相应机构独立运营，适用其自身的隐私政策，我们不控制其信息处理行为。</p>' +
      '<h2>五、我们不会做的事</h2>' +
      '<p>我们不会上传或保存你的自评答案和分数，不向第三方出售或出租你的个人信息，也不会根据你的自评结果进行广告推送或用户画像。本站不面向儿童定向收集信息。</p>' +
      '<h2>六、未来功能的变更</h2>' +
      '<p>如果未来增加用户账号、保存自评历史、问卷提交或其他需要处理个人信息的功能，我们会在上线前更新本说明，明确告知收集哪些信息、为什么收集、保存多久、谁能访问以及如何删除，并在适用法律要求时取得你的同意。</p>' +
      '<h2>七、联系与更新</h2>' +
      '<p><strong>运营主体：</strong><span class="placeholder">【待填写：建议为实际运营的非营利机构】</span></p>' +
      '<p><strong>联系渠道：</strong><span class="placeholder">【待填写：微信公众号名称及反馈方式】</span></p>' +
      '<p>本说明最后更新于 ' + formatDate(SITE.reviewedAt) + '。正式对外发布前，将结合运营主体、GitHub Pages 实际配置及目标用户所在地区的法律要求进行复核。</p>';
    return legalShell("隐私说明", "隐私说明", "匿名自评的答案不上传、不保存；本站也不要求你注册账号。", content);
  }

  function renderNotFound() {
    return (
      '<section class="not-found">' +
        '<div class="container container--narrow">' +
          '<p class="kicker">404</p>' +
          '<h1>这一页暂时找不到了。</h1>' +
          '<p class="page-lead">可能是链接有误，或者内容已经移动。你可以回到首页，或者继续看看科普文章。</p>' +
          '<div class="hero-actions">' +
            '<a class="btn btn--primary" href="#/">回到首页 ' + icon("arrowRight") + '</a>' +
            '<a class="btn btn--ghost" href="#/articles">浏览科普文章</a>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function parseRoute() {
    let raw = location.hash ? location.hash.slice(1) : "/";
    if (!raw.startsWith("/")) raw = "/" + raw;
    const split = raw.split("?");
    const pathPart = split[0] || "/";
    const query = new URLSearchParams(split[1] || "");
    let segments = [];
    try {
      segments = pathPart.split("/").filter(Boolean).map(decodeURIComponent);
    } catch (error) {
      segments = ["__invalid__"];
    }
    return { segments: segments, query: query };
  }

  function closeMobileMenu() {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "打开导航菜单");
  }

  let navSequence = 0;

  function updateNav(section) {
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      if (link.getAttribute("data-nav") === section) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("is-active");
        link.removeAttribute("aria-current");
      }
    });
    const helpCta = document.querySelector(".help-cta");
    if (section === "help") {
      helpCta.classList.add("is-active");
      helpCta.setAttribute("aria-current", "page");
    } else {
      helpCta.classList.remove("is-active");
      helpCta.removeAttribute("aria-current");
    }
  }

  function setMetaDescription(text) {
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", text);
  }

  function render(initial) {
    const route = parseRoute();
    const segments = route.segments;
    const first = segments[0] || "";
    let html = "";
    let pageTitle = "";
    let description = SITE.description;
    let navSection = "";
    let heading = "";
    let assessmentSlug = null;

    if (!first) {
      html = renderHome();
      pageTitle = "心晴｜海外华人的心身健康科普站";
      navSection = "home";
      heading = "首页";
    } else if (first === "articles") {
      navSection = "articles";
      if (segments.length === 1) {
        html = renderArticles(route.query);
        const active = categoryBySlug.get(route.query.get("category"));
        pageTitle = (active ? active.name + " · " : "") + "科普文章｜心晴";
        description = "心晴科普文章：用平实的语言分享情绪、焦虑、睡眠、压力与求助相关的健康知识。";
        heading = "科普文章";
      } else if (segments.length === 2 && articleBySlug.has(segments[1])) {
        const article = articleBySlug.get(segments[1]);
        html = renderArticle(segments[1]);
        pageTitle = article.title + "｜心晴";
        description = article.excerpt;
        heading = article.title;
      } else {
        html = renderNotFound();
        pageTitle = "页面未找到｜心晴";
        heading = "页面未找到";
      }
    } else if (first === "scales") {
      navSection = "scales";
      if (segments.length === 1) {
        html = renderScales();
        pageTitle = "标准问卷｜心晴";
        description = "认识 PHQ-9、GAD-7 等常用心理自评筛查工具：了解用途、分数含义与边界。";
        heading = "标准问卷";
      } else if (segments.length === 2 && scaleBySlug.has(segments[1])) {
        const scale = scaleBySlug.get(segments[1]);
        html = renderScale(segments[1]);
        pageTitle = scale.code + " " + scale.name + "｜心晴";
        description = scale.summary;
        heading = scale.code + " " + scale.name;
      } else {
        html = renderNotFound();
        pageTitle = "页面未找到｜心晴";
        heading = "页面未找到";
      }
    } else if (first === "assess") {
      navSection = "scales";
      if (segments.length === 2 && scaleBySlug.has(segments[1])) {
        const scale = scaleBySlug.get(segments[1]);
        html = renderAssessment(segments[1]);
        pageTitle = scale.code + " " + scale.name + " · 匿名自评｜心晴";
        description = "匿名在线完成" + scale.code + "自评，即时查看本次筛查结果。答案不上传、不保存。";
        heading = scale.code + " 匿名自评";
        assessmentSlug = segments[1];
      } else {
        html = renderNotFound();
        pageTitle = "页面未找到｜心晴";
        heading = "页面未找到";
      }
    } else if (first === "about") {
      html = renderAbout();
      pageTitle = "关于我们｜心晴";
      navSection = "about";
      heading = "关于我们";
    } else if (first === "help") {
      html = renderHelp();
      pageTitle = "需要帮助｜心晴";
      navSection = "help";
      heading = "需要帮助";
    } else if (first === "disclaimer") {
      html = renderDisclaimer();
      pageTitle = "免责声明｜心晴";
      heading = "免责声明";
    } else if (first === "privacy") {
      html = renderPrivacy();
      pageTitle = "隐私说明｜心晴";
      heading = "隐私说明";
    } else {
      html = renderNotFound();
      pageTitle = "页面未找到｜心晴";
      heading = "页面未找到";
    }

    app.innerHTML = html;
    document.title = pageTitle;
    setMetaDescription(description);
    updateNav(navSection);
    closeMobileMenu();
    if (assessmentSlug) initAssessment(scaleBySlug.get(assessmentSlug));

    const sequence = ++navSequence;
    if (!initial) {
      window.scrollTo(0, 0);
      app.focus({ preventScroll: true });
      window.setTimeout(function () {
        if (sequence === navSequence) {
          announcer.textContent = "已打开：" + heading;
        }
      }, 80);
    }
    updateHeaderState();
  }

  function updateHeaderState() {
    if (window.scrollY > 12) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  menuToggle.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "关闭导航菜单" : "打开导航菜单");
  });

  document.addEventListener("click", function (event) {
    if (nav.classList.contains("is-open") && !header.contains(event.target)) {
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMobileMenu();
      menuToggle.focus();
    }
  });

  if (window.matchMedia) {
    const desktopQuery = window.matchMedia("(min-width: 901px)");
    const onBreakpointChange = function (event) {
      if (event.matches) closeMobileMenu();
    };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", onBreakpointChange);
    } else if (desktopQuery.addListener) {
      desktopQuery.addListener(onBreakpointChange);
    }
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  window.addEventListener("hashchange", function () { render(false); });
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) render(false);
  });

  const yearNodes = document.querySelectorAll("[data-year]");
  if (yearNodes.length) {
    const year = String(new Date().getFullYear());
    yearNodes.forEach(function (node) { node.textContent = year; });
  }

  render(true);
})();
