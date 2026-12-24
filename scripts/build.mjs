// =============================================================
//  静的サイトビルド
//  src/content/articles/*.md  ->  dist/**/index.html
//  Markdown記事を追加するだけでサイトが増える設計。
// =============================================================
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { marked } from "marked";
import { site, categories, ads } from "../src/lib/config.mjs";
import {
  layout,
  productCard,
  amazonTextLink,
  comparisonTable,
  adSlot,
  absUrl,
  contactBlock,
  chartFigure,
  quickPicksBox,
} from "../src/lib/templates.mjs";
import { loadEquipment, dataPageBody, sogakuPageBody } from "./tool-pages.mjs";
import { shindanPageBody } from "./shindan.mjs";

// 囲み枠・折りたたみ（:::point / :::warning / :::note / :::check / :::details）。姉妹サイトの templates.mjs と同じ書き方（2026-12-25）。
const CALLOUTS = {
  point: { icon: "💡", title: "ポイント" },
  warning: { icon: "⚠️", title: "注意" },
  note: { icon: "📝", title: "メモ" },
  check: { icon: "✅", title: "確かめること" },
};
const escBlock = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function expandBlocks(md, onProblem = () => {}) {
  const lines = md.split(/\r?\n/);
  const out = [];
  const stack = [];
  let inCode = false;
  for (const line of lines) {
    if (/^```/.test(line)) { inCode = !inCode; out.push(line); continue; }
    if (inCode) { out.push(line); continue; }
    const open = line.match(/^:::\s*(point|warning|note|check|details)\b\s*(.*)$/);
    if (open) {
      const [, kind, rest] = open;
      stack.push(kind);
      if (kind === "details") out.push("", `<details class="more"><summary>${escBlock(rest.trim() || "詳しく見る")}</summary>`, "");
      else { const c = CALLOUTS[kind]; out.push("", `<div class="callout callout-${kind}"><p class="callout-title">${c.icon} ${escBlock(rest.trim() || c.title)}</p>`, ""); }
      continue;
    }
    if (/^:::\s*$/.test(line) && stack.length) { const kind = stack.pop(); out.push("", kind === "details" ? "</details>" : "</div>", ""); continue; }
    out.push(line);
  }
  if (stack.length) onProblem(`::: の閉じ忘れが ${stack.length} 個あります（${stack.join(", ")}）`);
  return out.join("\n");
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const articlesDir = path.join(root, "src", "content", "articles");
const pagesDir = path.join(root, "src", "content", "pages");
const distDir = path.join(root, "dist");
const publicDir = path.join(root, "public");

// ---- ユーティリティ --------------------------------------------------
function rmrf(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
}
function ensure(dir) {
  fs.mkdirSync(dir, { recursive: true });
}
// 内部の絶対リンク（href="/..." src="/...")にベースパスを付与する。
// 外部リンク(http/https)や #アンカーは対象外。
function applyBase(html) {
  const base = site.base || "";
  if (!base) return html;
  return html.replace(/(href|src)="\/(?!\/)/g, `$1="${base}/`);
}
function writePage(relPath, html) {
  const out = path.join(distDir, relPath, "index.html");
  ensure(path.dirname(out));
  fs.writeFileSync(out, applyBase(html), "utf8");
}
function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensure(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}
const fmtDate = (d) =>
  new Date(d).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

// ---- 記事の読み込み --------------------------------------------------
function loadArticles() {
  if (!fs.existsSync(articlesDir)) return [];
  const files = fs.readdirSync(articlesDir).filter((f) => f.endsWith(".md"));
  const articles = files.map((file) => {
    const raw = fs.readFileSync(path.join(articlesDir, file), "utf8");
    // 下書きの末尾の社内メモが残ったまま公開しない（2026-12-25）
    if (/ここから下は社内メモ|<!--\s*社内メモ|社内メモ（公開時に消す）/.test(raw)) throw new Error(`${file}: 「ここから下は社内メモ」が残っています。公開の前に、その行から最後まで消してください。`);
    // 画面に出る所に、社内の言い方やファイル名が残っていたら止める（2026-12-25）。リンク先・コメント・slug は画面に出ないので見ない
    { const seen = raw.replace(/<!--[\s\S]*?-->/g, "").replace(/\]\([^)]*\)/g, "]").replace(/^slug:.*$/m, "");
      const hit = seen.match(/既存記事|当社は(?:公式|確認|未確認)|社内(?:メモ|の言い方|向け)|[A-Za-z0-9_-]+\.md\b/);
      if (hit) throw new Error(`${file}: 画面に出る所に「${hit[0]}」があります（社内の言い方・ファイル名）。読む人向けの言い方に直してください。`); }
    const { data, content } = matter(raw);
    const slug = data.slug || file.replace(/\.md$/, "");
    return { ...data, slug, markdown: content };
  });
  // 新しい順
  articles.sort((a, b) => new Date(b.date) - new Date(a.date));
  return articles;
}

