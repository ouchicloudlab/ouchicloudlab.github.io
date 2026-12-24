// =============================================================
//  機材のデータ表（/data/）と、5年間の総額（/sogaku/）
//  データは src/data/equipment/*.json（1つの値ごとに出典と確認日）。
//  JavaScript がなくても読める表をビルド時に作り、並べかえと計算だけを JS で足す。
// =============================================================
import fs from "node:fs";
import path from "node:path";

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmt = (x) => Math.round(x).toLocaleString("ja-JP");

export const CLOUD = { title: "Google One の公式のプランと料金", url: "https://one.google.com/about/plans?hl=ja", plan: "2TB のプラン（Google AI Plus、月単位）", value: 1450, checked: "2026-12-24" };
// 最初の費用の値段（/articles/jitaku-server-nyumon/ と /articles/used-business-mini-pc-home-server-guide/ の値と同じ。診断と総額の例が、この1か所を使う）
export const PRICE = { checked: "2026年11月28日", ext: 33000, nas2body: 33000, hdd4: 29990, minipc: 53900, usedMin: 9000, usedMax: 18000, prodesk: 9000, minipcW: 10, cloud: 1450 };
// 外付けHDD（HD-LE4U3-BB）の電力。メーカーの製品ページの「エネルギー消費効率」（省エネ法の測定方法の消費電力÷記憶容量）×4,000GB と、最大消費電力
export const EXT_HDD = { name: "バッファロー HD-LE4U3-BB（4TB）", url: "https://www.buffalo.jp/product/detail/hd-le4u3-bb.html", eco: 0.00113, gb: 4000, max: 18, checked: "2026-12-25" };
export const ELEC = { value: 31, title: "全国家庭電気製品公正取引協議会", url: "https://www.eftc.or.jp/qa/", note: "令和4年7月22日改定、税込", checked: "2026-12-24" };

export const CATEGORIES = {
  nas: { label: "NAS", cols: ["bays", "cpu", "ram_std_gb", "ram_max_gb", "lan", "power_sleep_w", "power_idle_w", "power_access_w", "power_max_w", "noise_db", "size_mm", "weight_kg", "warranty"], main: ["bays", "power_sleep_w", "power_access_w", "warranty"] },
  hdd: { label: "HDD", cols: ["capacity_tb", "rpm", "cache_mb", "transfer_mbs", "workload_tb_yr", "mtbf_h", "power_sleep_w", "power_idle_w", "power_access_w", "noise_db", "warranty"], main: ["capacity_tb", "power_idle_w", "power_access_w", "warranty"] },
  // 外付けHDD（USB接続・ACアダプター式）は、内蔵HDDと公表される項目が違う（消費電力は最大だけ、大きさ・重さがある）ので分ける
  exthdd: { label: "外付けHDD", cols: ["capacity_tb", "power_max_w", "size_mm", "weight_kg", "warranty"], main: ["capacity_tb", "power_max_w", "warranty"] },
  ups: { label: "UPS", cols: ["va", "w", "waveform", "runtime", "ups_self_w", "ups_self_fullload_w", "battery_replace", "size_mm", "weight_kg", "warranty"], main: ["w", "waveform", "ups_self_w", "battery_replace"] },
  switch: { label: "スイッチ", cols: ["ports", "poe_budget_w", "fan", "power_sleep_w", "power_idle_w", "power_max_w", "size_mm", "weight_kg", "warranty"], main: ["ports", "poe_budget_w", "fan", "power_max_w"] },
  minipc: { label: "ミニPC", cols: ["cpu", "ram_max_gb", "m2_slots", "lan", "power_off_w", "power_idle_w", "power_typical_w", "power_access_w", "power_max_w", "size_mm", "weight_kg", "noise_db", "warranty"], main: ["cpu", "ram_max_gb", "lan", "power_idle_w", "power_typical_w"] },
};

export const LABELS = {
  cpu: "CPU", ram_std_gb: "メモリ（標準）", ram_max_gb: "メモリ（上限）", m2_slots: "M.2の数", lan: "LAN", bays: "ベイ数",
  power_sleep_w: "電力：HDD休止・スタンバイ", power_idle_w: "電力：アイドル", power_access_w: "電力：動作時",
  power_max_w: "電力：最大", ups_self_w: "本体の消費（無負荷）", ups_self_fullload_w: "本体の消費（定格・全負荷）",
  power_off_w: "電力：電源オフ", power_typical_w: "電力：通常（メーカーの区分）", size_mm: "大きさ（幅×奥行×高さ）", weight_kg: "重さ",
  noise_db: "騒音", warranty: "保証", capacity_tb: "容量", rpm: "回転数", cache_mb: "キャッシュ", transfer_mbs: "転送速度", workload_tb_yr: "年間ワークロード",
  mtbf_h: "MTBF", va: "出力（VA）", w: "出力（W）", waveform: "出力の波形", runtime: "給電できる時間（公式の目安）",
  battery_replace: "電池の交換", ports: "口の数と速さ", poe_budget_w: "PoEの給電の合計", fan: "ファン",
};

const NUMERIC = new Set(["power_typical_w", "ram_std_gb", "ram_max_gb", "m2_slots", "bays", "power_sleep_w", "power_idle_w", "power_access_w", "power_max_w", "ups_self_w", "weight_kg", "noise_db", "capacity_tb", "rpm", "cache_mb", "transfer_mbs", "workload_tb_yr", "mtbf_h", "va", "w", "poe_budget_w"]);
const POWER = ["power_sleep_w", "power_idle_w", "power_access_w", "power_max_w"];

export function loadEquipment(root) {
  const dir = path.join(root, "src", "data", "equipment");
  if (!fs.existsSync(dir)) return [];
  const all = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json")).sort()) {
    for (const m of JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"))) {
      if (m.category === "mini_pc") m.category = "minipc";
      all.push(m);
    }
  }
  // 公式のページを開けなかった機種は、公開する表に入れない
  return all.filter((m) => !m.exclude && Object.values(m.values || {}).some((v) => v.status === "ok"));
}

const modelName = (m) => (String(m.model).startsWith(m.maker) ? m.model : `${m.maker} ${m.model}`);

function more(text) {
  if (!text) return "";
  return text.length > 26
    ? `<details class="dt-more"><summary>注</summary><span>${esc(text)}</span></details>`
    : `<span class="dt-cond">${esc(text)}</span>`;
}

