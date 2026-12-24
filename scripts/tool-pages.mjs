// =============================================================
//  機材のデータ表（/data/）と、5年間の総額（/sogaku/）
//  データは src/data/equipment/*.json（1つの値ごとに出典と確認日）。
//  JavaScript がなくても読める表をビルド時に作り、並べかえと計算だけを JS で足す。
// =============================================================
import fs from "node:fs";
import path from "node:path";

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const CATEGORIES = {
  minipc: { label: "ミニPC", cols: ["cpu", "ram_max_gb", "m2_slots", "lan", "power_off_w", "power_idle_w", "power_access_w", "power_max_w", "size_mm", "weight_kg", "noise_db", "warranty"] },
  nas: { label: "NAS", cols: ["bays", "cpu", "ram_std_gb", "ram_max_gb", "lan", "power_sleep_w", "power_idle_w", "power_access_w", "noise_db", "size_mm", "weight_kg", "warranty"] },
  hdd: { label: "HDD", cols: ["capacity_tb", "rpm", "cache_mb", "workload_tb_yr", "mtbf_h", "power_sleep_w", "power_idle_w", "power_access_w", "noise_db", "warranty"] },
  ups: { label: "UPS", cols: ["va", "w", "waveform", "runtime", "ups_self_w", "ups_self_fullload_w", "battery_replace", "size_mm", "weight_kg", "warranty"] },
  switch: { label: "スイッチ", cols: ["ports", "poe_budget_w", "fan", "power_sleep_w", "power_idle_w", "power_max_w", "size_mm", "weight_kg", "warranty"] },
};

export const LABELS = {
  cpu: "CPU", ram_std_gb: "メモリ（標準）", ram_max_gb: "メモリ（上限）", m2_slots: "M.2の数", lan: "LAN", bays: "ベイ数",
  power_sleep_w: "消費電力：HDD休止・スタンバイ", power_idle_w: "消費電力：アイドル", power_access_w: "消費電力：動作時",
  power_max_w: "消費電力：最大", ups_self_w: "本体の消費（無負荷）", ups_self_fullload_w: "本体の消費（定格・全負荷）", power_off_w: "消費電力：電源オフ", size_mm: "大きさ（幅×奥行×高さ）", weight_kg: "重さ",
  noise_db: "騒音", warranty: "保証", capacity_tb: "容量", rpm: "回転数", cache_mb: "キャッシュ", workload_tb_yr: "年間ワークロード",
  mtbf_h: "MTBF", va: "出力（VA）", w: "出力（W）", waveform: "出力の波形", runtime: "給電できる時間（公式の目安）",
  battery_replace: "電池の交換", ports: "口の数と速さ", poe_budget_w: "PoEの給電の合計", fan: "ファン",
};

// 数で並べかえる列（条件のちがう値は別の列なので、同じ列の中だけで並ぶ）
const NUMERIC = new Set(["ram_std_gb", "ram_max_gb", "m2_slots", "bays", "power_sleep_w", "power_idle_w", "power_access_w", "power_max_w", "ups_self_w", "weight_kg", "noise_db", "capacity_tb", "rpm", "cache_mb", "workload_tb_yr", "mtbf_h", "va", "w", "poe_budget_w"]);

export function loadEquipment(root) {
  const dir = path.join(root, "src", "data", "equipment");
  if (!fs.existsSync(dir)) return [];
  const all = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json")).sort()) {
    const arr = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    for (const m of arr) { if (m.category === "mini_pc") m.category = "minipc"; all.push(m); }
  }
  // 公式のページを開けなかった機種（値が1つも取れていない機種）は、公開する表に入れない
  return all.filter((m) => !m.exclude && Object.values(m.values || {}).some((v) => v.status === "ok"));
}

