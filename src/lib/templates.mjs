import { site, affiliate, ads, analytics, categories, owner } from "./config.mjs";

// ベースパス付きの内部リンク（例: "/articles/x/" -> "/ouchi-cloud-lab/articles/x/"）
export const withBase = (p = "/") => (site.base || "") + p;
// 絶対URL（canonical / OGP / sitemap / rss 用）
export const absUrl = (p = "/") => site.url + (site.base || "") + p;

const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// ---- アフィリンク生成 -------------------------------------------------
// frontmatter の product.affiliate.amazon などが「ASIN」または「URL」でも動くようにする。
// ref が実在ASIN/URLでない（＝検索結果へのフォールバック）かを判定する。
// リンク先が商品ページなのか検索結果なのかでボタン表記を変え、
// 読者に「どこへ飛ぶか」を正しく伝えるために使う。
export function isAmazonSearchFallback(ref) {
  return !(ref && (/^https?:\/\//.test(ref) || !/^(REPLACE|search$)/i.test(ref)));
}

function amazonUrl(ref, name) {
  // frontmatter に affiliate.amazon の指定がなければ、リンクそのものを作らない。
  // 無料ソフトのように「Amazonで売っていないもの」に検索リンクが付くのを防ぐ。
  if (!ref) return null;
  let url;
  if (ref && /^https?:\/\//.test(ref)) {
    url = ref; // フルURL指定
  } else if (ref && !/^(REPLACE|search$)/i.test(ref)) {
    url = `https://www.amazon.co.jp/dp/${encodeURIComponent(ref)}`; // 実在ASIN
  } else if (name) {
    // amazon: "search"（ASIN未確認）/プレースホルダ時は製品名の検索リンクにフォールバック。
    // 常に有効なリンクになり、誤った商品ページへ飛ぶ事故を防げる。
    url = `https://www.amazon.co.jp/s?k=${encodeURIComponent(name)}`;
  } else {
    return null;
  }
  if (affiliate.amazonTag) {
    const sep = url.includes("?") ? "&" : "?";
    url += `${sep}tag=${affiliate.amazonTag}`;
  }
  return url;
}

// 本文中の商品リンク。Markdown に [商品名](amazon:ASIN) と書くと、
// トラッキングIDと rel（sponsored）を付けた商品ページへのリンクにする。
export function amazonTextLink(text, asin) {
  return `<a href="${esc(amazonUrl(asin))}" rel="${affiliate.rel}" target="_blank">${esc(text)}（Amazon）</a>`;
}

// ---- 結論ボックス（こうぐラボから移植。2026-12-23）----------------------
function findProduct(products = [], ref) {
  if (ref == null || ref === "") return { p: null, rank: null };
  if (typeof ref === "number") {
    const p = products[ref - 1];
    return { p: p || null, rank: p ? ref : null };
  }
  const i = products.findIndex((x) => x.name === ref);
  return i >= 0 ? { p: products[i], rank: i + 1 } : { p: null, rank: null };
}

// 商品へのボタン（記事内の商品カードへのジャンプと、Amazon）
// cards: 本文に商品カード（<!-- PRODUCTS -->）があるか。ない記事では飛び先がないので「詳しく見る」を出さない。
function productButtons(p, rank, { small = false, cards = true } = {}) {
  const out = [];
  const cls = small ? " btn-sm" : "";
  if (rank && cards) out.push(`<a class="btn btn-ghost${cls}" href="#p-${rank}">詳しく見る</a>`);
  const amazon = p ? amazonUrl(p.affiliate?.amazon, p.name) : null;
  if (amazon) {
    const label = isAmazonSearchFallback(p.affiliate?.amazon) ? "Amazonで検索" : "Amazonで見る";
    out.push(`<a class="btn btn-amazon${cls}" href="${esc(amazon)}" rel="${affiliate.rel}" target="_blank">${label}</a>`);
  }
  return out.join("");
}

// ---- 結論ボックス -----------------------------------------------------
// 記事の冒頭に「急ぐ人はこれ」を3行前後で示す。長文を読まなくても選べるように。
//   quickPicks:
//     - label: 迷ったらこれ        # 誰向けか（短く）
//       product: 1                 # products の番号（1始まり）か商品名。省略可
//       name: 表示名               # product を指定しない場合だけ
//       reason: 選ぶ理由を1文で
export function quickPicksBox(picks, products = [], { cards = true } = {}) {
  if (!Array.isArray(picks) || picks.length === 0) return "";
  const rows = picks
    .map((q) => {
      const { p, rank } = findProduct(products, q.product);
      const name = q.name || p?.name || "";
      return `<li class="qp-row">
  <span class="qp-label">${esc(q.label || "")}</span>
  <div class="qp-main">
    <strong class="qp-name">${esc(name)}</strong>
    ${q.reason ? `<span class="qp-reason">${esc(q.reason)}</span>` : ""}
  </div>
  <div class="qp-cta">${productButtons(p, rank, { small: true, cards })}</div>
</li>`;
    })
    .join("\n");
  return `<aside class="quick-picks" aria-label="この記事の結論">
<p class="qp-title">⏱ 先に結論（忙しい人向け）</p>
<ul class="qp-list">
${rows}
</ul>
</aside>`;
}

function rakutenUrl(ref) {
  if (!ref) return null;
  return ref; // 楽天は生成URLをそのまま貼る運用
}

// ---- 広告スロット ----------------------------------------------------
export function adSlot(kind = "inArticle") {
  const slotId = ads.slots[kind];
  if (ads.adsenseClient && slotId) {
    return `
<div class="ad-slot">
  <span class="ad-label">スポンサーリンク</span>
  <ins class="adsbygoogle"
       style="display:block"
       data-ad-client="${esc(ads.adsenseClient)}"
       data-ad-slot="${esc(slotId)}"
       data-ad-format="auto"
       data-full-width-responsive="true"></ins>
  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
</div>`;
  }
  // スロット未設定時は「何も出力しない」。
  // 空の広告枠プレースホルダを並べると、AdSense審査で
  // 「広告のための箱だけが用意された未完成サイト」と見なされ減点される。
  return "";
}

// ---- お問い合わせブロック --------------------------------------------
// 固定ページ内の <!-- CONTACT --> を、設定に応じたフォーム/メール表示に置換。
export function contactBlock() {
  if (owner.contactFormUrl) {
    return `<p><a class="btn" href="${esc(
      owner.contactFormUrl
    )}" target="_blank" rel="noopener">お問い合わせフォームを開く</a></p>`;
  }
  if (owner.contactEmail && !/^REPLACE/i.test(owner.contactEmail)) {
    const e = esc(owner.contactEmail);
    return `<p>メールでのお問い合わせは下記アドレスまでお願いいたします。</p>
<p class="contact-email"><a href="mailto:${e}">${e}</a></p>`;
  }
  return `<p class="empty">現在、お問い合わせ先を準備中です。近日中に公開いたします。</p>`;
}

// ---- 商品カード ------------------------------------------------------
export function productCard(p, rank) {
  const amazon = amazonUrl(p.affiliate?.amazon, p.name);
  const rakuten = rakutenUrl(p.affiliate?.rakuten);
  const stars =
    p.rating != null
      ? `<span class="stars" title="編集部スコア ${p.rating} / 5.0（公開スペック・価格・入手性から編集部が採点した用途適合度の目安です）">${"★".repeat(
          Math.round(p.rating)
        )}${"☆".repeat(5 - Math.round(p.rating))} <b>${p.rating}</b><small class="stars-note">編集部スコア</small></span>`
      : "";
  const pros = (p.pros || [])
    .map((x) => `<li class="pro">${esc(x)}</li>`)
    .join("");
  const cons = (p.cons || [])
    .map((x) => `<li class="con">${esc(x)}</li>`)
    .join("");

  const buttons = [];
  if (amazon) {
    // 検索結果に飛ぶ場合は「Amazonで検索」と正直に表示する。
    const label = isAmazonSearchFallback(p.affiliate?.amazon)
      ? "Amazonで検索"
      : "Amazonで見る";
    buttons.push(
      `<a class="btn btn-amazon" href="${esc(
        amazon
      )}" rel="${affiliate.rel}" target="_blank">${label}</a>`
    );
  }
  if (p.official)
    buttons.push(
      `<a class="btn btn-official" href="${esc(
        p.official
      )}" rel="nofollow noopener" target="_blank">公式サイト</a>`
    );
  if (rakuten)
    buttons.push(
      `<a class="btn btn-rakuten" href="${esc(
        rakuten
      )}" rel="${affiliate.rel}" target="_blank">楽天で見る</a>`
    );
  // 購入リンクがない項目（自作構成など）では、CTA自体を出さない。
  // 「リンク準備中」のような空ボタンは未完成のサイトに見えるため置かない。
  const btnHtml = buttons.join("");

  return `
<div class="product-card" id="p-${rank}">
  <div class="pc-rank">${rank}</div>
  <div class="pc-body">
    <h3 class="pc-name">${esc(p.name)}</h3>
    ${
      stars || p.price
        ? `<div class="pc-meta">${stars}${p.price ? ` <span class="price">${esc(p.price)}</span>` : ""}</div>`
        : ""
    }
    ${
      p.spec
        ? `<p class="pc-spec">${esc(p.spec)}</p>`
        : ""
    }
    <div class="pc-proscons">
      <ul class="proscons-list">${pros}${cons}</ul>
    </div>
    ${btnHtml ? `<div class="pc-cta">${btnHtml}</div>` : ""}
  </div>
</div>`;
}

// ---- 比較表 ----------------------------------------------------------
export function comparisonTable(products, priceCheckedOn = "") {
  if (!products || products.length === 0) return "";
  const rows = products
    .map((p) => {
      const amazon = amazonUrl(p.affiliate?.amazon, p.name);
      const link = amazon
        ? `<a href="${esc(amazon)}" rel="${affiliate.rel}" target="_blank">${
            isAmazonSearchFallback(p.affiliate?.amazon) ? "検索" : "商品ページ"
          }</a>`
        : p.official
        ? `<a href="${esc(
            p.official
          )}" rel="nofollow noopener" target="_blank">公式サイト</a>`
        : "—";
      return `<tr>
  <td class="ct-name">${esc(p.name)}</td>
  <td>${esc(p.price || "—")}</td>
  <td>${p.rating != null ? esc(p.rating) : "—"}</td>
  <td>${esc(p.spec || "—")}</td>
  <td>${link}</td>
</tr>`;
    })
    .join("");
  return `
<div class="table-wrap">
<table class="compare-table">
  <thead><tr><th>製品</th><th>価格目安</th><th>編集部スコア</th><th>主要スペック</th><th>リンク</th></tr></thead>
  <tbody>${rows}</tbody>
</table>
</div>
<p class="table-note">※「編集部スコア」は各メーカーの公開仕様・実売価格・入手性・自宅サーバー用途への適合度をもとに、当サイト編集部が5点満点で採点した<strong>相対的な目安</strong>です。第三者機関による測定値ではありません。${priceCheckedOn ? `価格は<strong>${esc(priceCheckedOn)}</strong>時点の Amazon.co.jp の実売価格の目安で、その後変動します。` : "価格は執筆時点の参考目安で、実売価格とは異なる場合があります。"}購入前にリンク先で必ず現在の価格をご確認ください。</p>`;
}


// ---- 図版（横棒グラフ）----------------------------------------------
// frontmatter の chart: から、記事内に置くオリジナルの図版を組み立てる。
// 自動生成した記事にも必ず図版が1点入るようにするための仕組み。
//   chart:
//     title: グラフの見出し
//     rows: [{ label, value, display, highlight }]
//     caption: 図の下に置く説明文
//     note: 数値の出どころ・前提条件
// SVG の文字は折り返さず、長い商品名や注記が切れるため、HTML の棒で描く。
export function chartFigure(chart) {
  if (!chart || !Array.isArray(chart.rows) || chart.rows.length === 0) return "";
  const rows = chart.rows.filter((r) => r && r.label != null);
  const max = Math.max(...rows.map((r) => Number(r.value) || 0), 0) || 1;
  const items = rows
    .map((r) => {
      // 0以下は棒を出さない。ごく小さい値は見えるように下限をつける。
      const v = Number(r.value) || 0;
      const pct = v > 0 ? Math.max(0.8, Math.round((v / max) * 1000) / 10) : 0;
      const text = r.display != null ? String(r.display) : String(r.value);
      return `<li class="chart-row${r.highlight ? " is-highlight" : ""}"><span class="chart-label">${esc(String(r.label))}</span><span class="chart-value">${esc(text)}</span><span class="chart-track" aria-hidden="true"><span class="chart-bar" style="width:${pct}%"></span></span></li>`;
    })
    .join("\n");
  // 空の行があると Markdown が HTML の途中で打ち切るので、ない項目は行ごと出さない。
  return [
    `<figure class="figure chart">`,
    chart.title ? `<p class="chart-title">${esc(chart.title)}</p>` : "",
    `<ul class="chart-rows">`,
    items,
    `</ul>`,
    chart.note ? `<p class="chart-note">${esc(chart.note)}</p>` : "",
    chart.caption ? `<figcaption>${esc(chart.caption)}</figcaption>` : "",
    `</figure>`,
  ]
    .filter(Boolean)
    .join("\n");
}

// 図版のIDを安定させるための簡易ハッシュ。
function hashString(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}

// ---- ページ全体レイアウト -------------------------------------------
// breadcrumbs: [{ name, path }] … 画面のパンくずと同じ順・同じ名前・同じURLで渡す（BreadcrumbList になる）
// isHome: トップページだけ true（WebSite の構造化データを出す。検索結果のサイト名の手がかり）
export function layout({ title, description, canonical, body, article, breadcrumbs, isHome = false, noindex = false }) {
  const adsenseHead = ads.adsenseClient
    ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(
        ads.adsenseClient
      )}" crossorigin="anonymous"></script>`
    : "";

  // Google Analytics 4（測定タグ）。gaId 未設定なら何も出力しない。
  const analyticsHead = analytics.gaId
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(
        analytics.gaId
      )}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${esc(
        analytics.gaId
      )}');</script>`
    : "";

  const nav = Object.entries(categories)
    .map(
      ([slug, c]) =>
        `<a href="/category/${slug}/">${c.emoji} ${esc(c.label)}</a>`
    )
    .join("");

  // 構造化データ（SEO）。評価・レビュー・価格・FAQ は、実際のレビューがないため出さない。
  const ldList = [];
  if (isHome) {
    ldList.push({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      url: absUrl("/"),
    });
  }
  if (article) {
    ldList.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      ...(site.ogImage ? { image: absUrl(site.ogImage) } : {}),
      datePublished: article.date,
      dateModified: article.updated || article.date,
      author: { "@type": "Organization", name: site.author },
      publisher: { "@type": "Organization", name: site.name },
    });
  }
  if (breadcrumbs && breadcrumbs.length) {
    ldList.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: absUrl(b.path),
      })),
    });
  }
  const jsonLd = ldList
    .map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`)
    .join("\n");

  return `<!doctype html>