function cell(m, key) {
  const v = (m.values || {})[key];
  if (!v) return { html: `<span class="dt-na">—</span>`, sort: "", cond: "", kind: "none" };
  const src = (m.sources || {})[v.source] || {};
  const cite = src.url
    ? ` <a class="dt-src" href="${esc(src.url)}" target="_blank" rel="noopener" title="${esc(src.title || "出典")}（${esc(v.checked || "")}確認）">出典</a>`
    : "";
  if (v.status === "not_published") return { html: `<div class="dt-cv"><span class="dt-np">公表なし</span>${cite}${more(v.note)}</div>`, sort: "", cond: "", kind: "np" };
  if (v.status === "not_checked") return { html: `<span class="dt-na">未確認</span>`, sort: "", cond: "", kind: "nc" };
  if (v.status === "conflict") return { html: `<div class="dt-cv"><span class="dt-np">載せていない</span>${cite}${more("公式の資料の中で値が食い違うため載せていない。" + (v.note || ""))}</div>`, sort: "", cond: "", kind: "cf" };
  if (v.status !== "ok") return { html: `<span class="dt-na">未確認</span>`, sort: "", cond: "", kind: "nc" };
  const val = `${esc(v.value)}${v.unit ? `<span class="dt-unit">${esc(v.unit)}</span>` : ""}`;
  const extra = [v.condition, v.note].filter(Boolean).join("。");
  const num = NUMERIC.has(key) && typeof v.value === "number" ? v.value : "";
  return { html: `<div class="dt-cv"><span class="dt-v">${val}</span>${cite}${more(extra)}</div>`, sort: num, cond: v.condition || "", kind: "ok" };
}

// 同じ条件で比べられる電力の組（2機種以上）から、「この表で分かること」を作る
function findings(ms) {
  const out = [];
  for (const k of POWER) {
    const groups = {};
    for (const m of ms) {
      const v = m.values?.[k];
      if (v?.status === "ok" && typeof v.value === "number") (groups[v.condition || ""] ||= []).push({ m, w: v.value });
    }
    for (const [cond, arr] of Object.entries(groups)) {
      if (arr.length < 2) continue;
      arr.sort((a, b) => a.w - b.w);
      const lo = arr[0], hi = arr[arr.length - 1];
      if (hi.w === lo.w) continue;
      const per1000 = (hi.w - lo.w) * 1000 / 1000 * ELEC.value;
      const yen = ((hi.w - lo.w) * 24 * 365) / 1000 * ELEC.value;
      const tail = k === "power_sleep_w"
        ? `HDDが休んでいる間だけの差で、休んでいる時間1,000時間あたり約${fmt(per1000)}円の電気代の差です（1日中休んでいるわけではないので、1年の差はこの使い方しだいです）。`
        : `この状態のまま1年中動かした場合（いちばん多く見積もった目安）、電気代の差は1年で約${fmt(yen)}円です。実際は、休んでいる時間があるので、これより小さくなります。`;
      out.push(`${esc(LABELS[k].replace("電力：", ""))}${cond ? `（${esc(cond)}）` : ""}の電力は、${arr.length}機種で${lo.w}W（${esc(modelName(lo.m))}）〜${hi.w}W（${esc(modelName(hi.m))}）。${tail}`);
    }
  }
  return out;
}

const EXTRA_FINDINGS = {
  nas: 'NASの電力は、HDDを入れた状態で測った値です（Synologyは<a href="https://kb.synology.com/ja-jp/DSM/tutorial/How_is_power_consumption_tested_on_Synology_devices" target="_blank" rel="noopener">測定方法の案内</a>で、3.5インチ対応の機種はドライブを全部入れて測るとしています。QNAPは仕様書に「ドライブを全部取り付けた状態」とあります）。HDDの電力を足さずに、そのまま電気代の目安に使えます。',
  hdd: "HDDのアイドル時の電力は、メーカーごとに測る条件の書き方が違うため、同じ条件で並べられる組がありません。台数をかけて電気代の目安を出すときは、条件を見てから使ってください。",
  ups: "UPS本体の消費は、つないだ機器とは別に、UPSそのものが使う電力です。1年中つけておくので、電気代に足して考えます（無負荷で10Wなら、1年で約2,716円）。",
  switch: "PoEの給電の合計は、PoEでつなぐ機器（カメラ・アクセスポイントなど）の電力の合計がこの値を超えると、全部には給電できない目安です。",
  exthdd: '外付けHDDの消費電力は、メーカーが最大の値だけを出しています。1年中つないでおく時の電気代を最大の値で出すと、多めの見積もりになります。<a href="/sogaku/#rei">5年間の総額の例</a>では、注にある省エネ法のエネルギー消費効率から出した値を少ない側、最大の値を多い側に使っています。',
  minipc: "ミニPCは、待機中（アイドル）の電力を公式に出している機種が一部だけです。HPは「通常」の値で、アイドルとは書いていません（どの構成の値かは、各機種の注に書いています）。Lenovo・ASUSは公表していません。条件のちがう値どうしは比べないでください。中古で流通する機種は、新品の保証が当てはまりません。",
};

