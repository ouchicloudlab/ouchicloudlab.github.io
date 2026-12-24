// =============================================================
//  「どれを買うか」の診断（/shindan/）
//  決め方は DECIDE（1つの関数）だけ。ページとテスト（scripts/test-shindan.mjs）が同じ物を使う。
// =============================================================
import { CLOUD } from "./tool-pages.mjs";

export const QUESTIONS = [
  { id: "use", q: "何に使いますか？", opts: [["files", "写真や書類を保存して、家族と共有したい"], ["video", "録画や動画を、家のテレビやスマホで見たい"], ["lab", "仮想マシンやいろいろなソフトを試したい"]] },
  { id: "cap", q: "保存したい量は？", opts: [["s", "1TBまで"], ["m", "1〜4TB"], ["l", "4TBより多い"]] },
  { id: "budget", q: "最初に使えるお金は？", opts: [["low", "3万円まで"], ["mid", "3万〜7万円"], ["high", "7万円より多く出せる"]] },
  { id: "place", q: "置き場所と、つけっぱなしにできるか", opts: [["quiet", "寝室や居間に置く（音が気になる）"], ["room", "別の部屋に置いて、1日中つけておける"], ["off", "1日中はつけておきたくない"]] },
  { id: "have", q: "いま持っている物は？", opts: [["pc", "使っていないPCかミニPC"], ["ext", "外付けHDD（ふだんのPCにつないで使う）"], ["none", "どちらもない"]] },
];

// 答えの種類（売りこまない。特定の1機種には決めない）
export const ANSWERS = {
  cloud: { title: "買わなくてよい：クラウドで足ります", buy: false },
  short: { title: "この予算では足りないことがあります：量を減らす・クラウド・ためてから", buy: false },
  ext_own: { title: "買わなくてよい：持っている外付けHDDとPCで足ります（大事な物は、もう1か所に控えを）", buy: false },
  ext_buy: { title: "外付けHDDを2台（1台は控え）だけ買う", buy: true },
  pc_reuse: { title: "手持ちのPC・ミニPCを使う（足りなければ外付けHDDを足す）", buy: false },
  nas2: { title: "2ベイのNAS（HDD 2台で、1台こわれても残せる組み方）", buy: true },
  nas4: { title: "4ベイのNAS（大きな容量と、あとから足せる余裕）", buy: true },
  minipc: { title: "ミニPC＋外付けHDD（動画の変換や、いろいろなソフトに向く）", buy: true },
  used: { title: "中古の法人向けミニPC（費用をおさえて試す）", buy: true },
};