// ---- 固定ページの読み込み（運営者情報・プライバシー・お問い合わせ等）---
function loadPages() {
  if (!fs.existsSync(pagesDir)) return [];
  const files = fs.readdirSync(pagesDir).filter((f) => f.endsWith(".md"));
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(pagesDir, file), "utf8");
    const { data, content } = matter(raw);
    const slug = data.slug || file.replace(/\.md$/, "");
    return { ...data, slug, markdown: content };
  });
}

// ---- 記事本文レンダリング -------------------------------------------
// Markdown中に置いた特殊コメントを部品に置換する:
//   <!-- PRODUCTS -->    -> 商品カード一覧
//   <!-- COMPARE -->     -> 比較表
//   <!-- AD -->          -> 記事内広告
// ビルド中に見つかった品質上の問題の数。1件でもあればビルドを失敗させ、
// 壊れたページや薄い記事が自動デプロイで公開されるのを止める。
let buildProblems = 0;
let knownSlugs = new Set();

// 部品のHTMLから空白だけの行を取り除く。Markdown は空白行で HTML のかたまりを
// 終わりとみなすため、残っていると続きのHTMLが文字のまま表示されてしまう。
const compact = (h) => h.replace(/\n[ \t]*(?=\r?\n)/g, "");

function renderArticleBody(article) {
  let md = article.markdown;

  const cardsHtml = (article.products || [])
    .map((p, i) => compact(productCard(p, i + 1)))
    .join("\n");
  const tableHtml = compact(comparisonTable(article.products, article.priceCheckedOn));

  md = md
    .replace(/<!--\s*PRODUCTS\s*-->/g, `\n<div class="products">${cardsHtml}</div>\n`)
    .replace(/<!--\s*COMPARE\s*-->/g, `\n${tableHtml}\n`)
    .replace(/<!--\s*AD\s*-->/g, `\n${adSlot("inArticle")}\n`)
    .replace(/<!--\s*FIGURE\s*-->/g, `\n${chartFigure(article.chart)}\n`);

  // 結論ボックス（置き場所の指定がなければ本文の先頭）。こうぐラボと同じ処理
  if (article.quickPicks) {
    const cards = /<!--\s*PRODUCTS\s*-->/.test(article.markdown) && (article.products || []).length > 0;
    const box = `\n${compact(quickPicksBox(article.quickPicks, article.products, { cards }))}\n`;
    md = /<!--\s*QUICKPICKS\s*-->/.test(md)
      ? md.replace(/<!--\s*QUICKPICKS\s*-->/g, box)
      : box + "\n" + md;
  }

  // 囲み枠・折りたたみ
  md = expandBlocks(md, (msg) => {
    buildProblems++;
    console.warn(`⚠️  ${article.slug}: ${msg}`);
  });

  // 本文中の商品リンク [商品名](amazon:ASIN)
  md = md.replace(/\[([^\]\n]+)\]\(amazon:([A-Z0-9]{10})\)/g, (m, text, asin) => amazonTextLink(text, asin));
  if (/\]\(amazon:/.test(md)) {
    buildProblems++;
    console.warn(`⚠️  ${article.slug}: [商品名](amazon:ASIN) の書き方が正しくありません（ASIN は英大文字と数字の10桁）。`);
  }

  let html = marked.parse(md);

  // 図版のSVGを横スクロール用のコンテナで包む。
  // スマートフォンの幅に合わせて縮小すると図の中の文字が5px前後になり読めないため、
  // 縮小せずに横スクロールさせる（説明文は折り返したままにしたいのでSVGだけを包む）。
  html = html.replace(
    /(<figure class="figure">\s*)(<svg[\s\S]*?<\/svg>)/g,
    (m, head, svg) => `${head}<div class="figure-scroll">${svg}</div>`
  );

  // Markdownの取りこぼし検出。日本語では「**強調（かっこ）**」のように
  // 閉じ記号の直前が全角句読点だと marked が強調と解釈せず、
  // アスタリスクがそのまま本文に残ってしまう。ビルド時に警告する。
  // タグを外した本文（コードは除く）で探す。リンクなどのタグが間に入っても見落とさない。
  const plainText = html
    .replace(/<(pre|code|script|style)[\s\S]*?<\/\1>/g, "")
    .replace(/<[^>]+>/g, "");
  const leftovers = plainText.match(/.{0,20}\*\*.{0,20}/g);
  if (leftovers) {
    buildProblems++;
    console.warn(
      `⚠️  ${article.slug}: Markdownの強調が変換されていません → ${leftovers.join(" / ")}`
    );
  }

  // 埋め込んだHTML（インラインSVGなど）がエスケープされて本文に出ていないか。
  // ブロック内に空行があると marked がHTMLブロックを打ち切り、
  // 続きがそのままコードとして表示されてしまう（＝図版内は空行禁止）。
  const escaped = html.match(new RegExp("&lt;(svg|g|rect|text|line|path)\\b", "g"));
  if (escaped) {
    buildProblems++;
    console.warn(
      `⚠️  ${article.slug}: 埋め込みHTMLがエスケープされています（${escaped.length}箇所）。図版ブロック内の空行を削除してください。`
    );
  }

  // 商品カードなどの部品のHTMLタグが、文字のまま本文に出ていないか。
  // 記事のコード例に書いたHTMLで止まらないよう、部品のclass名が付いたものだけを見る。
  const escapedTags = html.match(
    /&lt;\w+ class=&quot;(?:pc-|product|btn|stars|price|table-|compare-|ct-|pro&|con&)/g
  );
  if (escapedTags) {
    buildProblems++;
    console.warn(
      `⚠️  ${article.slug}: 部品のHTMLが文字として表示されています（${escapedTags.length}箇所）。部品の中の空白行を確認してください。`
    );
  }

  return html;
}

