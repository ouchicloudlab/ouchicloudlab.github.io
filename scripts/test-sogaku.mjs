// 5年間の総額（/sogaku/）の点検。データ表から選べる電力と、HDD込みのNASでHDDの電力を二重に足さない仕組み（DRIVES）を確かめる。
// 使い方：node scripts/test-sogaku.mjs   （1つでも外れたら、外れた数を出して止まる）
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadEquipment, powerOptions, sogakuPageBody, PRICE } from "./tool-pages.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const models = loadEquipment(root);
let bad = 0;
const ok = (name, cond, extra = "") => { console.log(`${cond ? "○" : "×"} ${name}${extra ? `（${extra}）` : ""}`); if (!cond) bad++; };

// ---- 1. 選べる電力（powerOptions の出力）----
const nas = powerOptions(models, ["nas"]);
const hdd = powerOptions(models, ["hdd"]);
const pc = powerOptions(models, ["minipc"], ["power_sleep_w", "power_idle_w", "power_typical_w", "power_access_w"]);
const ups = powerOptions(models, ["ups"], ["ups_self_w"]);
const has = (arr, name) => arr.filter((o) => o.label.startsWith(name + "："));
for (const name of ["QNAP TS-264", "QNAP TS-233"]) {
  const o = has(nas, name);
  ok(`${name} が NAS の一覧にある`, o.length === 2, o.map((x) => `${x.w}W`).join("・"));
  ok(`${name} の項目は、どれも HDD込み（drives が true）`, o.length > 0 && o.every((x) => x.drives));
}
ok("NAS の一覧は、どれも HDD込み（データ表の NAS は全部ドライブを入れた値）", nas.length > 0 && nas.every((x) => x.drives), `${nas.length}項目`);
ok("HDD の一覧には HDD込みの項目がない", hdd.every((x) => !x.drives));
for (const [name, w] of [["オムロン BW40T", 10], ["オムロン BW100T", 15], ["オムロン BY50S", 12], ["オムロン BY80S", 12]]) {
  const o = has(ups, name);
  ok(`${name} が UPS の一覧にある（本体の消費 通常${w}W）`, o.length === 1 && o[0].w === w);
}
for (const [name, w] of [["HP ProDesk 4 Mini G1i", 6], ["HP EliteDesk 8 Mini G1i", 7], ["Apple Mac mini（M6）", 4]]) {
  const o = has(pc, name);
  ok(`${name} がミニPCの一覧にある（${w}W）`, o.length === 1 && o[0].w === w);
}
for (const name of ["CyberPower CP750PFCLCD", "CyberPower CP1200PFCLCD"]) ok(`${name} は本体の消費の公表がないので選べない`, has(ups, name).length === 0);
ok("最大の値しかない LS720D0802・外付けHDD は選べない", !nas.concat(hdd, pc).some((o) => /LS720D0802|HD-LE4U3-BB/.test(o.label)));
ok("値段の例（PRICE）が変わっていない", JSON.stringify(PRICE) === JSON.stringify({ checked: "2026年11月28日", ext: 33000, nas2body: 33000, hdd4: 29990, minipc: 53900, usedMin: 9000, usedMax: 18000, prodesk: 9000, minipcW: 10, cloud: 1450 }));

// ---- 2. 総額の例の表（固定の表）の数字 ----
const html = sogakuPageBody(models);
for (const s of ["131,411円〜148,126円", "139,615円〜157,918円", "87,926円〜140,174円", "87,000円（月1,450円×60か月）"]) ok(`総額の例の表に「${s}」がある`, html.includes(s));