// 決め方。a = { use, cap, budget, place, have }。答えのキーと、理由のキーの並びを返す。
export const DECIDE = `function decide(a){
  var d=decide0(a);
  if(d.ans==='ext_own'&&d.why.indexOf('backup')<0) d.why.push('backup');
  if((d.ans==='nas2'||d.ans==='nas4')&&d.why.indexOf('backup_nas')<0) d.why.push('backup_nas');
  if(['pc_reuse','minipc','used'].indexOf(d.ans)>=0&&a.use!=='lab'&&d.why.indexOf('backup_pc')<0) d.why.push('backup_pc');
  var buy=['ext_buy','nas2','nas4','minipc','used'].indexOf(d.ans)>=0;
  if(a.cap==='l'&&a.budget!=='high'&&(buy||d.ans==='pc_reuse')) d.why.push('over_budget');
  return d;
}
function decide0(a){
  var r=[];
  if(a.use==='files'){
    if(a.cap==='s'){ r.push('cloud_small'); return {ans:'cloud',why:r}; }
    if(a.place==='off'){
      r.push('off');
      if(a.have==='ext'){ r.push('have_ext'); return {ans:'ext_own',why:r}; }
      if(a.have==='pc'){ r.push('have_pc'); return {ans:'pc_reuse',why:r}; }
      if(a.cap==='m'){ r.push('cloud_mid'); return {ans:'cloud',why:r}; }
      r.push('large_off'); return {ans:'ext_buy',why:r};
    }
    if(a.budget==='low'){
      if(a.cap==='l'){ r.push('short_large'); return {ans:'short',why:r}; }
      r.push('budget_low');
      if(a.have==='pc'){ r.push('have_pc'); return {ans:'pc_reuse',why:r}; }
      if(a.have==='ext'){ r.push('have_ext'); return {ans:'ext_own',why:r}; }
      return {ans:'ext_buy',why:r};
    }
    if(a.cap==='l'&&a.budget==='high'){ r.push('large'); return {ans:'nas4',why:r}; }
    r.push('share'); if(a.cap==='l') r.push('large_mid'); return {ans:'nas2',why:r};
  }
  if(a.use==='video'){
    if(a.place==='off'){
      r.push('off_video');
      if(a.have==='ext'){ r.push('have_ext'); return {ans:'ext_own',why:r}; }
      if(a.have==='pc'){ r.push('have_pc'); return {ans:'pc_reuse',why:r}; }
      return {ans:'ext_buy',why:r};
    }
    if(a.have==='pc'){ r.push('have_pc'); return {ans:'pc_reuse',why:r}; }
    if(a.budget==='low'){ if(a.cap==='l'){ r.push('short_large'); return {ans:'short',why:r}; } r.push('budget_low_pc'); return {ans:'used',why:r}; }
    if(a.cap==='l'){ r.push('large'); return {ans:(a.budget==='high'?'nas4':'nas2'),why:r}; }
    r.push('video_pc'); return {ans:'minipc',why:r};
  }
  // lab
  if(a.place==='off') r.push('lab_off');
  if(a.have==='pc'){ r.push('have_pc'); return {ans:'pc_reuse',why:r}; }
  if(a.budget==='low'){ if(a.cap==='l'){ r.push('short_large'); return {ans:'short',why:r}; } r.push('budget_low_pc'); return {ans:'used',why:r}; }
  r.push('lab'); return {ans:'minipc',why:r};
}`;

// 最初の費用。値は /articles/jitaku-server-nyumon/ の「最初にかかるお金」と同じ（1か所の表。記事の値を変えたら、ここも変える）
export const PRICE = { checked: "2026年11月28日", ext: 33000, nas2body: 33000, hdd4: 29990, minipc: 53900, usedMin: 9000, usedMax: 18000, cloud: CLOUD.value };
export const CAP = { low: 30000, mid: 70000, high: null };
export const BUDGET_LABEL = { low: "3万円まで", mid: "3万〜7万円", high: "7万円より多く" };