function cell(m, key) {
  const v = (m.values || {})[key];
  if (!v) return { html: `<span class="dt-na">—</span>`, sort: "", cond: "" };
  const src = (m.sources || {})[v.source] || {};
  const cite = src.url
    ? ` <a class="dt-src" href="${esc(src.url)}" target="_blank" rel="noopener" title="${esc(src.title || "出典")}（${esc(v.checked || "")}確認）">出典</a>`
    : "";
  if (v.status === "not_published") {
    return { html: `<span class="dt-np">公表なし</span>${cite}${v.note ? `<span class="dt-cond">${esc(v.note)}</span>` : ""}`, sort: "", cond: "" };
  }
  if (v.status !== "ok") return { html: `<span class="dt-na">確認できず</span>`, sort: "", cond: "" };
  const val = `${esc(v.value)}${v.unit ? `<span class="dt-unit">${esc(v.unit)}</span>` : ""}`;
  const cond = v.condition ? `<span class="dt-cond">${esc(v.condition)}</span>` : "";
  const note = v.note ? `<span class="dt-cond">${esc(v.note)}</span>` : "";
  const num = NUMERIC.has(key) && typeof v.value === "number" ? v.value : "";
  return { html: `${val}${cite}${cond}${note}`, sort: num, cond: v.condition || "" };
}

export function dataPageBody(models) {
  const tabs = Object.entries(CATEGORIES)
    .filter(([c]) => models.some((m) => m.category === c))
    .map(([c, d]) => `<a href="#cat-${c}">${d.label}（${models.filter((m) => m.category === c).length}）</a>`)
    .join(" ");
  let sections = "";
  let checked = new Set();
  for (const [c, def] of Object.entries(CATEGORIES)) {
    const ms = models.filter((m) => m.category === c);
    if (!ms.length) continue;
    const cols = def.cols.filter((k) => ms.some((m) => (m.values || {})[k]));
    const head = cols
      .map((k) => `<th${NUMERIC.has(k) ? ` data-sort="num"` : ""}>${esc(LABELS[k] || k)}${NUMERIC.has(k) ? ` <button type="button" class="dt-sortbtn" aria-label="${esc(LABELS[k] || k)}で並べかえ">⇅</button>` : ""}</th>`)
      .join("");
    const rows = ms
      .map((m) => {
        Object.values(m.values || {}).forEach((v) => v.checked && checked.add(v.checked));
        const tds = cols.map((k) => { const x = cell(m, k); return `<td data-v="${x.sort}" data-c="${esc(x.cond)}">${x.html}</td>`; }).join("");
        return `<tr><th scope="row">${esc(m.maker)} ${esc(m.model)}</th>${tds}</tr>`;
      })
      .join("\n");
    // 公表なしの数（列ごと）
    const np = cols
      .map((k) => [k, ms.filter((m) => (m.values || {})[k]?.status === "not_published").length])
      .filter(([, n]) => n > 0)
      .map(([k, n]) => `${esc(LABELS[k] || k)} ${n}機種`)
      .join("、");
    sections += `
<section id="cat-${c}" class="dt-section">
  <h2>${def.label}</h2>
  <div class="table-wrap"><table class="dt-table">
    <thead><tr><th>機種</th>${head}</tr></thead>
    <tbody>
${rows}
    </tbody>
  </table></div>
  ${np ? `<p class="table-note">公表なし：${np}（メーカーの公式の資料に、その項目が書かれていない数）。</p>` : ""}
</section>`;
  }
  const dates = [...checked].sort();
  return `
<article class="page">
  <nav class="breadcrumb"><a href="/">ホーム</a> › <span>機材のデータ表</span></nav>
  <h1>自宅サーバーの機材のデータ表（公式の値だけ）</h1>
  <div class="article-body">
  <p>ミニPC・NAS・HDD・UPS・スイッチの仕様を、<strong>メーカーの公式ページと公式の仕様書の値だけ</strong>で並べた表です。値ごとに「出典」のリンクと確認日を付けています。公式の資料に書かれていない項目は「公表なし」としています。価格は日によって変わるため、この表には入れていません。</p>
  <p>消費電力は、メーカーによって測る条件が違います（HDD休止、アイドル、動作時など）。そのため、<strong>条件ごとに別の列</strong>にしています。並べかえ（⇅）は、同じ列の中でも<strong>測る条件が同じ値どうしをまとめて</strong>、その中で並べます（騒音のように、条件が機種ごとに違う列もあります）。UPSの「本体の消費（無負荷）」は、つないだ機器の電力ではなく、UPSそのものが使う電力です。</p>
  <p class="dt-tabs">${tabs}</p>
  ${sections}
  <h2>この表の作り方</h2>
  <ul>
    <li>値は、メーカーの公式サイトの仕様ページと、公式の仕様書（PDF）から写しています。販売店・価格比較・レビューのサイトの値は使っていません。当サイトで機材を動かして測った値ではありません。</li>
    <li>確認日：${dates.length ? esc(dates[0]) + (dates.length > 1 ? `〜${esc(dates[dates.length - 1])}` : "") : "—"}。値が変わることがあるので、買う前に出典のページを開いて確かめてください。</li>
    <li>日本向けでない資料の値には、その旨を書いています（例：「日本向けは未確認」）。</li>
    <li>公式のページを開けなかった機種は、この表に入れていません。</li>
    <li>間違いに気づいたら、<a href="/contact/">お問い合わせ</a>から知らせてください。出典を確かめて直し、確認日を更新します。</li>
  </ul>
  <p>この表の消費電力を使って、5年間の電気代と総額を比べられます：<a href="/sogaku/">自宅サーバーの5年間の総額</a></p>
  </div>
</article>
<script>
document.querySelectorAll('.dt-table').forEach(function(t){
  t.querySelectorAll('.dt-sortbtn').forEach(function(b){
    b.addEventListener('click',function(){
      var th=b.closest('th'); var i=Array.prototype.indexOf.call(th.parentNode.children,th);
      var tb=t.tBodies[0]; var rows=Array.prototype.slice.call(tb.rows);
      var asc=th.getAttribute('data-dir')!=='asc';
      t.querySelectorAll('th').forEach(function(x){x.removeAttribute('data-dir');});
      th.setAttribute('data-dir',asc?'asc':'desc');
      // 測る条件のちがう値を混ぜないよう、条件ごとにまとめて、その中で並べる
      var order={}; rows.forEach(function(r){var c=r.cells[i].getAttribute('data-c'); if(r.cells[i].getAttribute('data-v')!==''&&!(c in order)) order[c]=Object.keys(order).length;});
      rows.sort(function(a,b){
        var x=a.cells[i].getAttribute('data-v'), y=b.cells[i].getAttribute('data-v');
        if(x===''&&y==='')return 0; if(x==='')return 1; if(y==='')return -1;
        var ca=order[a.cells[i].getAttribute('data-c')], cb=order[b.cells[i].getAttribute('data-c')];
        if(ca!==cb)return ca-cb;
        return asc?(+x-+y):(+y-+x);
      });
      rows.forEach(function(r){tb.appendChild(r);});
    });
  });
});
</script>`;
}

