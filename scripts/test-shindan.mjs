// 診断の答えを、全部の組み合わせ（3^5 = 243通り）で通す。おかしな答えがあれば数を出して止まる。
// 使い方：node scripts/test-shindan.mjs [--md]
import { QUESTIONS, ANSWERS, DECIDE, WHY, NEXT, COST, PRICE, CAP } from "./shindan.mjs";
import { readFileSync } from "node:fs";

const decide = new Function(`${DECIDE}; return decide;`)();
const { cost, judge } = new Function("P", "C", `${COST}; return { cost, judge };`)(PRICE, CAP);
const article = readFileSync(new URL("../src/content/articles/jitaku-server-nyumon.md", import.meta.url), "utf8");
const combos = [];
const rec = (i, a) => {
  if (i === QUESTIONS.length) { combos.push({ ...a }); return; }
  for (const [v] of QUESTIONS[i].opts) rec(i + 1, { ...a, [QUESTIONS[i].id]: v });
};
rec(0, {});

// 決まり（どれか1つでも破れたら「おかしい」）
const RULES = [
  ["答えと理由がある", (a, d) => ANSWERS[d.ans] && d.why.length > 0 && d.why.every((k) => WHY[k]) && NEXT[d.ans]],
  ["写真・書類で1TBまで→クラウド", (a, d) => !(a.use === "files" && a.cap === "s") || d.ans === "cloud"],
  ["1日中つけない人にNASを出さない", (a, d) => a.place !== "off" || !["nas2", "nas4"].includes(d.ans)],
  ["1日中つけない人にミニPCを出すのは「試す」用途だけ", (a, d) => a.place !== "off" || !["minipc", "used"].includes(d.ans) || a.use === "lab"],
  ["外付けHDDを持つ人に、外付けHDDを2台買わせない", (a, d) => !(a.have === "ext" && d.ans === "ext_buy")],
  ["予算を超えうる組には、超えることがあると書く（または足りないと答える）", (a, d) => {
    const buy = ["ext_buy", "nas2", "nas4", "minipc", "used", "pc_reuse"].includes(d.ans);
    const mayExceed = a.cap === "l" && a.budget !== "high" && buy;
    return !mayExceed || d.why.includes("over_budget");
  }],
  ["4TBより多い・3万円までで、1日中つける用途には、足りないと正直に答える", (a, d) => !(a.cap === "l" && a.budget === "low" && a.place !== "off" && a.have !== "ext") || d.ans === "short" || d.ans === "pc_reuse" || d.why.includes("over_budget")],
  ["外付けHDDで足りる答えには、控えの注意がある", (a, d) => d.ans !== "ext_own" || d.why.includes("backup")],
  ["NASの答えには、NASも控えが要るという注意がある", (a, d) => !["nas2", "nas4"].includes(d.ans) || d.why.includes("backup_nas")],
  ["写真・書類・動画でPCの答えには、控えの注意がある", (a, d) => !["pc_reuse", "minipc", "used"].includes(d.ans) || a.use === "lab" || d.why.includes("backup_pc")],
  ["files で nas2・nas4・pc_reuse のとき、控えの文が必ず出る", (a, d) => !(a.use === "files" && ["nas2", "nas4", "pc_reuse"].includes(d.ans)) || d.why.includes("backup_nas") || d.why.includes("backup_pc")],
  ["控えの注意が二重に出ない", (a, d) => d.why.filter((k) => k.startsWith("backup")).length <= 1],
  ["予算3万円までにNAS・新品ミニPCを出さない", (a, d) => a.budget !== "low" || !["nas2", "nas4", "minipc"].includes(d.ans)],
  ["4ベイは予算7万円より多い時だけ", (a, d) => d.ans !== "nas4" || a.budget === "high"],
  ["動画と試す用途にクラウドを出さない", (a, d) => a.use === "files" || d.ans !== "cloud"],
  ["外付けHDDを持っていない人に ext_own を出さない", (a, d) => d.ans !== "ext_own" || a.have === "ext"],
  ["最初の費用が、答えた予算の中か、超えると出して予算の中でできる形も出す", (a, d) => { const j = judge(d, a); return !j.over || j.alt.length > 0; }],
  ["予算の判定が金額と合う", (a, d) => { const j = judge(d, a), c = j.c; const mx = c.max == null ? Infinity : c.max; return j.over === (mx > j.cap); }],
  ["費用の金額が、入門記事の「最初にかかるお金」の表と同じ", (a, d) => { const c = cost(d, a); if (d.ans === "used" || d.ans === "nas4" || c.max === 0) return true; return article.includes(c.min.toLocaleString("ja-JP") + "円"); }],
  ["手持ちのPCがない人に pc_reuse を出さない", (a, d) => d.ans !== "pc_reuse" || a.have === "pc"],
];

let bad = 0;
const byAns = {};
const fails = [];
for (const a of combos) {
  const d = decide(a);
  byAns[d.ans] = (byAns[d.ans] || 0) + 1;
  for (const [name, ok] of RULES) if (!ok(a, d)) { bad++; fails.push([name, a, d.ans]); }
}

const noBuy = Object.entries(byAns).filter(([k]) => !ANSWERS[k].buy).reduce((s, [, n]) => s + n, 0);
if (noBuy === 0) { bad++; fails.push(["「買わなくてよい」が1つも出ない", {}, "-"]); }
const md = process.argv.includes("--md");
if (md) {
  const lab = (q, v) => QUESTIONS.find((x) => x.id === q).opts.find((o) => o[0] === v)[1];
  console.log(`| # | ${QUESTIONS.map((q) => q.q).join(" | ")} | 答え | 理由のキー |`);
  console.log(`|---|${QUESTIONS.map(() => "---").join("|")}|---|---|`);
  combos.forEach((a, i) => { const d = decide(a); console.log(`| ${i + 1} | ${QUESTIONS.map((q) => lab(q.id, a[q.id])).join(" | ")} | ${ANSWERS[d.ans].title} | ${d.why.join("・")} |`); });
}
console.log(`組み合わせ ${combos.length} 通り／買わなくてよい ${noBuy} 通り／答えの数：${Object.entries(byAns).map(([k, n]) => `${k} ${n}`).join("、")}／決まりを破った数 ${bad}`);
for (const [name, a, ans] of fails.slice(0, 20)) console.log("NG", name, JSON.stringify(a), ans);
if (bad) process.exit(1);