// 答えの構成の費用・予算を超えるか・予算の中でできること。ページとテストが同じ物を使う（P＝PRICE、C＝CAP）
export const COST = `function yen(n){return n.toLocaleString('ja-JP')+'円';}
function cost(d,a){
  var e=P.ext;
  switch(d.ans){
    case 'cloud': return {min:0,max:0,parts:'機材は買わない（クラウドの2TBのプランは月'+yen(P.cloud)+'）'};
    case 'short': return {min:0,max:0,parts:'まだ買わない'};
    case 'ext_own': return {min:0,max:0,parts:'持っている物を使う（控えの2台目を足すと、4TBの例で'+yen(e)+'）'};
    case 'pc_reuse': return {min:0,max:0,parts:'持っている物を使う（外付けHDDを足すと、4TBの例で'+yen(e)+'）'};
    case 'ext_buy': return {min:e*2,max:e*2,parts:'外付けHDD 4TB（HD-LE4U3-BB）×2 ＝ '+yen(e)+'×2'};
    case 'nas2': var n=P.nas2body+P.hdd4*2+e; return {min:n,max:n,parts:'DS223j ＋ WD Red Plus 4TB×2 ＋ 控えの外付けHDD ＝ '+yen(P.nas2body)+'＋'+yen(P.hdd4*2)+'＋'+yen(e)};
    case 'nas4': var m=P.nas2body+P.hdd4*2+e; return {min:m,max:null,parts:'4ベイの本体とHDD（2ベイの例の'+yen(m)+'より高くなります）'};
    case 'minipc': return {min:P.minipc+e,max:P.minipc+e,parts:'MINI-S13 Pro ＋ 外付けHDD 4TB ＝ '+yen(P.minipc)+'＋'+yen(e)};
    case 'used': if(a.use==='lab') return {min:P.usedMin,max:P.usedMax,parts:'中古の法人向けミニPC（記事の6機種で約'+yen(P.usedMin)+'〜'+yen(P.usedMax)+'）'};
      return {min:P.usedMin+e,max:P.usedMax+e,parts:'中古の法人向けミニPC（約'+yen(P.usedMin)+'〜'+yen(P.usedMax)+'）＋ 録画をためる外付けHDD 4TB（'+yen(e)+'）'};
  }
}
function alt(d,a){
  var e=P.ext;
  if(d.ans==='ext_buy') return 'いまは買わずに、クラウドの2TBのプラン（最初の費用0円・月'+yen(P.cloud)+'）に入る量なら、そこで始めて、予算がたまってから外付けHDDを2台にする形があります。外付けHDDを1台だけ先に買う形もあります（4TBの例で'+yen(e)+'）。2台目ができるまでは、大事な物をクラウドなど、もう1か所にも置いてください。';
  if(d.ans==='nas2') return '外付けHDDを2台（1台は控え。4TBの例で'+yen(e*2)+'）にして、ふだんのPCにつないで使う形があります。1日中つけておく共有は、予算がたまってからNASにしてください。';
  if(d.ans==='minipc') return 'ミニPCだけ先に買う形があります（'+yen(P.minipc)+'）。'+(a.use==='video'?'録画をためる外付けHDDは、量が増えてから足してください（4TBの例で'+yen(e)+'）。それまでの録画は、ミニPCの中だけに置かず、大事な物はもう1か所にも控えを。':'外付けHDDは、要るようになってから足してください。')+'費用をもっとおさえるなら、中古の法人向けミニPC（約'+yen(P.usedMin)+'〜'+yen(P.usedMax)+'）もあります。';
  if(d.ans==='used') return '中古のミニPCだけ先に買い（約'+yen(P.usedMin)+'〜'+yen(P.usedMax)+'）、録画をためる外付けHDDは、予算がたまってから足す形があります。中古は保証が短いことが多いので、大事な録画は、ミニPCの中だけに置かず、もう1か所にも控えを。';
  return '';
}
function judge(d,a){
  var c=cost(d,a), cap=C[a.budget]; if(cap==null) cap=Infinity;
  var mx=c.max==null?Infinity:c.max;
  return {c:c, cap:cap, over:mx>cap, sure:c.min>cap, alt:alt(d,a)};
}`;