// 寝室・居間に置くときに、騒音の列で何を見るか（2026-12-24。寝室の静音化の記事の転送先。src/data/redirects.json）
// 値はデータ表の公式の値だけを使い、機種の並びはデータから作る。
function noiseGuide(models) {
  const pick = (cat) => models.filter((m) => m.category === cat && m.values?.noise_db);
  const okList = (cat) => pick(cat).filter((m) => m.values.noise_db.status === "ok")
    .map((m) => { const v = m.values.noise_db; const unit = /B（/.test(String(v.value)) ? "" : (v.unit || ""); const extra = [v.condition, v.note].filter(Boolean).join("。"); return `${esc(modelName(m))}：${esc(v.value)}${esc(unit)}${extra ? `（${esc(extra)}）` : ""}`; });
  const npList = (cat) => pick(cat).filter((m) => m.values.noise_db.status === "not_published").map((m) => esc(modelName(m)));
  const li = (arr) => arr.map((t) => `<li>${t}</li>`).join("");
  const nasOk = okList("nas"), nasNp = npList("nas");
  const hddOk = okList("hdd");
  const upsOk = okList("ups"), upsNp = npList("ups");
  const pcOk = okList("minipc"), pcNp = npList("minipc");
  const sw = models.filter((m) => m.category === "switch");
  const fanIs = (m, s) => m.values?.fan?.status === "ok" && m.values.fan.value === s;
  const swFanless = sw.filter((m) => fanIs(m, "ファンレス")).map((m) => esc(modelName(m)));
  const swFan = sw.filter((m) => fanIs(m, "ファンあり")).map((m) => esc(modelName(m)));
  return `
  <h2 id="noise">寝室・居間に置くなら：騒音の列で何を見るか</h2>
  <p>寝室や居間に置くときは、<strong>「騒音」の列の値と、その値を測った条件（距離・HDDの状態）をいっしょに</strong>見ます。メーカーごとに測り方が違うので、条件のちがう値どうしは比べられません。当サイトで音を測った値はありません。</p>
  <h3>1. NAS：HDDを入れた状態の値を見る</h3>
  <p>Synologyの騒音の値は、ドライブを全部のベイに入れ、アイドルの状態で、本体の前後から1m離れて測った値です（仕様書の条件）。</p>
  <ul>${li(nasOk)}</ul>
  ${nasNp.length ? `<p>公表なし：${nasNp.join("、")}。公表なしの機種は、音の大きさを数字で比べられません。</p>` : ""}
  <p>測った時に入れていたHDDは機種ごとに違います（DS425+ はHDDではなくSSDを入れた値）。<strong>測った時と違うHDDを入れると、音は変わりえます。</strong>入れるHDDの音は、次のHDDの値で見ます。</p>
  <h3>2. HDD：アイドルと、読み書きしている時（シーク）の2つを見る</h3>
  <ul>${li(hddOk)}</ul>
  <p>アイドルとシークの2つの値が出ているHDDは、どれもシークの値のほうが大きく出ています。夜中に動くバックアップや写真の取り込みがあるなら、シークの値のほうを見ます。同じ容量でも型番で値が違うので、<a href="#cat-hdd">HDDの表</a>で型番ごとに見てください。</p>
  <h3>3. ミニPC：騒音を公表している機種は少ない</h3>
  ${pcOk.length ? `<ul>${li(pcOk)}</ul>` : ""}
  ${pcNp.length ? `<p>公表なし：${pcNp.join("、")}（${pcNp.length}機種）。この表のミニPCの多くは、騒音の値で比べられません。音を減らしたいなら、ファンのない機種かどうかを、メーカーの仕様で確かめます。</p>` : ""}
  <h3>4. スイッチ・UPS</h3>
  ${swFanless.length ? `<p>スイッチは、この表の ${swFanless.join("、")} が、メーカーの仕様でファンレス（ファンがない）です。${swFan.length ? `${swFan.join("、")} はファンがあります。` : ""}スイッチの騒音のdBの値は、どの機種も出ていないので、<a href="#cat-switch">スイッチの表</a>の「ファン」の列で見ます。</p>` : ""}
  ${upsOk.length ? `<p>UPSの騒音（公式の値）：${upsOk.join("、")}。${upsNp.length ? `公表なし：${upsNp.join("、")}。` : ""}UPSは、停電で電池から給電している間の値を別に書いているメーカーもあります（上の注）。</p>` : ""}
  <h3>寝室に置くかどうかの決め方</h3>
  <ul>
    <li><strong>別の部屋に置けるなら、そのほうが確実です。</strong>騒音の値は、どれも決まった条件（多くは1m・アイドル）での値です。実際に聞こえる大きさは、寝ている所までの距離や部屋によって変わります。</li>
    <li>寝室に置くなら、騒音を公表している機種の中から選び、<strong>NASの値（HDDを入れた状態）と、入れるHDDのシークの値</strong>の両方を見ます。公表なしの機種は、買う前に音の大きさを確かめる方法がありません。</li>
    <li>夜に音を出したくないなら、バックアップなどの読み書きを、寝ている時間からずらす設定ができるかを、使うNASやソフトの説明で確かめます。</li>
    <li>ファンを自分で交換すると、保証が受けられなくなる場合があります。交換する前に、メーカーの保証の条件を確かめてください。</li>
  </ul>
  <p>置き場所も含めて何を買うか決めたいときは、<a href="/shindan/">診断</a>で「寝室や居間に置く」を選ぶと、答えといっしょに騒音の列を見るよう案内が出ます。</p>`;
}