// ---- 3. ページのスクリプトを、小さな作り物の画面で動かす ----
const dec = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
function el(tag, attrs = {}) {
  const e = { tagName: tag, attrs, value: "", disabled: false, hidden: !!attrs.hidden, textContent: "", innerHTML: "", listeners: {}, options: [], selectedIndex: 0, id: attrs.id || "" };
  e.getAttribute = (k) => (k in e.attrs ? e.attrs[k] : null);
  e.addEventListener = (t, f) => { (e.listeners[t] ||= []).push(f); };
  e.fire = (t) => (e.listeners[t] || []).forEach((f) => f());
  return e;
}
const els = {}, selects = [], inputs = [];
for (const m of html.matchAll(/<(input|p|div|button)\b([^>]*)>/g)) {
  const attrs = {}; for (const a of m[2].matchAll(/([\w-]+)(?:="([^"]*)")?/g)) attrs[a[1]] = a[2] === undefined ? "" : dec(a[2]);
  if (!attrs.id) continue;
  const e = el(m[1], attrs); els[attrs.id] = e; if (m[1] === "input") inputs.push(e);
}
for (const m of html.matchAll(/<select data-to="([^"]+)">([\s\S]*?)<\/select>/g)) {
  const s = el("select", { "data-to": m[1] });
  s.options = [...m[2].matchAll(/<option value="([^"]*)"(?: data-drives="(\d)")?>([^<]*)<\/option>/g)].map((o) => ({ value: o[1], text: dec(o[3]), getAttribute: (k) => (k === "data-drives" ? o[2] ?? null : null) }));
  Object.defineProperty(s, "value", {
    get() { return s.options[s.selectedIndex]?.value ?? ""; },
    set(v) { const i = s.options.findIndex((o) => o.value === String(v)); s.selectedIndex = i < 0 ? 0 : i; },
  });
  selects.push(s);
}
const document = {
  getElementById: (id) => els[id] || null,
  querySelector: (q) => { const m = q.match(/data-to="([^"]+)"/); return m ? selects.find((s) => s.attrs["data-to"] === m[1]) || null : null; },
  querySelectorAll: (q) => (q === "#sg select[data-to]" ? selects : q === "#sg input" ? inputs : []),
};
const script = html.match(/<script>([\s\S]*?)<\/script>\s*$/)[1];
new Function("document", script)(document);
const $ = (id) => els[id];
const choose = (to, re) => { const s = selects.find((x) => x.attrs["data-to"] === to); const i = s.options.findIndex((o) => re.test(o.text)); s.selectedIndex = i; s.fire("change"); return i; };
const near = (x, y) => x !== null && Math.abs(x - y) < 0.051; // 結果の表は 0.1W まで
const aWatt = () => { const m = $("sg-out").innerHTML.match(/A：NAS<\/th><td>[^<]*<\/td><td>([\d.]+)W/); return m ? +m[1] : null; };

ok("「例を入れる」の状態で、A は DS223j のHDD休止（HDD込み）で HDD の電力が0", $("a_hdd_w").value === 0 && near(aWatt(), 4), `A ${aWatt()}W`);
for (const [name, w] of [["QNAP TS-264", 18.288], ["QNAP TS-233", 3.43]]) {
  choose("a_body_w", new RegExp(`^${name}：HDD休止`));
  const hs = selects.find((x) => x.attrs["data-to"] === "a_hdd_w");
  ok(`${name} を選ぶと、HDD 1台の電力が0になり、HDDの一覧が選べなくなる（setDrives）`, $("a_body_w").value === String(w) && $("a_hdd_w").value === 0 && hs.disabled && !$("sg-drives").hidden);
  ok(`${name}：A の電力は NAS の値だけ（HDD ${$("a_hdd_n").value}台分を足さない）`, near(aWatt(), w), `A ${aWatt()}W`);
  const i = choose("a_hdd_w", /WD Red Plus 4TB \(WD40EFPX\)：アイドル/);
  ok(`${name}：そのあと HDD を選ぼうとしても、HDD の電力は0のまま`, i > 0 && $("a_hdd_w").value === 0 && near(aWatt(), w), `A ${aWatt()}W`);
}
choose("a_ups_w", /^オムロン BY50S：/);
ok("UPS に BY50S を選ぶと、A に本体の消費12Wが足される", near(aWatt(), 3.43 + 12), `A ${aWatt()}W`);
choose("a_body_w", /^$/); // 「選ばない」に戻す
const hs = selects.find((x) => x.attrs["data-to"] === "a_hdd_w");
ok("NAS を「選ばない」に戻すと、HDD の一覧がまた選べる", !hs.disabled && $("sg-drives").hidden);
choose("b_body_w", /^Apple Mac mini（M6）：/);
ok("B のミニPCに Mac mini を選ぶと 4W が入る", $("b_body_w").value === "4");

console.log(`\n外れた数 ${bad}`);
if (bad) process.exitCode = 1;