// 記事1本ごとの最低ラインを確認する。
// 自動生成された記事がそのまま公開されると、
// 薄い記事・図版なしの記事が積み上がってサイト全体の評価を下げるため、
// ここで止めて人が手を入れるきっかけにする。
function checkArticleQuality(article) {
  const md = article.markdown || "";
  // 図版・コードブロックを除いた地の文の分量で判定する。
  const prose = md
    .replace(/<figure[\s\S]*?<\/figure>/g, "")
    .replace(/```[\s\S]*?```/g, "");
  // 比較記事は商品カードの本文が frontmatter 側にあるため、そのぶんも数える。
  const productText = (article.products || [])
    .map((p) => [p.name, p.spec, p.price, ...(p.pros || []), ...(p.cons || [])].join(""))
    .join("");
  const chars = (prose + productText).replace(/\s/g, "").length;

  // 2026-12-24：字数を合わせるための加筆はしない方針に変えたので、止めずに知らせるだけにする。
  if (chars < 2000) {
    console.warn(
      `ℹ️  ${article.slug}: 本文が ${chars} 字です（図版・コード除く）。答えと根拠が足りているか確かめてください。`
    );
  }
  // 2026-12-24：出典の少ない記事と、商品リンクの多い記事を知らせる（止めない）
  const extLinks = (md.match(/\]\((https?:\/\/[^)\s]+)\)/g) || []).filter((l) => !/amazon\.|amzn\.|rakuten\./.test(l)).length;
  if (extLinks <= 2) {
    console.warn(`ℹ️  ${article.slug}: 公式などの外への出典リンクが ${extLinks} 本です（3本以上が目安）。`);
  }
  const withAmazon = (article.products || []).filter((p) => p.affiliate && p.affiliate.amazon).length;
  const productLinks = withAmazon * (/<!--\s*COMPARE\s*-->/.test(md) ? 2 : 1) + (md.match(/\]\(amazon:/g) || []).length;
  if (productLinks > 5) {
    console.warn(`ℹ️  ${article.slug}: 商品リンクが ${productLinks} 本あります（5本までが目安）。`);
  }
  if (!md.includes("<figure") && !article.chart) {
    buildProblems++;
    console.warn(
      `⚠️  ${article.slug}: 図解（<figure>）がありません。オリジナルの図版を最低1点入れてください。`
    );
  }
  if (!/^##\s/m.test(md.split("\n").slice(1).join("\n"))) {
    buildProblems++;
    console.warn(`⚠️  ${article.slug}: 見出し（##）がありません。`);
  }
  // ASINプレースホルダが残ったまま公開しない（人のレビューを必須にする）。
  const hasPlaceholder =
    /REPLACE_ASIN/.test(md) ||
    (article.products || []).some((p) => /REPLACE_ASIN/.test(p.affiliate?.amazon || ""));
  if (hasPlaceholder) {
    buildProblems++;
    console.warn(`⚠️  ${article.slug}: REPLACE_ASIN が残っています。実在するASINに差し替えるか、affiliate.amazon を空にしてください。`);
  }
  // 存在しない記事への内部リンク（404）を公開しない。
  for (const m of md.matchAll(/\]\((\/[^)\s#]*)\)/g)) {
    const href = m[1];
    const am = href.match(/^\/articles\/([^/]+)\/?$/);
    const known =
      (am && knownSlugs.has(am[1])) ||
      /^\/(category\/[^/]+|about|privacy|disclaimer|contact|data|sogaku|shindan)\/?$/.test(href) ||
      href === "/" ||
      href.startsWith("/tools/");
    if (!known) {
      buildProblems++;
      console.warn(`⚠️  ${article.slug}: 存在しないページへの内部リンクがあります: ${href}`);
    }
  }
}

// ---- 各ページ生成 ----------------------------------------------------
function buildArticlePage(article) {
  const cat = categories[article.category];
  const bodyHtml = renderArticleBody(article);
  const canonical = absUrl(`/articles/${article.slug}/`);
  const body = `
<article class="article">
  <nav class="breadcrumb"><a href="/">ホーム</a> › ${
    cat ? `<a href="/category/${article.category}/">${cat.label}</a> › ` : ""
  }<span>${article.title}</span></nav>
  <header class="article-head">
    <div class="badges">
      ${cat ? `<span class="badge">${cat.emoji} ${cat.label}</span>` : ""}
      <span class="date">公開: ${fmtDate(article.date)}</span>
      ${
        article.updated && article.updated !== article.date
          ? `<span class="date">更新: ${fmtDate(article.updated)}</span>`
          : ""
      }
    </div>
    <h1>${article.title}</h1>
    ${((article.products || []).some((p) => p.affiliate && p.affiliate.amazon) || /\]\(amazon:/.test(article.markdown || "")) ? `<p class="pr-note">【PR】本記事にはアフィリエイト広告（Amazonアソシエイト）が含まれています。</p>` : ""}
  </header>
  <div class="article-body">
    ${bodyHtml}
  </div>
  <div class="article-foot">
    ${adSlot("inArticle")}
  </div>
</article>`;
  writePage(`articles/${article.slug}`, layout({
    title: `${article.title} | ${site.name}`,
    description: article.description,
    canonical,
    body,
    article,
    breadcrumbs: [
      { name: "ホーム", path: "/" },
      ...(cat ? [{ name: cat.label, path: `/category/${article.category}/` }] : []),
      { name: article.title, path: `/articles/${article.slug}/` },
    ],
  }));
}

function articleCard(a) {
  const cat = categories[a.category];
  return `
<a class="card" href="/articles/${a.slug}/">
  <div class="card-body">
    ${cat ? `<span class="badge small">${cat.emoji} ${cat.label}</span>` : ""}
    <h3>${a.title}</h3>
    <p>${a.description || ""}</p>
    <span class="card-date">${fmtDate(a.date)}</span>
  </div>
</a>`;
}

// トップの記事の分け方（読む人の問いごと）。ここにない記事は「そのほか」に出る
const HOME_GROUPS = [
  { q: "NASか、ミニPCか、買わなくてよいか", note: "何をしたいかと、5年でいくらかかるかで決めます。", slugs: ["jitaku-server-nyumon", "home-nas-comparison-2026-synology-qnap-diy", "mini-pc-osusume-2026", "used-business-mini-pc-home-server-guide", "usb-hdd-enclosure-multi-bay-nas-alternative"] },
  { q: "HDDは何TBか、データをどう守るか", note: "容量・HDDの選び方・控えの取り方・停電への備え。", slugs: ["nas-hdd-comparison-wd-red-ironwolf", "nas-backup-3-2-1-rule-guide", "proxmox-backup-server-home-setup", "homelab-ups-osusume-2026"] },
  { q: "どのソフトで使うか", note: "写真・動画・仮想マシンを、何で動かすか。", slugs: ["truenas-unraid-proxmox-comparison-2026", "immich-selfhosted-google-photos-alternative-guide", "jellyfin-vs-plex-comparison"] },
  { q: "家のネットワークと、棚に入るか", note: "有線・無線の速さ、スイッチ、置き場所の寸法。", slugs: ["home-2-5gbe-network-2026", "mini-rack-10inch-home-server-guide"] },
];

function buildHome(articles) {
  const bySlug = new Map(articles.map((a) => [a.slug, a]));
  const used = new Set();
  const groups = HOME_GROUPS.map((g) => ({ ...g, list: g.slugs.map((s) => bySlug.get(s)).filter(Boolean) })).filter((g) => g.list.length);
  groups.forEach((g) => g.list.forEach((a) => used.add(a.slug)));
  const rest = articles.filter((a) => !used.has(a.slug));
  if (rest.length) groups.push({ q: "そのほか", note: "", list: rest });
  const sections = groups.map((g) => `
  <h3 class="home-q">${g.q}</h3>${g.note ? `<p class="home-q-note">${g.note}</p>` : ""}
  <div class="card-grid">${g.list.map(articleCard).join("\n")}</div>`).join("\n");
  const body = `
<section class="hero">
  <h1>${site.tagline}</h1>
  <p>${site.description}</p>
</section>
<section class="tools-entry">
  <h2>まず、何を買うか（買わなくてよいか）を決める</h2>
  <div class="card-grid">
    <a class="card" href="/shindan/"><div class="card-body"><h3>診断：5つの質問で決める</h3><p>何をしたいか・データの量・予算などに答えると、クラウド・外付けHDD・NAS・ミニPCのどれが合うかを出します。</p></div></a>
    <a class="card" href="/data/"><div class="card-body"><h3>機材のデータ表</h3><p>NAS・HDD・ミニPC・スイッチ・UPSの消費電力・騒音・容量などを、メーカーの公式の値と出典つきで並べています。</p></div></a>
    <a class="card" href="/sogaku/"><div class="card-body"><h3>5年間の総額</h3><p>本体・HDD・電気代・クラウドの料金を足して、NAS・ミニPC＋外付けHDD・クラウドを5年で比べます。</p></div></a>
  </div>
</section>
<section class="latest">
  <h2>知りたいことから記事を選ぶ</h2>${sections}
</section>`;
  writePage("", layout({
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    canonical: absUrl("/"),
    body,
    isHome: true,
  }));
}

function buildCategoryPages(articles) {
  for (const [slug, cat] of Object.entries(categories)) {
    const list = articles.filter((a) => a.category === slug);
    const cards = list.length
      ? list.map(articleCard).join("\n")
      : `<p class="empty">このカテゴリの記事はまだありません。</p>`;
    const body = `
<nav class="breadcrumb"><a href="/">ホーム</a> › <span>${cat.label}</span></nav>
<section class="cat-head">
  <h1>${cat.emoji} ${cat.label} の記事</h1>
  ${cat.intro ? cat.intro.split(/\n{2,}/).map((s) => `<p class="cat-intro">${s.trim()}</p>`).join("") : ""}
</section>
<div class="card-grid">${cards}</div>`;
    writePage(`category/${slug}`, layout({
      title: `${cat.label}の比較記事 | ${site.name}`,
      // 紹介文（intro）は長いので使わない。検索結果用の短い文を config の metaDescription に書く。
      description: cat.metaDescription || `${cat.label}に関する自宅サーバー機材の比較記事一覧。`,
      canonical: absUrl(`/category/${slug}/`),
      body,
      breadcrumbs: [
        { name: "ホーム", path: "/" },
        { name: cat.label, path: `/category/${slug}/` },
      ],
    }));
  }
}

// 固定ページ生成。Markdown中の <!-- CONTACT --> は連絡先ブロックへ置換。
function buildStaticPage(page) {
  const canonical = absUrl(`/${page.slug}/`);
  let md = page.markdown.replace(/<!--\s*CONTACT\s*-->/g, contactBlock());
  const html = marked.parse(md);
  const body = `
<article class="page">
  <nav class="breadcrumb"><a href="/">ホーム</a> › <span>${page.title}</span></nav>
  <h1>${page.title}</h1>
  <div class="article-body">
    ${html}
  </div>
</article>`;
  writePage(page.slug, layout({
    title: `${page.title} | ${site.name}`,
    description: page.description,
    canonical,
    body,
  }));
}

function buildSitemap(articles, pages) {
  // 記事の最終更新日（updated があればそれ、なければ公開日）を lastmod に出す。
  const iso = (d) => new Date(d).toISOString().slice(0, 10);
  // トップとカテゴリーは記事の一覧なので、中身が変わるのは新しい記事を出した日だけ。
  // 一覧に載る記事のうち、いちばん新しい公開日を出す（記事を直しただけでは動かさない）。
  const newest = (list) =>
    list.length ? iso(Math.max(...list.map((a) => new Date(a.date).getTime()))) : null;

  const urls = [
    { loc: absUrl("/"), lastmod: newest(articles) },
    ...Object.keys(categories).map((s) => ({
      loc: absUrl(`/category/${s}/`),
      lastmod: newest(articles.filter((a) => a.category === s)),
    })),
    ...articles.map((a) => ({
      loc: absUrl(`/articles/${a.slug}/`),
      lastmod: iso(a.updated || a.date),
    })),
    ...pages.map((p) => ({ loc: absUrl(`/${p.slug}/`), lastmod: null })),
    ...["data", "sogaku", "shindan"].map((s) => ({ loc: absUrl(`/${s}/`), lastmod: null })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url><loc>${u.loc}</loc>${
        u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""
      }</url>`
  )
  .join("\n")}
</urlset>`;
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), xml, "utf8");
}

function buildRss(articles) {
  const items = articles
    .slice(0, 20)
    .map(
      (a) => `  <item>
    <title>${a.title}</title>
    <link>${absUrl(`/articles/${a.slug}/`)}</link>
    <guid>${absUrl(`/articles/${a.slug}/`)}</guid>
    <pubDate>${new Date(a.date).toUTCString()}</pubDate>
    <description><![CDATA[${a.description || ""}]]></description>
  </item>`
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${site.name}</title>
  <link>${absUrl("/")}</link>
  <description>${site.description}</description>
${items}
</channel>
</rss>`;
  fs.writeFileSync(path.join(distDir, "rss.xml"), xml, "utf8");
}

function buildRobots() {
  // 同じドメインの /tools/（サクッとツール）は noindex にするため、サイトマップを載せない（2026-12-16）。
  // Disallow にはしない（クローラが noindex を読めなくなるため）。
  const sitemaps = [absUrl("/sitemap.xml")];
  const txt =
    `User-agent: *\nAllow: /\n` +
    sitemaps.map((s) => `Sitemap: ${s}\n`).join("");
  fs.writeFileSync(path.join(distDir, "robots.txt"), txt, "utf8");
}

// AdSense審査・広告配信に必要な ads.txt。
// adsenseClient が空のうちは生成しない（no-op）。
function buildAdsTxt() {
  if (!ads.adsenseClient) return;
  const pubId = ads.adsenseClient.replace(/^ca-/, "");
  const txt = `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`;
  fs.writeFileSync(path.join(distDir, "ads.txt"), txt, "utf8");
}

// ---- まとめた記事の転送ページ（2026-12-24〜）----------------------------
// GitHub Pages ではサーバーの転送が使えないので、元の URL に移り先へ移る短いページを置く。
// src/data/redirects.json：{ "元のslug": "移り先のパス" }。転送ページはサイトマップ・RSS に入れない。
// 転送も404も、元の記事への内部リンクは checkArticleQuality で「存在しないページ」として止まる。
const redirectsFile = path.join(root, "src", "data", "redirects.json");
function loadRedirects() {
  if (!fs.existsSync(redirectsFile)) return {};
  return JSON.parse(fs.readFileSync(redirectsFile, "utf8"));
}
function buildRedirects(redirects, articles) {
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  for (const [from, to] of Object.entries(redirects)) {
    if (articles.some((a) => a.slug === from)) {
      buildProblems++;
      console.warn(`⚠️  転送：${from} の記事（md）が残っています。記事を外すか、redirects.json から消してください。`);
      continue;
    }
    const toPath = to.split("#")[0];
    const am = toPath.match(/^\/articles\/([^/]+)\/$/);
    const ok = (am && articles.some((a) => a.slug === am[1])) || /^\/(data|sogaku|shindan)\/$/.test(toPath);
    if (!ok) {
      buildProblems++;
      console.warn(`⚠️  転送：${from} の移り先 ${to} がありません。`);
      continue;
    }
    const href = (site.base || "") + to;
    const html = `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>移動しました | ${esc(site.name)}</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${esc(absUrl(toPath))}">
<meta http-equiv="refresh" content="0; url=${esc(href)}">
</head>
<body>
<p>このページは移動しました。<a href="${esc(href)}">移動先のページへ</a></p>
</body>
</html>
`;
    const out = path.join(distDir, "articles", from, "index.html");
    ensure(path.dirname(out));
    fs.writeFileSync(out, html, "utf8");
  }
}

// ---- 実行 ------------------------------------------------------------
// GitHub Pages は dist/404.html を存在しないURLの応答に使う。
function build404() {
  const links = Object.entries(categories)
    .map(([slug, c]) => `<li><a href="/category/${slug}/">${c.emoji} ${c.label}</a></li>`)
    .join("");
  const html = layout({
    title: `ページが見つかりません | ${site.name}`,
    description: "お探しのページは見つかりませんでした。",
    canonical: "",
    noindex: true,
    body: `
<section class="cat-head">
  <h1>ページが見つかりません</h1>
  <p>お探しのページは移動または削除された可能性があります。<a href="/">トップページ</a>または各カテゴリからお探しください。</p>
  <ul>${links}</ul>
</section>`,
  });
  fs.writeFileSync(path.join(distDir, "404.html"), applyBase(html), "utf8");
}

function main() {
  rmrf(distDir);
  ensure(distDir);

  // public/（styles.css・画像など）をそのままコピー
  copyDir(publicDir, distDir);

  const articles = loadArticles();
  const pages = loadPages();
  buildHome(articles);
  buildCategoryPages(articles);
  knownSlugs = new Set(articles.map((a) => a.slug));
  articles.forEach(checkArticleQuality);
  articles.forEach(buildArticlePage);
  pages.forEach(buildStaticPage);
  // 機材のデータ表と5年間の総額（ここでしか使えない物。2026-12-24〜）
  const equipment = loadEquipment(root);
  if (equipment.length) {
    writePage("data", layout({
      title: `自宅サーバーの機材のデータ表（公式の値だけ） | ${site.name}`,
      description: "ミニPC・NAS・HDD・UPS・スイッチの消費電力・大きさ・騒音・保証を、メーカー公式の値だけで並べた表。値ごとに出典と確認日つき。公表されていない項目は「公表なし」。",
      canonical: absUrl("/data/"),
      body: dataPageBody(equipment),
    }));
    writePage("sogaku", layout({
      title: `自宅サーバーの5年間の総額：NAS・ミニPC・クラウドを比べる | ${site.name}`,
      description: "機材・HDD・UPS・電気代・HDDの買いかえを入れて、NAS／ミニPC＋外付けHDD／クラウドの5年間の総額を比べる計算。式と電気代の単価の出典つき。",
      canonical: absUrl("/sogaku/"),
      body: sogakuPageBody(equipment),
    }));
    writePage("shindan", layout({
      title: `自宅サーバー、どれを買う？ 買わなくてよい場合も出す診断 | ${site.name}`,
      description: "用途・容量・予算・置き場所・持っている物の5つの質問から、クラウドで足りる・外付けHDDで足りるも含めて、向いている形と理由を出す診断。データ表と5年間の総額につながる。",
      canonical: absUrl("/shindan/"),
      body: shindanPageBody(),
    }));
  }
  const redirects = loadRedirects();
  buildRedirects(redirects, articles);
  buildSitemap(articles, pages);
  buildRss(articles);
  buildRobots();
  buildAdsTxt();
  build404();

  console.log(
    `✅ ビルド完了: 記事 ${articles.length} 本 / 固定ページ ${pages.length} 枚 / 出力先 dist/`
  );
  articles.forEach((a) => console.log(`   - /articles/${a.slug}/  (${a.title})`));
  pages.forEach((p) => console.log(`   - /${p.slug}/  (${p.title})`));
  Object.entries(redirects).forEach(([f, t]) => console.log(`   ↪ /articles/${f}/ → ${t}（転送）`));

  if (buildProblems > 0) {
    console.error(
      `\n❌ 品質チェックで ${buildProblems} 件の問題が見つかりました。上の警告を直してから公開してください。`
    );
    process.exitCode = 1;
  }
}

main();