<html lang="${site.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description || site.description)}">
${canonical ? `<link rel="canonical" href="${esc(canonical)}">` : ""}
${noindex ? `<meta name="robots" content="noindex">` : ""}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description || site.description)}">
<meta property="og:type" content="${article ? "article" : "website"}">
<meta property="og:site_name" content="${esc(site.name)}">
${canonical ? `<meta property="og:url" content="${esc(canonical)}">` : ""}
${
  site.ogImage
    ? `<meta property="og:image" content="${esc(absUrl(site.ogImage))}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(site.name)}">
<meta name="twitter:card" content="summary_large_image">`
    : ""
}
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="stylesheet" href="/styles.css">
<link rel="alternate" type="application/rss+xml" title="${esc(site.name)}" href="/rss.xml">
${adsenseHead}
${analyticsHead}
${jsonLd}
</head>
<body>
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/">
      <svg class="brand-mark" viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill="#0f1318"/>
        <path d="M5.5 14.5 L16 5.5 L26.5 14.5" fill="none" stroke="#4fd1c5" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="9" y="16.5" width="14" height="4.4" rx="1.3" fill="#4fd1c5"/>
        <rect x="9" y="22.4" width="14" height="4.4" rx="1.3" fill="#63b3ed"/>
        <circle cx="20.3" cy="18.7" r="1" fill="#0f1318"/>
        <circle cx="20.3" cy="24.6" r="1" fill="#0f1318"/>
      </svg>
      <span>${esc(site.name)}</span>
    </a>
    <nav class="main-nav">${nav}<a href="/shindan/">🧭 診断</a><a href="/data/">📊 データ表</a><a href="/sogaku/">🧮 5年の総額</a></nav>
  </div>
</header>
<main class="container">
${body}
</main>
<footer class="site-footer">
  <div class="container">
    <nav class="footer-nav">
      <a href="/about/">運営者情報・編集ポリシー</a>
      <a href="/privacy/">プライバシーポリシー</a>
      <a href="/disclaimer/">免責事項</a>
      <a href="/contact/">お問い合わせ</a>
    </nav>
    <p class="sister-site">
      姉妹サイト:
      <a href="/tools/">🧮 サクッとツール</a>
      — 消費税・電気代・単位換算など、日常の計算をブラウザだけで片づける無料ツール集です。
    </p>
    <p class="disclosure">※当サイトはアフィリエイトプログラム（Amazonアソシエイト）を利用しています。商品リンク経由の購入で当サイトが収益を得る場合があります。Amazonのアソシエイトとして、当サイトは適格販売により収入を得ています。掲載している価格は目安で、その後変動します。最新の価格・在庫は各販売ページでご確認ください。</p>
    <p>&copy; ${new Date().getFullYear()} ${esc(site.name)} — ${esc(site.tagline)}</p>
  </div>
</footer>
</body>
</html>`;
}