export const WHY = {
  cloud_small: `1TBまでなら、クラウドの2TBのプランで足ります（例：${CLOUD.title}で月${CLOUD.value.toLocaleString("ja-JP")}円、${CLOUD.checked}確認）。機材を買う・置く・こわれたら直す手間がありません。`,
  cloud_mid: `1日中つけておかないなら、家に置く機材より、クラウドのほうが使いやすい場合が多いです。2TB・5TBのプランがあるので、容量に足りるプランの料金で、5年の総額を比べてください。`,
  off: "1日中つけておかないなら、いつでも外から見られるNASの良さは生かしにくいです。",
  off_video: "1日中つけておかないなら、見る時だけ、PCに外付けHDDをつなぐ形で足ります。",
  have_pc: "使っていないPC・ミニPCがあるなら、まずそれを使うと、本体を買う費用がかかりません。古いPCは電力が大きいことがあるので、電気代は総額の計算で確かめてください。",
  have_ext: "持っている外付けHDDを使えます。控えのためにもう1台あると、1台こわれてもデータが残ります。",
  large_off: "4TBより多いと、クラウドの料金が高くなりやすいので、外付けHDDを2台（1台は控え）にするほうが安く済むことが多いです。",
  budget_low: "3万円までだと、NAS本体とHDD 2台をそろえるのは難しいことが多いです。外付けHDD 2台で、1台を控えにする形から始められます。",
  budget_low_pc: "3万円までなら、中古の法人向けミニPCで始める方法があります。新品より電力が大きいことがあるので、電気代も見てください。",
  share: "家族と共有して1日中動かすなら、HDD 2台で1台こわれても残せる2ベイのNASが向いています。",
  large: "4TBより多く保存するなら、ベイの多いNASのほうが、あとからHDDを足しやすいです。",
  large_mid: "4TBより多くても、2ベイに大きめのHDDを2台入れれば足ります。予算が増えたら4ベイも比べてください。",
  video_pc: "動画の変換（スマホ向けに小さくするなど）をするなら、CPUに余裕のあるミニPCのほうが向いています。",
  lab: "仮想マシンやいろいろなソフトを試すなら、メモリを増やせるミニPCが向いています。",
  backup: "外付けHDDが1台だけだと、こわれるとデータが消えます。大事な物は、もう1か所（2台目の外付けHDDかクラウド）に控えを取ってください。",
  short_large: "4TBより多く保存する分のHDDと本体を、3万円までにそろえるのは難しいことがあります。保存する量を減らす、クラウドの大きいプランにする、予算をためてから買う、のどれかを考えてください。",
  over_budget: "4TBより多い容量のHDDは値段が高めで、この答えの物をそろえると、予算を超えることがあります。買う日の値段で、5年間の総額の計算に入れて確かめてください。",
  backup_nas: "HDD 2台で1台こわれても残せる組み方でも、まちがって消した時や、本体ごとこわれた時は、データが消えます。大事な物は、外付けHDDかクラウドにも控えを取ってください。",
  backup_pc: "PCのディスクだけに置くと、こわれた時にデータが消えます。大事な物は、もう1か所に控えを取ってください。",
  lab_off: "試す時だけつければよいので、1日中つけておかなくても使えます。電気代は、つけている時間を総額の計算に入れて確かめてください。",
};

export const PLACE_NOTE = {
  quiet: "寝室や居間に置くなら、HDDの動く音と振動に気をつけてください。データ表の「騒音」の列で、公表されている値を見られます（公表なしの機種もあります）。",
};

// 答えごとの次の一歩（データ表と総額へ）
export const NEXT = {
  cloud: [["/sogaku/", "5年間の総額で、クラウドと外付けHDD・NASを比べる"]],
  short: [["/sogaku/", "量や予算を変えて、5年間の総額を比べる"]],
  ext_own: [["/sogaku/", "5年間の総額で、クラウドとも比べる"], ["/data/#cat-hdd", "HDDの公式の値（データ表）"]],
  ext_buy: [["/data/#cat-hdd", "HDDの公式の値（データ表）"], ["/sogaku/", "5年間の総額で、NAS・クラウドと比べる"]],
  pc_reuse: [["/sogaku/", "手持ちのPCの電力を入れて、5年間の電気代を出す"], ["/articles/nas-backup-3-2-1-rule-guide/", "控えの取り方（3-2-1のバックアップ）"]],
  nas2: [["/data/#cat-nas", "NASの公式の値（データ表。ベイ数・電力・騒音）"], ["/sogaku/", "5年間の総額で、クラウドとも比べる"], ["/articles/nas-backup-3-2-1-rule-guide/", "NASの控えの取り方（3-2-1のバックアップ）"]],
  nas4: [["/data/#cat-nas", "NASの公式の値（データ表。4ベイの機種）"], ["/sogaku/", "5年間の総額で比べる"], ["/articles/nas-backup-3-2-1-rule-guide/", "NASの控えの取り方（3-2-1のバックアップ）"]],
  minipc: [["/data/#cat-minipc", "ミニPCの公式の値（データ表）"], ["/sogaku/", "5年間の総額で、NASとも比べる"], ["/articles/nas-backup-3-2-1-rule-guide/", "控えの取り方（3-2-1のバックアップ）"]],
  used: [["/articles/used-business-mini-pc-home-server-guide/", "中古の法人向けミニPCの選び方"], ["/sogaku/", "5年間の電気代を出す"], ["/articles/nas-backup-3-2-1-rule-guide/", "控えの取り方（3-2-1のバックアップ）"]],
};