export function dataPageBody(models) {
  let sections = "", tabs = [], checked = new Set();
  const order = Object.keys(CATEGORIES).sort((a, b) => {
    const na = models.filter((m) => m.category === a).length, nb = models.filter((m) => m.category === b).length;
    return (na < 2) - (nb < 2) || Object.keys(CATEGORIES).indexOf(a) - Object.keys(CATEGORIES).indexOf(b);
  });
  let npTotal = 0, ncTotal = 0;
  for (const c of order) {
    const def = CATEGORIES[c];
    const ms = models.filter((m) => m.category === c);
    if (!ms.length) continue;
    tabs.push(`<a href="#cat-${c}">${def.label}（${ms.length}）</a>`);
    const cols = def.cols.filter((k) => ms.some((m) => (m.values || {})[k]));
    const head = cols
      .map((k) => `<th${def.main.includes(k) ? ` class="dt-main"` : ""}>${esc(LABELS[k] || k)}${NUMERIC.has(k) ? ` <button type="button" class="dt-sortbtn" data-key="${k}" aria-label="${esc(LABELS[k] || k)}で並べかえ">⇅</button>` : ""}</th>`)
      .join("");
    let np = {}, nc = 0;
    const rows = ms.map((m) => {
      Object.values(m.values || {}).forEach((v) => v.checked && checked.add(v.checked));
      const tds = cols.map((k) => {
        const x = cell(m, k);
        if (x.kind === "np") np[k] = (np[k] || 0) + 1;
        if (x.kind === "nc") nc++;
        return `<td data-v="${x.sort}" data-c="${esc(x.cond)}" data-label="${esc(LABELS[k] || k)}"${def.main.includes(k) ? ` class="dt-main"` : ""}>${x.html}</td>`;
      }).join("");
      const nn = m.name_note ? `<span class="dt-namenote">${esc(m.name_note)}</span>` : "";
      return `<tr><th scope="row">${esc(modelName(m))}${nn}<button type="button" class="dt-toggle" aria-expanded="false">ほかの項目も見る</button></th>${tds}</tr>`;
    }).join("\n");
    npTotal += Object.values(np).reduce((a, b) => a + b, 0); ncTotal += nc;
    const npText = Object.entries(np).map(([k, n]) => `${esc(LABELS[k] || k)} ${n}機種`).join("、");
    const fs_ = findings(ms);
    if (!fs_.length && EXTRA_FINDINGS[c]) fs_.push(EXTRA_FINDINGS[c]);
    else if (EXTRA_FINDINGS[c] && c !== "hdd") fs_.push(EXTRA_FINDINGS[c]);
    const sortOpts = cols.filter((k) => NUMERIC.has(k)).map((k) => `<option value="${k}">${esc(LABELS[k] || k)}</option>`).join("");
    sections += `
<section id="cat-${c}" class="dt-section">
  <h2>${def.label}（${ms.length}機種）</h2>
  <div class="dt-find"><p><strong>この表で分かること</strong></p><ul>${fs_.map((t) => `<li>${t}</li>`).join("")}</ul></div>
  ${sortOpts ? `<label class="dt-msort">並べかえ：<select><option value="">そのまま</option>${sortOpts}</select></label>` : ""}
  <div class="table-wrap"><table class="dt-table">
    <thead><tr><th>機種</th>${head}</tr></thead>
    <tbody>
${rows}
    </tbody>
  </table></div>
  ${npText || nc ? `<p class="table-note">${npText ? `公表なし（メーカーの公式の資料にその項目がない）：${npText}。` : ""}${nc ? `未確認（まだ公式の資料で確かめていない）：${nc}か所。` : ""}</p>` : ""}
</section>`;
  }
  const dates = [...checked].sort();
  return `
<article class="page">
  <nav class="breadcrumb"><a href="/">ホーム</a> › <span>機材のデータ表</span></nav>
  <h1>自宅サーバーの機材のデータ表（公式の値だけ）</h1>
  <div class="article-body">
  <p>NAS・HDD・外付けHDD・UPS・スイッチ・ミニPCの仕様を、<strong>メーカーの公式ページと公式の仕様書の値だけ</strong>で並べました。値ごとに「出典」のリンクと確認日があります。価格は日によって変わるため、入れていません。</p>
  <ul>
    <li><strong>公表なし</strong>：メーカーの公式の資料に、その項目が書かれていない。<strong>未確認</strong>：当サイトがまだ公式の資料で確かめていない。</li>
    <li>消費電力は、メーカーによって測る条件（HDD休止・アイドル・動作時など）が違うので、条件ごとに別の列にしています。並べかえ（⇅）は、条件の文が同じ値どうしをまとめて、その中で並べます。</li>
    <li>電気代の目安 ＝ 消費電力（W）× 24時間 × 365日 ÷ 1,000 × ${ELEC.value}円/kWh（<a href="${ELEC.url}" target="_blank" rel="noopener">${ELEC.title}</a>の目安単価、${ELEC.note}）。</li>
  </ul>
  <p class="dt-tabs">${tabs.join(" ")} <a href="#noise">寝室に置くなら（騒音）</a></p>
  ${sections}
  ${noiseGuide(models)}
  <h2>この表の作り方</h2>
  <ul>
    <li>値は、メーカーの公式サイトの仕様ページと、公式の仕様書（PDF）から写しています。販売店・価格比較・レビューのサイトの値は使っていません。当サイトで機材を動かして測った値ではありません。</li>
    <li>確認日：${dates.length ? esc(dates[0]) + (dates.length > 1 ? `〜${esc(dates[dates.length - 1])}` : "") : "—"}。値が変わることがあるので、買う前に出典のページを開いて確かめてください。</li>
    <li>日本向けでない資料の値には、その旨を書いています。公式の資料で値を確かめられない機種は、この表に入れていません。</li>
    <li>間違いに気づいたら、<a href="/contact/">お問い合わせ</a>から知らせてください。出典を確かめて直し、確認日を更新します。</li>
  </ul>
  <p>この表の消費電力を使って、5年間の電気代と総額を比べられます：<a href="/sogaku/">自宅サーバーの5年間の総額</a></p>
  </div>
</article>
<script>
(function(){
  function sortBy(t,i,asc){
    var tb=t.tBodies[0]; var rows=Array.prototype.slice.call(tb.rows);
    var order={}; rows.forEach(function(r){var c=r.cells[i].getAttribute('data-c'); if(r.cells[i].getAttribute('data-v')!==''&&!(c in order)) order[c]=Object.keys(order).length;});
    rows.sort(function(a,b){
      var x=a.cells[i].getAttribute('data-v'), y=b.cells[i].getAttribute('data-v');
      if(x===''&&y==='')return 0; if(x==='')return 1; if(y==='')return -1;
      var ca=order[a.cells[i].getAttribute('data-c')], cb=order[b.cells[i].getAttribute('data-c')];
      if(ca!==cb)return ca-cb; return asc?(+x-+y):(+y-+x);
    });
    rows.forEach(function(r){tb.appendChild(r);});
  }
  document.querySelectorAll('.dt-toggle').forEach(function(b){b.addEventListener('click',function(){var tr=b.closest('tr');var o=tr.classList.toggle('dt-open');b.setAttribute('aria-expanded',o);b.textContent=o?'主な項目だけにする':'ほかの項目も見る';});});
  document.querySelectorAll('.dt-section').forEach(function(sec){
    var t=sec.querySelector('.dt-table'); var ths=Array.prototype.slice.call(t.tHead.rows[0].cells);
    var idx=function(k){return ths.findIndex(function(th){var b=th.querySelector('.dt-sortbtn');return b&&b.getAttribute('data-key')===k;});};
    t.querySelectorAll('.dt-sortbtn').forEach(function(b){
      b.addEventListener('click',function(){var th=b.closest('th'); var asc=th.getAttribute('data-dir')!=='asc'; ths.forEach(function(x){x.removeAttribute('data-dir');}); th.setAttribute('data-dir',asc?'asc':'desc'); sortBy(t,ths.indexOf(th),asc);});
    });
    var s=sec.querySelector('.dt-msort select'); if(s) s.addEventListener('change',function(){ if(s.value) sortBy(t,idx(s.value),true); });
  });
})();
</script>`;
}

// ---------------- 5年間の総額 ----------------
export function powerOptions(models, cats, keys = ["power_sleep_w", "power_idle_w", "power_access_w"]) {
  const out = [];
  for (const m of models.filter((x) => cats.includes(x.category))) {
    for (const k of keys) {
      const v = (m.values || {})[k];
      if (!v || v.status !== "ok") continue;
      let w = typeof v.value === "number" ? v.value : null, part = "";
      if (w === null && typeof v.value === "string") { const mm = v.value.match(/通常\s*([\d.]+)/); if (mm) { w = +mm[1]; part = "通常"; } }
      if (w === null && typeof v.value === "string") {
        // 「4（Celeron）／5（Core i3・i5）」のように、CPUごとに値がある物は、1つずつ選べるようにする
        const pairs = [...v.value.matchAll(/([\d.]+)（([^）]+)）/g)];
        for (const p of pairs) out.push({ label: `${modelName(m)}：${(LABELS[k] || k).replace("電力：", "")}${v.condition ? `（${v.condition}）` : ""} ${p[2]} ${+p[1]}W`, w: +p[1], drives: !!v.includes_drives });
        continue;
      }
      if (w === null) continue;
      out.push({ label: `${modelName(m)}：${k.startsWith("ups_") ? "本体の消費" : (LABELS[k] || k).replace("電力：", "")}${v.condition ? `（${v.condition}）` : ""} ${part}${w}W`, w, drives: !!v.includes_drives });
    }
  }
  return out;
}