// 5年間の総額で選べる消費電力（データ表の値。条件の名前つき）
function powerOptions(models, cats) {
  const out = [];
  for (const m of models.filter((x) => cats.includes(x.category))) {
    for (const k of ["power_sleep_w", "power_idle_w", "power_access_w"]) {
      const v = (m.values || {})[k];
      if (v && v.status === "ok" && typeof v.value === "number") {
        out.push({ label: `${m.maker} ${m.model}：${LABELS[k].replace("消費電力：", "")}${v.condition ? `（${v.condition}）` : ""} ${v.value}W`, w: v.value });
      }
    }
  }
  return out;
}

export function sogakuPageBody(models, elec) {
  const opt = (arr) => `<option value="">データ表から選ぶ（任意）</option>` + arr.map((o) => `<option value="${o.w}">${esc(o.label)}</option>`).join("");
  const nasOpt = opt(powerOptions(models, ["nas"]));
  const pcOpt = opt(powerOptions(models, ["minipc"]));
  const hddOpt = opt(powerOptions(models, ["hdd"]));
  const upsOpt = `<option value="">データ表から選ぶ（任意）</option>` + models.filter((m) => m.category === "ups" && m.values?.ups_self_w?.status === "ok" && typeof m.values.ups_self_w.value === "number")
    .map((m) => `<option value="${m.values.ups_self_w.value}">${esc(m.maker)} ${esc(m.model)}：本体の消費（${esc(m.values.ups_self_w.condition || "無負荷")}） ${m.values.ups_self_w.value}W</option>`).join("");
  const num = (id, label, val = "", unit = "", hint = "") =>
    `<label class="sg-field"><span>${label}</span><input type="number" min="0" step="any" id="${id}" value="${val}" inputmode="decimal"> <span class="sg-unit">${unit}</span>${hint ? `<small>${hint}</small>` : ""}</label>`;
  return `
<article class="page">
  <nav class="breadcrumb"><a href="/">ホーム</a> › <span>自宅サーバーの5年間の総額</span></nav>
  <h1>自宅サーバーの5年間の総額：NAS・ミニPC・クラウドを比べる</h1>
  <div class="article-body">
  <p>機材の値段、HDD、UPS、電気代、HDDの買いかえを入れて、<strong>NAS／ミニPC＋外付けHDD／クラウドだけ</strong>の3つを、同じ年数で比べます。値段は日によって変わるので、<strong>空欄に、買う日の値段を入れてください</strong>。消費電力は、<a href="/data/">機材のデータ表</a>の公式の値から選べます。</p>

  <form id="sg" class="sg-form" onsubmit="return false">
  <fieldset><legend>共通</legend>
    ${num("years", "使う年数", 5, "年")}
    ${num("hours", "1日に動かす時間", 24, "時間")}
    ${num("price_kwh", "電気代の単価", elec.value, "円/kWh", `既定は<a href="${esc(elec.url)}" target="_blank" rel="noopener">${esc(elec.title)}</a>の目安単価（${esc(elec.note)}、${esc(elec.checked)}確認）。自分の契約の単価に変えられます。`)}
  </fieldset>
  <fieldset><legend>A：NAS</legend>
    ${num("a_body", "本体の値段", "", "円")}
    <label class="sg-field"><span>本体の消費電力</span><select data-to="a_body_w">${nasOpt}</select></label>
    ${num("a_body_w", "本体の消費電力", "", "W", "HDDを除いた本体の電力を入れます。データ表のNASの値は、HDDやドライブを入れた状態で測った値のことがあります（選んだ値のかっこ内の条件と、出典の注記を見てください）。HDD込みの値を選んだときは、下の「HDD 1台の消費電力」を0にします。")}
    ${num("a_hdd_n", "HDDの台数", 2, "台")}
    ${num("a_hdd_price", "HDD 1台の値段", "", "円")}
    <label class="sg-field"><span>HDD 1台の消費電力</span><select data-to="a_hdd_w">${hddOpt}</select></label>
    ${num("a_hdd_w", "HDD 1台の消費電力", "", "W")}
    ${num("a_hdd_life", "HDDを買いかえる年", "", "年目", "空欄なら買いかえない。例：4 と入れると、4年目に同じ値段で全部を買いかえる計算。")}
    ${num("a_ups", "UPSの値段（使わなければ空欄）", "", "円")}
    <label class="sg-field"><span>UPS本体の消費</span><select data-to="a_ups_w">${upsOpt}</select></label>
    ${num("a_ups_w", "UPS本体の消費", "", "W")}
  </fieldset>
  <fieldset><legend>B：ミニPC＋外付けHDD</legend>
    ${num("b_body", "ミニPCの値段", "", "円")}
    <label class="sg-field"><span>ミニPCの消費電力</span><select data-to="b_body_w">${pcOpt}</select></label>
    ${num("b_body_w", "ミニPCの消費電力", "", "W")}
    ${num("b_hdd_n", "外付けHDDの台数", 1, "台")}
    ${num("b_hdd_price", "外付けHDD 1台の値段", "", "円")}
    ${num("b_hdd_w", "外付けHDD 1台の消費電力", "", "W", "外付けHDDは、ケースや電源アダプターの分も入れた値を、製品の仕様で確かめてください。")}
    ${num("b_hdd_life", "HDDを買いかえる年", "", "年目")}
  </fieldset>
  <fieldset><legend>C：クラウドだけ</legend>
    ${num("c_month", "月の料金", "", "円/月", "使いたい容量のプランの料金を、サービスの公式の料金表で確かめて入れます。")}
  </fieldset>
  </form>

  <div id="sg-out" aria-live="polite"><p>値段を入れると、ここに結果が出ます。</p></div>

  <h2>計算のしかた</h2>
  <ul>
    <li>1年の電気代（円）＝ 消費電力（W）× 1日に動かす時間 × 365 ÷ 1,000 × 電気代の単価（円/kWh）</li>
    <li>A・B の消費電力 ＝ 本体 ＋ HDD 1台の電力 × 台数（A は UPS 本体の消費も足す）</li>
    <li>総額 ＝ 最初の機材の値段 ＋ 1年の電気代 × 年数 ＋ 買いかえの費用（買いかえる年が年数の中にあるとき、HDDの値段×台数）</li>
    <li>C の総額 ＝ 月の料金 × 12 × 年数</li>
    <li>消費電力は一定として計算します。実際は、使い方（HDDが休む時間など）で上下します。値段・電気代の単価・料金は、入れた値をそのまま使います。</li>
  </ul>
  <p>当サイトで機材を動かして測った値ではありません。消費電力の公式の値は、<a href="/data/">機材のデータ表</a>に出典つきで載せています。</p>
  </div>
</article>
<script>
(function(){
  var $=function(id){return document.getElementById(id);};
  var n=function(id){var v=parseFloat($(id).value);return isFinite(v)?v:null;};
  document.querySelectorAll('#sg select[data-to]').forEach(function(s){s.addEventListener('change',function(){if(s.value!==''){$(s.getAttribute('data-to')).value=s.value;calc();}});});
  document.querySelectorAll('#sg input').forEach(function(i){i.addEventListener('input',calc);});
  var yen=function(x){return Math.round(x).toLocaleString('ja-JP')+'円';};
  function plan(p,Y,H,K){
    var body=n(p+'_body'), hn=n(p+'_hdd_n')||0, hp=n(p+'_hdd_price'), bw=n(p+'_body_w'), hw=n(p+'_hdd_w')||0, life=n(p+'_hdd_life');
    var ups=p==='a'?(n('a_ups')||0):0, upsw=p==='a'?(n('a_ups_w')||0):0;
    if(body===null||bw===null||(hn>0&&hp===null))return null;
    var w=bw+hw*hn+upsw, kwh=w*H*365/1000, yr=kwh*K;
    var first=body+(hp||0)*hn+ups, repl=(life&&life>=1&&life<=Y)?(hp||0)*hn:0;
    return {w:w,kwh:kwh,yr:yr,first:first,repl:repl,total:first+yr*Y+repl};
  }
  function calc(){
    var Y=n('years')||0,H=n('hours')||0,K=n('price_kwh')||0, out=$('sg-out');
    var r={A:plan('a',Y,H,K),B:plan('b',Y,H,K)}, c=n('c_month');
    r.C=c===null?null:{total:c*12*Y,first:0,yr:0,repl:0,w:0,kwh:0};
    var names={A:'A：NAS',B:'B：ミニPC＋外付けHDD',C:'C：クラウドだけ'};
    var keys=Object.keys(r).filter(function(k){return r[k];});
    if(!keys.length){out.innerHTML='<p>値段を入れると、ここに結果が出ます。A・Bは本体の値段と消費電力、HDDを使うならHDDの値段が要ります。</p>';return;}
    var max=Math.max.apply(null,keys.map(function(k){return r[k].total;}))||1;
    var rows=keys.map(function(k){var x=r[k];return '<tr><th scope="row">'+names[k]+'</th><td>'+(k==='C'?'—':yen(x.first))+'</td><td>'+(k==='C'?'—':(Math.round(x.w*10)/10)+'W・'+Math.round(x.kwh)+'kWh/年・'+yen(x.yr)+'/年')+'</td><td>'+(k==='C'?'—':yen(x.repl))+'</td><td><strong>'+yen(x.total)+'</strong></td></tr>';}).join('');
    var bars=keys.map(function(k){return '<div class="sg-bar"><span>'+names[k]+'</span><i style="width:'+(r[k].total/max*100)+'%"></i><b>'+yen(r[k].total)+'</b></div>';}).join('');
    var best=keys.slice().sort(function(a,b){return r[a].total-r[b].total;})[0];
    out.innerHTML='<h2>'+Y+'年間の総額</h2><div class="table-wrap"><table><thead><tr><th>案</th><th>最初の機材</th><th>電気代</th><th>買いかえ</th><th>総額</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+bars+'<p>入れた条件では、<strong>'+names[best]+'</strong>がいちばん安い計算です（'+keys.length+'案のうち）。値段や年数を変えると、順番が入れかわることがあります。</p>';
  }
  calc();
})();
</script>`;
}