const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function costTable() {
  const P = PRICE, C = CAP;
  const f = new Function("P", "C", `${COST}; return { cost, judge };`)(P, C);
  const rows = [["cloud", {}], ["short", {}], ["ext_own", {}], ["pc_reuse", {}], ["ext_buy", {}], ["nas2", {}], ["nas4", {}], ["minipc", {}], ["used", { use: "lab" }], ["used", { use: "video" }]];
  const amt = (c) => c.max == null ? `${c.min.toLocaleString("ja-JP")}円より高い` : c.min === c.max ? `${c.min.toLocaleString("ja-JP")}円` : `${c.min.toLocaleString("ja-JP")}〜${c.max.toLocaleString("ja-JP")}円`;
  const fits = (c) => ["low", "mid", "high"].filter((b) => C[b] == null || (c.max != null && c.max <= C[b])).map((b) => BUDGET_LABEL[b]).join("・") || "—";
  return `<div class="table-wrap"><table><thead><tr><th>答え</th><th>買う物</th><th>最初の費用</th><th>予算の中に入る答え</th></tr></thead><tbody>${rows.map(([k, a]) => { const c = f.cost({ ans: k }, a); return `<tr><td>${esc(ANSWERS[k].title.split("（")[0].split("：")[0])}${k === "used" ? (a.use === "lab" ? "（試す用途）" : "（動画）") : ""}</td><td>${esc(c.parts)}</td><td>${esc(amt(c))}</td><td>${esc(fits(c))}</td></tr>`; }).join("")}</tbody></table></div>`;
}