// 総額の例（固定の表。JavaScript が動かなくても読める）。値は PRICE・EXT_HDD・データ表から計算する
function sogakuExamples(models) {
  const P = PRICE, K = ELEC.value, Y = 5, perW = 24 * 365 / 1000 * K * Y;
  const get = (id, key) => { const v = ((models.find((m) => m.id === id) || {}).values || {})[key]; return v && v.status === "ok" ? v.value : null; };
  const pick = (s, re) => { const m = String(s ?? "").match(re); return m ? +m[1] : null; };
  const dsS = get("synology-ds223j", "power_sleep_w") ?? 4, dsA = get("synology-ds223j", "power_access_w") ?? 16.31;
  const pdT = pick(get("hp-prodesk-400-g5-dm", "power_typical_w"), /([\d.]+)（Core/) ?? 5, pdM = get("hp-prodesk-400-g5-dm", "power_max_w") ?? 30;
  const extW = Math.round(EXT_HDD.eco * EXT_HDD.gb * 100) / 100, extM = EXT_HDD.max;
  const y = (n) => Math.round(n).toLocaleString("ja-JP") + "円";
  const w = (n) => `${Math.round(n * 100) / 100}W`;
  const rows = [
    { k: "A：2ベイのNAS", buy: `DS223j ${y(P.nas2body)}＋WD Red Plus 4TB×2 ${y(P.hdd4 * 2)}＋控えの外付けHDD ${y(P.ext)}`, first: P.nas2body + P.hdd4 * 2 + P.ext, lo: dsS, hi: dsA, pw: `${w(dsS)}（HDD休止）〜${w(dsA)}（アクセス）。DS223j の公式の値で、HDDを入れた状態` },
    { k: "B：新品のミニPC＋外付けHDD", buy: `MINI-S13 Pro ${y(P.minipc)}＋外付けHDD 4TB ${y(P.ext)}（データ用）＋${y(P.ext)}（控え）`, first: P.minipc + P.ext * 2, lo: P.minipcW + extW, hi: P.minipcW + extM, pw: `ミニPC ${w(P.minipcW)}（<strong>仮の値</strong>。公式の値がないため）＋外付けHDD ${w(extW)}〜${w(extM)}（最大）` },
    { k: "B：中古のミニPC＋外付けHDD", buy: `ProDesk 400 G5 DM（中古）約${y(P.prodesk)}＋外付けHDD 4TB ${y(P.ext)}×2（データ用と控え）`, first: P.prodesk + P.ext * 2, lo: pdT + extW, hi: pdM + extM, pw: `ミニPC ${w(pdT)}（通常・Core i3／i5）〜${w(pdM)}（最大）。HPの仕様表の最小構成・本体のみの値＋外付けHDD ${w(extW)}〜${w(extM)}（最大）` },
  ];
  const all = [...rows.map((r) => ({ k: r.k, v: r.first + r.lo * perW })), { k: "C", v: P.cloud * 12 * Y }].sort((a, b) => a.v - b.v);
  const tr = rows.map((r) => `<tr><th scope="row">${r.k}</th><td>${r.buy}</td><td>${y(r.first)}</td><td>${r.pw}</td><td>${y(r.first + r.lo * perW)}〜${y(r.first + r.hi * perW)}</td></tr>`).join("");
  return `
  <h2 id="rei">例：2TBを保存して5年使うと</h2>
  <p>下の表は、例の値段と電力で計算した結果です。値段は${esc(P.checked)}時点の目安で、<a href="/articles/jitaku-server-nyumon/">自宅サーバー入門</a>と<a href="/articles/used-business-mini-pc-home-server-guide/">中古の法人向けミニPC</a>の記事と同じ値です。どの案も、こわれた時のための<strong>控えのHDDを1台</strong>入れています。電気代は1日24時間・${K}円/kWh。電力は、少ない側と多い側の幅で出しています。</p>
  <div class="table-wrap"><table><thead><tr><th>案</th><th>買う物</th><th>最初の費用</th><th>電力</th><th>5年の総額</th></tr></thead><tbody>${tr}
  <tr><th scope="row">C：クラウドだけ</th><td>${esc(CLOUD.plan)}</td><td>0円</td><td>—</td><td>${y(P.cloud * 12 * Y)}（月${y(P.cloud)}×60か月）</td></tr></tbody></table></div>
  <ul>
    <li>外付けHDDの電力は、<a href="${EXT_HDD.url}" target="_blank" rel="noopener">${esc(EXT_HDD.name)}の製品ページ</a>の「エネルギー消費効率」${EXT_HDD.eco}（省エネ法の測定方法の消費電力を、記憶容量で割った値）に4,000GBをかけた約${w(extW)}と、最大消費電力${w(extM)}です（${esc(EXT_HDD.checked)}確認）。控えのHDDは、控えを取る時だけつなぐ前提で、電気代に入れていません。</li>
    <li>Bの多い側は、最大消費電力で24時間動かした計算なので、多めの見積もりです。自分の機材の値の出し方は<a href="#denkidai">電気代の出し方</a>を見てください。</li>
    <li>この例の少ない側の5年の総額は、安い順に${all.map((r) => `${r.k.split("：")[0] === "C" ? "C：クラウドだけ" : r.k}（${y(r.v)}）`).join("、")}です。NASは最初の費用が高いぶん、1日中つけておく共有と、HDD 2台で1台こわれても残せる組み方ができます。</li>
  </ul>`;
}