export function shindanPageBody() {
  const qs = QUESTIONS.map((q, i) => `
  <fieldset class="sd-q"><legend>${i + 1}. ${esc(q.q)}</legend>
    ${q.opts.map(([v, t]) => `<label><input type="radio" name="${q.id}" value="${v}"> ${esc(t)}</label>`).join("\n    ")}
  </fieldset>`).join("");
  return `
<article class="page">
  <nav class="breadcrumb"><a href="/">ホーム</a> › <span>どれを買うかの診断</span></nav>
  <h1>自宅サーバー、どれを買う？（買わなくてよい場合も）</h1>
  <div class="article-body">
  <p>5つの質問に答えると、<strong>買わなくてよい</strong>場合も含めて、向いている形と、そうなる理由を出します。特定の商品はすすめません。答えの下から、<a href="/data/">機材のデータ表</a>と<a href="/sogaku/">5年間の総額</a>で、数字を確かめられます。</p>
  <form id="sd" class="sd-form" onsubmit="return false">${qs}
  </form>
  <div id="sd-out" aria-live="polite"><p class="sd-note">5つの質問に答えると、ここに答えが出ます。</p></div>
  <h2>答えごとの最初の費用（目安）</h2>
  <p>${esc(PRICE.checked)}時点の価格の目安です。4TBの構成で、控えのHDDも入れています。内わけと電気代は、<a href="/articles/jitaku-server-nyumon/">自宅サーバー入門</a>の「最初にかかるお金」と同じ値です。答えた予算を超えるときは、答えの上に「予算を超えます」と金額、予算の中でできる形を出します。</p>
  ${costTable()}
  <h2>この診断の決め方</h2>
  <p>答えは、用途・容量・予算・置き場所・持っている物から、決まった順で選びます（下の表）。当サイトで機材を動かして測った結果ではありません。値段や容量の線（1TB・4TB・3万円・7万円）は、当サイトが選ぶための目安です。</p>
  <ul>
    <li>写真や書類で1TBまで → クラウド（買わなくてよい）</li>
    <li>1日中つけておかない → 外付けHDD（持っていれば買わなくてよい）か、クラウド</li>
    <li>予算が3万円まで → 手持ちのPC・外付けHDD、中古の法人向けミニPC、外付けHDD 2台（4TBの例で66,000円なので、予算を超えると出します）</li>
    <li>家族と共有して1日中動かす → 2ベイのNAS（4TBより多く、予算に余裕があれば4ベイ）</li>
    <li>動画の変換や、いろいろなソフトを試す → ミニPC（手持ちのPCがあれば、まずそれ）</li>
  </ul>
  </div>
</article>
<script>
(function(){
  ${DECIDE}
  var P=${JSON.stringify(PRICE)}, C=${JSON.stringify(CAP)}, BL=${JSON.stringify(BUDGET_LABEL)};
  ${COST}
  var ANS=${JSON.stringify(ANSWERS)}, WHY=${JSON.stringify(WHY)}, NEXT=${JSON.stringify(NEXT)}, PLACE=${JSON.stringify(PLACE_NOTE)};
  function val(n){var e=document.querySelector('#sd input[name="'+n+'"]:checked');return e?e.value:null;}
  function show(){
    var a={use:val('use'),cap:val('cap'),budget:val('budget'),place:val('place'),have:val('have')};
    var left=Object.keys(a).filter(function(k){return !a[k];}).length;
    if(left){ document.getElementById('sd-out').innerHTML='<p class="sd-note">あと'+left+'つ答えると、ここに答えが出ます。</p>'; return false; }
    var d=decide(a), A=ANS[d.ans];
    var why=d.why.map(function(k){return '<li>'+WHY[k]+'</li>';}).join('');
    var place=(PLACE[a.place]&&A.buy&&d.ans!=='cloud')?'<p class="sd-note">'+PLACE[a.place]+'</p>':'';
    var j=judge(d,a), c=j.c;
    var amount=c.max==null?'2ベイの例の'+yen(c.min)+'より高い':(c.min===c.max?'約'+yen(c.min):'約'+yen(c.min)+'〜'+yen(c.max));
    var over=j.over?'<div class="sd-over"><p><strong>答えた予算（'+BL[a.budget]+'）を'+(j.sure?'超えます':'超えることがあります')+'。</strong>下の答えの構成は'+amount+'です（'+P.checked+'の価格の目安）。</p>'+(j.alt?'<p><strong>予算の中でできること：</strong>'+j.alt+'</p>':'')+'</div>':'';
    var costp='<p><strong>最初の費用：</strong>'+c.parts+(c.max===0?'':'（'+amount+'）')+'。'+P.checked+'の価格の目安です。</p>';
    var next=NEXT[d.ans].map(function(x){return '<li><a href="'+x[0]+'">'+x[1]+'</a></li>';}).join('');
    document.getElementById('sd-out').innerHTML='<div class="sd-answer" tabindex="-1">'+over+'<p class="sd-label">答え</p><h2>'+A.title+'</h2>'+costp+'<p><strong>なぜ：</strong></p><ul>'+why+'</ul>'+place+'<p><strong>次に確かめること：</strong></p><ul>'+next+'</ul></div>';
  }
  var shown=false;
  document.querySelectorAll('#sd input').forEach(function(i){i.addEventListener('change',function(){ var ok=show(); if(ok!==false&&!shown){ shown=true; document.getElementById('sd-out').scrollIntoView({behavior:'smooth',block:'start'}); } });});
})();
</script>`;
}