export function sogakuPageBody(models) {
  const sel = (to, arr) => arr.length
    ? `<label class="sg-field"><span>データ表から選ぶ</span><select data-to="${to}"><option value="">選ばない</option>${arr.map((o) => `<option value="${o.w}" data-drives="${o.drives ? 1 : 0}">${esc(o.label)}</option>`).join("")}</select></label>`
    : "";
  const num = (id, label, unit = "", hint = "") =>
    `<label class="sg-field"><span>${label}</span><input type="number" min="0" step="any" id="${id}" inputmode="decimal"> <span class="sg-unit">${unit}</span>${hint ? `<small>${hint}</small>` : ""}</label>`;
  const nas = powerOptions(models, ["nas"]), hdd = powerOptions(models, ["hdd"]), pc = powerOptions(models, ["minipc"], ["power_sleep_w", "power_idle_w", "power_typical_w", "power_access_w"]);
  const ups = powerOptions(models, ["ups"], ["ups_self_w"]);
  return `
<article class="page">
  <nav class="breadcrumb"><a href="/">ホーム</a> › <span>自宅サーバーの5年間の総額</span></nav>
  <h1>自宅サーバーの5年間の総額：NAS・ミニPC・クラウドを比べる</h1>
  <div class="article-body">
  <p><strong>A：NAS／B：ミニPC＋外付けHDD／C：クラウドだけ</strong>を、機材・電気代・HDDの買いかえまで入れて、同じ年数で比べます。</p>
  <p class="sg-warn">最初に入っている値段は<strong>例の値段</strong>です（${esc(PRICE.checked)}時点の目安。3つとも2TBを保存する例で、AとBには控えのHDDを1台ずつ入れています）。買う日の値段に変えてください。</p>
  <p class="sg-btns"><button type="button" id="sg-example">例を入れる（電力は少ない側）</button> <button type="button" id="sg-example-hi">例を入れる（電力は多い側）</button> <button type="button" id="sg-clear">全部消す</button></p>

  <div id="sg-out" aria-live="polite"></div>

  <form id="sg" class="sg-form" onsubmit="return false">
  <fieldset><legend>まず入れる所</legend>
    ${num("cap", "保存したい容量", "TB", "結果の文に使います。HDDとクラウドのプランは、この容量に足りる物の値段を入れてください。")}
    ${num("years", "使う年数", "年")}
    ${num("a_body", "A：NAS本体の値段", "円")}
    ${num("a_hdd_price", "A：HDD 1台の値段", "円")}
    ${num("b_body", "B：ミニPCの値段", "円")}
    ${num("a_bk", "A：控えの外付けHDDの値段（使わなければ空欄）", "円", "控えを取る時だけつなぐので、電気代には入れません。")}
    ${num("b_hdd_price", "B：外付けHDD 1台の値段", "円")}
    ${num("b_bk", "B：控えの外付けHDDの値段（使わなければ空欄）", "円")}
    ${num("c_month", "C：クラウドの月の料金", "円/月", `使いたい容量のプランの料金を、サービスの公式の料金表で確かめて入れます。例の1,450円/月は、<a href="${CLOUD.url}" target="_blank" rel="noopener">${CLOUD.title}</a>の${CLOUD.plan}の月額（${CLOUD.checked}確認）。`)}
  </fieldset>
  <details class="sg-more"><summary>くわしく（電力・台数・買いかえ・UPS・電気代の単価）</summary>
  <fieldset><legend>共通</legend>
    ${num("hours", "1日に動かす時間", "時間")}
    ${num("price_kwh", "電気代の単価", "円/kWh", `例の値は<a href="${ELEC.url}" target="_blank" rel="noopener">${ELEC.title}</a>の目安単価（${ELEC.note}、${ELEC.checked}確認）。自分の契約の単価に変えられます。`)}
  </fieldset>
  <fieldset><legend>A：NAS</legend>
    ${sel("a_body_w", nas)}
    ${num("a_body_w", "NAS本体の消費電力", "W")}
    <p class="sg-msg" id="sg-drives" hidden></p>
    ${num("a_hdd_n", "HDDの台数", "台")}
    ${sel("a_hdd_w", hdd)}
    ${num("a_hdd_w", "HDD 1台の消費電力", "W")}
    ${num("a_hdd_life", "HDDを買いかえる年", "年目", "空欄なら買いかえない。例：4 と入れると、4年目に同じ値段で全部を買いかえる計算です。")}
    ${num("a_ups", "UPSの値段（使わなければ空欄）", "円")}
    ${sel("a_ups_w", ups)}
    ${num("a_ups_w", "UPS本体の消費", "W")}
  </fieldset>
  <fieldset><legend>B：ミニPC＋外付けHDD</legend>
    ${sel("b_body_w", pc)}
    ${num("b_body_w", "ミニPCの消費電力", "W")}
    ${num("b_hdd_n", "外付けHDDの台数", "台")}
    ${num("b_hdd_w", "外付けHDD 1台の消費電力", "W", "ケースや電源アダプターの分も入れた値を、製品の仕様で確かめてください。")}
    ${num("b_hdd_life", "HDDを買いかえる年", "年目")}
  </fieldset>
  </details>
  </form>

${sogakuExamples(models)}

  <h2>計算のしかた</h2>
  <ul>
    <li>1年の電気代（円）＝ 消費電力（W）× 1日に動かす時間 × 365 ÷ 1,000 × 電気代の単価（円/kWh）</li>
    <li>A の消費電力 ＝ NAS本体 ＋ HDD 1台の電力 × 台数 ＋ UPS本体の消費。B ＝ ミニPC ＋ 外付けHDD 1台の電力 × 台数</li>
    <li>最初の機材の値段 ＝ 本体 ＋ HDDの値段 × 台数 ＋ 控えの外付けHDD（＋ AのUPS）</li>
    <li>◯年目までの合計 ＝ 最初の機材の値段 ＋ 1年の電気代 × ◯ ＋ 買いかえの費用（買いかえる年をすぎていれば、HDDの値段 × 台数）。C ＝ 月の料金 × 12 × ◯</li>
    <li>消費電力は一定として計算します。実際は、HDDが休む時間などで上下します。値段・電気代の単価・料金は、入れた値をそのまま使います。</li>
  </ul>

  <h2 id="denkidai">電気代の出し方：入れる電力（W）と単価を決める</h2>
  <p>電気代は「何Wで何時間動くか」と「1kWhの単価」で決まります。1Wを1年中（24時間×365日）つけておくと8.76kWhで、${ELEC.value}円/kWhなら年${(8.76 * ELEC.value).toFixed(2)}円です。この「1Wあたり年${(8.76 * ELEC.value).toFixed(2)}円」に電力をかけると、1年の電気代の目安になります。</p>
  <h3>1. 公式の値から入れる（買う前）</h3>
  <ul>
    <li><a href="/data/">機材のデータ表</a>の電力は、メーカーが測った条件（HDD休止・アイドル・動作時など）ごとに分かれています。1年の電気代は、<strong>休止の値で出した額と、動作時の値で出した額の間</strong>に入ります（どこに入るかは、HDDが休んでいる時間の長さしだいです）。例：Synology DS223j は公式の値がHDD休止時4W・アクセス時16.31Wなので、1年で約${fmt(4 * 8.76 * ELEC.value)}円〜約${fmt(16.31 * 8.76 * ELEC.value)}円です。</li>
    <li>NASの値は、HDDを入れた状態で測った値です（データ表の「NAS」の注）。HDDの電力を別に足すと二重に数えます。上の計算で、データ表からNASを選ぶとHDDの電力を0にしているのはこのためです。</li>
    <li>ミニPCは、アイドルの電力を公式に出していない機種が多くあります。値がない時は、例の${PRICE.minipcW}Wのような<strong>仮の値</strong>で計算し、仮の値だと分かるようにしておきます。</li>
    <li>UPSを使うなら、つないだ機器とは別に、UPS本体の消費（データ表の「本体の消費（無負荷）」）を足します。</li>
  </ul>
  <h3>2. 単価は、自分の契約の値に変える</h3>
  <p>例の${ELEC.value}円/kWhは、<a href="${ELEC.url}" target="_blank" rel="noopener">${ELEC.title}</a>の目安単価（${ELEC.note}）です。自分の家の値を使うなら、電気料金の請求額を、その月の使用量（kWh）で割ります。例：請求額9,300円・使用量300kWhなら 9,300 ÷ 300 ＝ 31円/kWh です（基本料金なども入った平均の単価になります）。</p>
  <h3>3. 自分で測る（買ったあと）</h3>
  <p>コンセントと機器の間に挟んで電力を表示する電力計（ワットチェッカーなど）で、自分の機材の値を測れます。<strong>当サイトは測っていないので、測った値は載せていません。</strong>測るときは、次の点で値がずれないようにします。</p>
  <ul>
    <li><strong>瞬間の値より、積算の値（kWh）を使う</strong>：電力はHDDが回り始める時などに上下します。1週間ほど積算して、平均の電力（W）＝ 積算した電力量（kWh）× 1,000 ÷ 測った時間（時間）で出します。例：1週間（168時間）で0.84kWhなら、0.84 × 1,000 ÷ 168 ＝ 5W。1年で約${fmt(5 * 8.76 * ELEC.value)}円です。</li>
    <li><strong>電力計の先に電源タップをつなぐと、タップにつないだ機器の合計</strong>が出ます。1台だけの値を知りたい時は、その機器だけをつなぎます。</li>
    <li><strong>UPSの手前で測ると、UPS本体の消費も入った値</strong>になります。上の計算でUPS本体の消費を別に足すなら、UPSと機器の間で測った値を使います。</li>
    <li>電力計そのものの、測れる電力の上限や差し込み口の形（2ピン・3ピン）は、電力計のメーカーの仕様で確かめます。電力計の中の電気代の単価は、自分の単価に設定し直します。</li>
  </ul>
  <p>測った値は、上の「くわしく」の電力の欄に入れると、5年間の総額に反映されます。</p>

  <p>当サイトで機材を動かして測った値ではありません。消費電力の公式の値は、<a href="/data/">機材のデータ表</a>に出典つきで載せています。</p>
  </div>
</article>
<script>
(function(){
  var EXT_W=${Math.round(EXT_HDD.eco * EXT_HDD.gb * 100) / 100}, EXT_MAX=${EXT_HDD.max};
  var EX={cap:2,years:5,a_body:${PRICE.nas2body},a_hdd_price:${PRICE.hdd4},a_bk:${PRICE.ext},b_body:${PRICE.minipc},b_hdd_price:${PRICE.ext},b_bk:${PRICE.ext},c_month:${PRICE.cloud},hours:24,price_kwh:${ELEC.value},a_body_w:"",a_hdd_n:2,a_hdd_w:"",a_hdd_life:"",a_ups:"",a_ups_w:"",b_body_w:${PRICE.minipcW},b_hdd_n:1,b_hdd_w:EXT_W,b_hdd_life:""};
  var EXSEL={a_body_w:"Synology DS223j：HDD休止"}, EXSEL_HI={a_body_w:"Synology DS223j：動作時"};
  var SRC={};  // 電力の出どころ：'ex'＝例の仮の値、'list:名前'＝データ表から選んだ、'input'＝入力、'drives'＝NASの値にHDDが含まれる
  var DRIVES=false;
  var $=function(id){return document.getElementById(id);};
  var n=function(id){var e=$(id); if(!e)return null; var v=parseFloat(e.value);return isFinite(v)?v:null;};
  var yen=function(x){return Math.round(x).toLocaleString('ja-JP')+'円';};
  var msg=$('sg-drives');
  var hsel=function(){return document.querySelector('select[data-to="a_hdd_w"]');};
  function setDrives(on){
    DRIVES=on; var hs=hsel();
    if(on){ $('a_hdd_w').value=0; if(hs){hs.value='';hs.disabled=true;} SRC.a_hdd_w='drives'; msg.textContent='選んだ値はHDDを入れた状態で測った値なので、「HDD 1台の消費電力」を0にしました（HDDの一覧は、二重に数えないように選べなくしています）。'; msg.hidden=false; }
    else { if(hs)hs.disabled=false; if(SRC.a_hdd_w==='drives'){SRC.a_hdd_w=''; $('a_hdd_w').value='';} msg.hidden=true; }
  }
  function pick(s){
    var to=s.getAttribute('data-to');
    if(s.value===''){ $(to).value=''; SRC[to]=''; if(to==='a_body_w') setDrives(false); return; }
    if(to==='a_hdd_w'&&DRIVES){ s.value=''; $('a_hdd_w').value=0; msg.textContent='選んだNASの値はHDD込みなので、HDDの電力は0のままにしました（足すと二重になります）。'; msg.hidden=false; return; }
    $(to).value=s.value; SRC[to]='list:'+s.options[s.selectedIndex].text;
    if(to==='a_body_w') setDrives(s.options[s.selectedIndex].getAttribute('data-drives')==='1');
  }
  document.querySelectorAll('#sg select[data-to]').forEach(function(s){s.addEventListener('change',function(){pick(s);calc();});});
  document.querySelectorAll('#sg input').forEach(function(i){i.addEventListener('input',function(){ if(/^(a_body_w|a_hdd_w|b_body_w|b_hdd_w)$/.test(i.id)) SRC[i.id]='input'; if(i.id==='a_body_w') setDrives(false); calc();});});
  function fill(ex,hi){
    Object.keys(EX).forEach(function(k){var e=$(k); if(e) e.value=ex?EX[k]:'';});
    if(ex&&hi) $('b_hdd_w').value=EXT_MAX;
    SRC=ex?{b_body_w:'ex',b_hdd_w:(hi?'extmax':'ext')}:{}; setDrives(false);
    var SEL=hi?EXSEL_HI:EXSEL;
    document.querySelectorAll('#sg select[data-to]').forEach(function(s){s.value=''; var k=s.getAttribute('data-to'); if(ex&&(k in SEL)){ for(var i=1;i<s.options.length;i++){ if(s.options[i].text.indexOf(SEL[k])===0){ s.selectedIndex=i; pick(s); break; } } } });
    calc();
  }
  $('sg-example').addEventListener('click',function(){fill(true);});
  $('sg-example-hi').addEventListener('click',function(){fill(true,true);});
  $('sg-clear').addEventListener('click',function(){fill(false);});
  function plan(p,H,K){
    var body=n(p+'_body'), hn=n(p+'_hdd_n')||0, hp=n(p+'_hdd_price'), bw=n(p+'_body_w')||0, hw=n(p+'_hdd_w')||0, life=n(p+'_hdd_life');
    var ups=p==='a'?(n('a_ups')||0):0, upsw=p==='a'?(n('a_ups_w')||0):0, bk=n(p+'_bk')||0;
    if(body===null||(hn>0&&hp===null))return null;
    var w=bw+hw*hn+upsw, kwh=w*H*365/1000, yr=kwh*K, first=body+(hp||0)*hn+ups+bk, repl=(hp||0)*hn;
    return {w:w,kwh:kwh,yr:yr,first:first,life:life,repl:repl,noPower:(bw===0&&hw===0),
      at:function(y){return first+yr*y+((life&&life>=1&&life<=y)?repl:0);}};
  }
  var names={A:'A：NAS',B:'B：ミニPC＋外付けHDD',C:'C：クラウドだけ'};
  function calc(){
    var Y=Math.max(1,Math.round(n('years')||0)),H=n('hours'),K=n('price_kwh'), out=$('sg-out');
    if(H===null)H=24; if(K===null)K=0;
    var r={A:plan('a',H,K),B:plan('b',H,K)}, c=n('c_month');
    if(c!==null) r.C={first:0,yr:c*12,repl:0,w:0,kwh:0,at:function(y){return c*12*y;}};
    var keys=Object.keys(r).filter(function(k){return r[k];});
    if(!keys.length){out.innerHTML='<p class="sg-empty">値段を入れると、ここに結果が出ます。「例を入れる」を押すと、例の値段で計算します。</p>';return;}
    // 年ごとにいちばん安い案と、入れかわる年
    var segs=[], cur=null, start=1;
    for(var y=1;y<=Y;y++){ var b=keys.slice().sort(function(p,q){return r[p].at(y)-r[q].at(y);})[0]; if(b!==cur){ if(cur) segs.push([cur,start,y-1]); cur=b; start=y; } }
    segs.push([cur,start,Y]);
    var cap=n('cap'), lead=(cap?cap+'TBを'+Y+'年使う':Y+'年使う')+'条件では、';
    var sentence = segs.length===1 ? lead+'<strong>'+names[segs[0][0]]+'</strong>が'+Y+'年間ずっといちばん安い計算です。'
      : lead+segs.map(function(s,i){return (s[1]===s[2]?s[1]+'年目':s[1]+'〜'+s[2]+'年目')+'は<strong>'+names[s[0]]+'</strong>';}).join('、')+'がいちばん安い計算です（'+segs[1][1]+'年目に入れかわります）。';
    var max=Math.max.apply(null,keys.map(function(k){return r[k].at(Y);}))||1;
    var rows=keys.map(function(k){var x=r[k];return '<tr><th scope="row">'+names[k]+'</th><td>'+(k==='C'?'—':yen(x.first))+'</td><td>'+(k==='C'?yen(x.yr)+'/年（料金）':(Math.round(x.w*10)/10)+'W・'+yen(x.yr)+'/年')+'</td><td>'+(k==='C'||!x.life||x.life>Y?'—':yen(x.repl)+'（'+x.life+'年目）')+'</td><td><strong>'+yen(x.at(Y))+'</strong></td></tr>';}).join('');
    var yearsHead='', yearsRows='';
    for(var yy=1;yy<=Y;yy++) yearsHead+='<th>'+yy+'年目</th>';
    keys.forEach(function(k){ var t='<tr><th scope="row">'+names[k]+'</th>'; for(var yy=1;yy<=Y;yy++) t+='<td>'+yen(r[k].at(yy))+'</td>'; yearsRows+=t+'</tr>'; });
    var bars=keys.map(function(k){return '<div class="sg-bar"><span>'+names[k]+'</span><i style="width:'+(r[k].at(Y)/max*100)+'%"></i><b>'+yen(r[k].at(Y))+'</b></div>';}).join('');
    var warn=keys.filter(function(k){return k!=='C'&&r[k].noPower;}).map(function(k){return names[k];});
    var safe='';
    if(r.B&&(n('b_hdd_n')||0)===1&&!(n('b_bk')>0)&&r.A&&(n('a_hdd_n')||0)>=2){
      var hp=n('b_hdd_price')||0, hw=n('b_hdd_w')||0, add=hp+hw*H*365/1000*K*Y+((r.B.life&&r.B.life<=Y)?hp:0);
      safe='<p class="sg-safe"><strong>Bは外付けHDDが1台なので、こわれるとデータが消えます。</strong>Aは2台で、1台こわれても残せる組み方（ミラーリング）ができます。Bに控え用のHDDをもう1台足すと、'+Y+'年で約'+yen(add)+'増えて、Bの総額は約'+yen(r.B.at(Y)+add)+'です。</p>';
    }
    var say=function(id,who){var x=SRC[id]||''; if(x.indexOf('list:')===0) return who+'は、データ表の「'+x.slice(5)+'」（公式の値）。'; if(x==='ex') return who+'の'+$(id).value+'Wは<strong>仮の値</strong>（公式の出典はありません）。'; if(x==='drives') return who+'は、NASの値に含まれるので0W。'; if(x==='ext') return who+'の'+$(id).value+'Wは、${esc(EXT_HDD.name)}の製品ページのエネルギー消費効率から出した値（控えのHDDは、つなぐ時だけなので入れていません）。'; if(x==='extmax') return who+'の'+$(id).value+'Wは、${esc(EXT_HDD.name)}の製品ページの最大消費電力（多めの見積もり）。'; if(x==='input') return who+'は、入力した値。'; return '';};
    var dbl=(DRIVES&&(n('a_hdd_w')||0)>0)?'<strong>NASの値はHDD込みなので、HDDの電力を足すと二重になります。</strong>':'';
    var pnote='<p class="sg-note">電力：'+dbl+say('a_body_w','Aの本体')+say('a_hdd_w','AのHDD')+say('b_body_w','BのミニPC')+(SRC.b_body_w==='ex'?'（ミニPCは、アイドルの公式の値を出していない機種が多いため）':'')+say('b_hdd_w','Bの外付けHDD')+'電力は「くわしく」で変えられます。UPSはAにだけ足しています（Bにも付けるなら、同じ額が足されます）。HDDの買いかえは1回だけ数えます。</p>';
    out.innerHTML='<h2>結果</h2><p class="sg-answer">'+sentence+'</p>'+safe+pnote+bars+
      '<div class="table-wrap"><table><thead><tr><th>案</th><th>最初の機材</th><th>電気代など</th><th>買いかえ</th><th>'+Y+'年の総額</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
      '<details class="sg-years"><summary>年ごとの合計を見る</summary><div class="table-wrap"><table><thead><tr><th>案</th>'+yearsHead+'</tr></thead><tbody>'+yearsRows+'</tbody></table></div></details>'+
      (warn.length?'<p class="sg-note">'+warn.join('・')+'は、消費電力が入っていないので、電気代を0円で計算しています（「くわしく」で入れられます）。</p>':'')+
      '<p class="sg-note">値段は入れた値で計算しています。例の値段のままなら、買う日の値段に変えてください。</p>';
  }
  fill(true);
})();
</script>`;
}
