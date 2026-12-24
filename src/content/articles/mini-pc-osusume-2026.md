---
title: 自宅サーバー向けミニPCの選び方｜メモリ・M.2・LANは公式の仕様で比べ、電気代は内わけで見る
slug: mini-pc-osusume-2026
description: ミニPCは、メモリの上限・M.2の数・LANを公式の仕様で比べて選びます。要るメモリはソフトの公式の要件を足して出します。電気代はミニPC・HDD・UPSの内わけで見ると、UPSがいちばん大きい組み方もあります。
date: 2026-07-05
updated: 2026-12-25
priceCheckedOn: "2026年11月28日"
category: mini-pc
type: comparison
tags: [ミニPC, homelab, Proxmox, 省電力, 電気代]
chart:
  title: "ミニPCにHDD 2台とUPSをつないだ時の、1年の電気代の内わけ"
  rows:
    - label: "ミニPC（第三者の実測6〜9Wの中ほど 7.5W）"
      value: 2037
      display: "約2,037円"
      highlight: false
    - label: "HDD 2台（3.1W×2）"
      value: 1684
      display: "約1,684円"
      highlight: false
    - label: "UPS（無負荷10W）"
      value: 2716
      display: "約2,716円"
      highlight: true
  caption: "UPS 1台の電気代が、ミニPCの本体より大きい組み方もあります。ミニPCは第三者の実測の幅の中ほど、HDDとUPSは公式の値です。"
  note: "※31円/kWh、24時間365日。ミニPC 7.5W ×271.56円 ≒ 2,037円。"
products:
  - name: Beelink EQR7
    price: "¥82,900前後"
    spec: "Ryzen 7 7735U（8コア16スレッド）/ Radeon 680M / LAN 2口（公式の製品ページは2.5GbE×2。1GbEの版もあるとする第三者の資料がある）/ メモリは基板に直付けで増設不可（16GB・24GBの構成）"
    pros:
      - 8コア16スレッドで、複数のコンテナを動かしやすい（メモリは増やせないので容量を先に決める）
      - 内蔵GPU（Radeon 680M）で映像変換も試せる。ただし Jellyfin の公式は、内蔵GPUで使うなら AMD を勧めていない（Intel を推奨）
      - 有線LANが2口で、NAS用と外向けを分けられる（2.5GbEか1GbEかは版で違うことがあるので、販売ページで確かめる）
    cons:
      - メモリは最大24GB（公式の製品ページ）で、あとから増やせない。Proxmox VE・TrueNAS・Immich を一緒に動かすと（16〜18GB）、残りは少ない
      - 10GbEは非搭載
    affiliate:
      amazon: "B0FJ1NVB61"
      rakuten: ""
  - name: MINISFORUM UM870Slim
    price: "¥142,000前後"
    spec: "Ryzen 7 8745H（8コア16スレッド）/ 32GB DDR5 / 1TB SSD / 2.5GbE×1 / M.2 2280×2（メモリの上限は公式の製品ページで96GB）"
    pros:
      - メモリ32GBとSSD 1TBが最初から載っており、買い足しが要らない
      - メモリはSO-DIMMの2枚で、公式の上限は96GB。複数のVMにメモリを分けられる
      - ローカルLLMのような、メモリを食う用途にも手が届く
    cons:
      - 価格が高く、動かすものが決まっていない段階では過剰
      - アイドルの消費電力の公式の値はない
    affiliate:
      amazon: "B0FH1D4W7Y"
      rakuten: ""
  - name: Raspberry Pi 5（8GBモデル）
    price: "¥36,400前後"
    spec: "Broadcom BCM2712（4コア）/ 8GB RAM / アイドル3〜4W前後（公式値ではなく第三者レビューの目安）"
    pros:
      - 第三者の実測では、アイドル3.0〜3.6W（公式はアイドルの値を公表していない）
      - メモリは1・2・4・8・16GBの版がある（公式の製品概要）
      - 公式は5V・5Aの電源を推奨（3Aでは周辺機器の電流が制限される）
    cons:
      - x86ではないため、動かないDockerイメージがある
      - 本体にM.2はない。電源・ケース・NVMe HATを別途そろえる必要があり、総額は本体価格よりさらに上がる
    affiliate:
      amazon: "B0CQZHN2K4"
      rakuten: ""
---

自宅サーバー（homelab）を始めるとき、最初に悩むのが「どのミニPCを買うか」です。**Intel NUC は2023年に事業がASUSへ移管**され、いまは ASUS の NUC、Minisforum・Beelink などの新品、中古の法人向けの小型PCから選べます。

この記事では、Proxmox や Docker で自宅サーバーを**24時間つけっぱなしにする**前提で、ミニPCを**メモリの上限・M.2の数・LAN**の3つで比べます。値は、メーカーの公式の資料をまとめた[機材のデータ表のミニPC](/data/#cat-minipc)の物です。電気代は、ミニPCの機種の差よりも、つなぐHDDとUPSで大きく変わるので、内わけで見ます。

<!-- AD -->

## 要るメモリで上限を決め、LANの口数で絞り、電気代はHDDとUPSから見る

- **Proxmox VE の上で TrueNAS や Immich も動かす（16GB以上要る）** → メモリの上限が32GB以上の機種。データ表では、UM870 Slim・NUC 14 Pro（96GB）、Pro Mini 400 G9・Elite Mini 800 G9・ProDesk 400 G5・ProDesk 4 Mini G1i・EliteDesk 8 Mini G1i（64GB）、ThinkCentre M720q・M920q・EliteDesk 800 G4（32GB）です。Mac mini（M6、32GB）は Proxmox VE を入れられないので、この使い方からは外しています。要るメモリの出し方は[下の節](#memory-ssd)にあります
- **Pi-hole などの軽い物だけ** → 上限16GBの機種（Intel N150 の NUC 14 Essential など）でも足ります
- **有線LANを2口使いたい（NAS用と外向けを分ける）** → データ表で2口なのは Beelink EQR7（2.5GbE×2）だけです。ほかは1口です。EQR7 はメモリが最大24GBで、あとから増やせないので、最初から足りる容量の版を選びます。1GbEの版があるとする第三者の資料もあるので、販売ページで確かめてください
- **システムとデータを別のSSDに分けたい** → SSD用のM.2が2つある機種（EQR7・UM870 Slim・NUC 14 Essential・NUC 14 Pro・EliteDesk 800 G4・Elite Mini 800 G9・ProDesk 4 Mini G1i・EliteDesk 8 Mini G1i）
- **電気代を抑えたい** → ミニPCの本体の差より、HDDの台数とUPSのほうが大きく効きます（[電気代の内わけ](#denkidai)）。本体の公式の値があるのは、HPの5機種（「通常」4〜8W）と Mac mini（M6）（待機中4W）だけです

なお2026年は、メモリとストレージの値上がりでミニPCの価格が大きく動いています。この記事の商品カードの価格は**2026年11月28日にAmazon.co.jpで確認した実売価格**です。判断が変わるほど動くことがあるので、購入前にリンク先で必ず現在の価格を確認してください。

<h2 id="memory-ssd">メモリとSSDを増やせるか</h2>

買ったあとにメモリやSSDを足せるかは、機種で決まっています。**買う前に、メモリの上限（はんだ付けで増やせない機種もある）と、M.2の数を見てください。** あとから足せない機種は、最初から足りる量の版を選ぶしかありません。

[機材のデータ表のミニPC](/data/#cat-minipc)にある機種の、メーカーの公式の値です。

| 機種 | メモリの上限 | SSD用のM.2 | 有線LAN |
|---|---|---|---|
| Lenovo ThinkCentre M720q | 32GB（SO-DIMM×2） | 1（もう1つは無線LAN用） | 1GbE×1 |
| Lenovo ThinkCentre M920q | 32GB（SO-DIMM×2） | 1（もう1つは無線LAN用） | 1GbE×1 |
| HP EliteDesk 800 G4 DM | 32GB（SO-DIMM×2） | 2 | 1GbE×1 |
| HP ProDesk 400 G5 DM | 64GB（SO-DIMM×2） | 1 | 1GbE×1 |
| HP Pro Mini 400 G9 | 64GB（DDR5 SO-DIMM×2） | 1 | 1GbE×1 |
| HP Elite Mini 800 G9 | 64GB（DDR5 SO-DIMM×2） | 2（2枚使うと2.5インチのベイは使えない） | 1GbE×1 |
| ASUS NUC 14 Essential | 16GB | 2（2280のNVMeと2242のSATA） | 2.5GbE×1 |
| ASUS NUC 14 Pro | 96GB（48GB×2） | 2 | 2.5GbE×1 |
| Beelink EQR7 | 24GB（基板に直付けで増やせない。16GB・24GBの構成） | 2 | 2.5GbE×2 |
| MINISFORUM UM870 Slim | 96GB（SO-DIMM×2） | 2 | データ表に値なし（カードの記載は2.5GbE×1） |
| HP ProDesk 4 Mini G1i | 64GB | 2 | 1GbE×1 |
| HP EliteDesk 8 Mini G1i | 64GB | 2 | 1GbE×1（2.5GbEを追加できる） |
| Apple Mac mini（M6） | 32GB | なし（SSDは作り付け） | 2.5GbE×1（購入時に10GbEへ変更可） |
| Raspberry Pi 5 | 16GB（1〜16GBの版を選ぶ） | 0（別売のHATが要る） | 1GbE×1 |

Intel N150 は、Intelの[公式の仕様](https://www.intel.com/content/www/us/en/products/sku/241636/intel-processor-n150-6m-cache-up-to-3-60-ghz/specifications.html)（英語）で、使えるメモリが最大16GB・メモリのチャネルが1つです。前の世代の [N100](https://www.intel.com/content/www/us/en/products/sku/231803/intel-processor-n100-6m-cache-up-to-3-40-ghz/specifications.html) も同じです（2026年12月24日確認）。N150・N100 の機種は、どの版を買っても16GBより増やせません（上の表の NUC 14 Essential も16GBです）。

M.2が2つあれば、システムとデータを別のSSDに分けられます。1つしかないと、システムとデータを同じディスクに置くことになり、ディスクが壊れたときに両方を失います。ただし2つあっても、同じ本体の中なので、バックアップの代わりにはなりません。

### メモリは何GBあればよいか：動かす物の公式の要件を足す

各ソフトの公式の要件を足すと、要るメモリが出ます。

| 動かす物 | 公式の要件 |
|---|---|
| Proxmox VE（ホスト） | OSと管理に最低2GB＋動かす物の分（[Proxmox VEの要件](https://www.proxmox.com/en/products/proxmox-virtual-environment/requirements)、英語） |
| TrueNAS（仮想マシンで動かす場合） | 最低8GB（[TrueNASのハードウェアの手引き](https://www.truenas.com/docs/scale/25.04/gettingstarted/scalehardwareguide/)、英語） |
| Immich | 最低6GB・推奨8GB（[Immichの要件](https://docs.immich.app/install/requirements)、英語） |

Proxmox VE の上で TrueNAS と Immich を動かすなら、2 ＋ 8 ＋ 6 ＝ **16GB**（Immichを推奨の8GBにすると18GB）です。上限16GBの N150 機では、ほかに回す分が残りません。最大24GBの EQR7 でも、残りは6〜8GBです。こうした使い方を考えているなら、上限が32GB以上の機種を選びます。Pi-hole のような軽い物だけなら、16GBの機種でも足ります。動かす物が決まっていないなら、いま動かしたい物の要件をこの表のように足してから、上限を見て選びます。

### SSDを足す・替える時の注意

- **M.2が1つの機種は、足すのではなく入れ替えになります。** 入れ替えると、もとのSSDの中身（OSと設定）は新しいSSDに自動では移りません。OSの入れ直しや、丸ごとのコピーのときに、コピーする向きを間違えると、もとのデータが消えます。**始める前に、大事なデータを別のドライブかNASに写してください。**
- 挿せるSSDの長さ（2280・2242など）と、NVMeかSATAかは、スロットごとに決まっています。買う前に、本体の公式の仕様かマニュアルで確かめます。
- 本体を開けたり部品を替えたりしたときに、保証がどうなるかは、メーカーの保証の条件で確かめてください。
- 小さな本体では、M.2 SSDが熱を持つことがあります。連続書き込みが多い用途（写真の大量取り込み、録画）では、ヒートシンク付きのSSDを選ぶか、低発熱のモデルを選びます。

## LAN：データ表のミニPCに10GbEはなく、2.5GbEまで

NASと大きなデータをやり取りしたり、仮想マシンのディスクをネットワーク越しに置いたりするなら、LANの速さが効きます。ただ、上の表の機種の有線LANは、1GbEか2.5GbEです。10GbEを本体に持つ機種は、データ表にはありません。

- **1GbEで始められる**：Webサービスのセルフホスト、写真バックアップ、広告ブロック、スマートホーム
- **2.5GbEが効く**：NASへの日常的なファイル転送、複数端末からの同時アクセス（NUC 14 Essential・NUC 14 Pro・EQR7）
- **10GbEが効く**：4K動画素材の編集をNAS上で直接行う、仮想マシンのディスクイメージをネットワーク越しに置く

10GbEは、スイッチ・NIC・ケーブルの費用も足して考えます。2.5GbEと10GbEのどちらが要るかと費用は、[家庭内LANを速くする機材と費用](/articles/home-2-5gbe-network-2026/) にまとめています。

## 商品カードの3機種：直付け24GBのEQR7、96GBまで増やせるUM870 Slim、Raspberry Pi 5

カードには、データ表にある機種のうち、価格を確かめた3つを載せています。メモリが24GBで足り、LANを2口使うなら EQR7、32GB以上を使う・あとで増やすなら UM870 Slim、x86でなくてよく電子工作もしたいなら Raspberry Pi 5 です。中古の法人向けの小型PCは、[中古の小型PCの記事](/articles/used-business-mini-pc-home-server-guide/)で選び方をまとめています。

<!-- PRODUCTS -->

<!-- AD -->

<h2 id="denkidai">電気代は本体よりHDDとUPSで決まる：3つ足すと年に約6,029〜6,843円</h2>

自宅サーバーは1日の大半がアイドルなので、カタログの最大消費電力よりも、**アイドルの電力**が電気代を決めます。ただ、ミニPCのアイドルの値を公式に出している機種は少なく、データ表でも、アイドル（待機中）の公式の値があるのは Mac mini（M6）の4W（Appleの測定条件つき）だけです。差が大きく出るのは、本体よりも、つなぐHDDとUPSです。3.5インチHDDは1台でアイドル約3〜8W、UPSは本体だけで約10W使う物があります（どちらも公式の値）。省電力にするなら、本体の数Wより先に、HDDの台数とUPSを決めてください。

ミニPCにHDDとUPSをつないだ、よくある組み方で数えます。HDDとUPSは公式の値、ミニPCは下の第三者の実測の幅です。

| 部品 | 電力 | 1年の電気代 | 出どころ |
|---|---|---|---|
| ミニPC（Beelink Mini S12 Pro） | 6〜9W | 約1,629〜2,444円 | 第三者の実測5.7〜8.8Wを丸めた値（下の表） |
| HDD 2台（WD Red Plus 4TB・WD40EFPX） | 3.1W×2＝6.2W | 約1,684円 | [WD の公式データシート](https://documents.westerndigital.com/content/dam/doc-library/en_us/assets/public/western-digital/product/internal-drives/wd-red-plus-hdd/data-sheet-western-digital-wd-red-plus-hdd.pdf)（英語）、アイドル |
| UPS（オムロン BW55T） | 10W | 約2,716円 | [オムロンの仕様書](https://socialsolution.omron.com/jp/ja/products_service/ups/support/download/ups/bw_t/bw-t_shiyosho_ko.pdf)、無負荷の本体の消費（通常） |
| **合計** | **22.2〜25.2W** | **約6,029〜6,843円** | |

:::details 計算式を見る
- 1年の電気代 ＝ 電力（W）× 24時間 × 365日 ÷ 1,000 × 31円（[家電公取協の目安単価](https://www.eftc.or.jp/qa/)）＝ 電力（W）× 271.56円
- 6W ≒ 1,629円、9W ≒ 2,444円、6.2W ≒ 1,684円、10W ≒ 2,716円
- 22.2W ≒ 6,029円、25.2W ≒ 6,843円
:::

<!-- FIGURE -->

この組み方では、**UPS 1台の電力（10W）が、ミニPCの本体の電力より大きい**ことが分かります。ミニPCの行を、HPの公式の「通常」の値（ProDesk 400 G5 DM の4〜5W、Elite Mini 800 G9 の約7Wは、どちらも最小構成・本体のみ。新しい ProDesk 4 Mini G1i は約6W、EliteDesk 8 Mini G1i は約7Wで、測った構成の記載はない。HPはどれもアイドルかどうかを書いていない。[HPの仕様表の値](/data/#cat-minipc)）に置きかえても、UPSの10Wのほうが大きくなります。HDDを8TB・7,200rpmにすると、1台のアイドルは約4.9〜7.8W（WD Red Pro・東芝 N300・IronWolf Pro の公式の値。[データ表のHDD](/data/#cat-hdd)）で、4TBの2台と比べて年に約980〜2,550円増えます。HDDやUPSの機種ごとの公式の値は、[機材のデータ表](/data/)にまとめています。5年の総額は[5年間の総額](/sogaku/)で計算できます。

### 電力の差が何円になるか

機種ごとの値が分からなくても、**電力の差が何円になるか**は計算できます。

| アイドルの差 | 1年 | 4年 |
|---|---|---|
| 1W | 約272円 | 約1,086円 |
| 5W | 約1,358円 | 約5,431円 |
| 10W | 約2,716円 | 約10,862円 |
| 20W | 約5,431円 | 約21,725円 |

（1Wで1年に約271.56円、4年で約1,086円。式は上と同じです。）10Wなら、1か月はおおよそ226円です。

1. **電力の差が5Wなら、4年で約5,431円**。本体の価格の差がこれより大きいなら、価格の差のほうが効きます。
2. **20W違うと、4年で約2.2万円**。高性能なCPUの機種を選ぶときは、本体価格に加えてこの幅を見込んでおきます。
3. **中古の小型PCが、電気代で必ず損とは言えない**。HP の公式の資料では、ProDesk 400 G5 DM の「通常」が4〜5W、Pro Mini 400 G9 が7〜8W、Elite Mini 800 G9 が約7Wです（最小構成。[機材のデータ表](/data/#cat-minipc)）。Lenovo の M720q・M920q、ASUS の NUC、Beelink EQR7、MINISFORUM UM870 Slim は、公式の資料に消費電力の値がありません。EliteDesk 800 G4 は、公式の資料に値が2つあり、どちらがこの機種の値か判断できません。

### 第三者が測ったアイドルの値：測った条件がそろっていない

公式の値がない機種の参考に、第三者が測った値を並べます。**測った人・OS・設定・つないだ機器がそれぞれ違うので、この表の値どうしで機種の順位は付けられません。** 公式の値とも混ぜて比べないでください。当サイトで測った値でもありません。

| 機種 | アイドル電力（第三者） | 年間の電気代 | 誰が測ったか | 測った条件 |
|---|---|---|---|---|
| Raspberry Pi 5（8GB） | 3.0〜3.6W | 約815〜978円 | 第三者の実測（[CNX Software](https://www.cnx-software.com/2023/11/05/raspberry-pi-5-review-raspberry-pi-os-bookworm-benchmarks-power-consumption/)） | 壁の電力計、Raspberry Pi OS、公式クーラー。3.0Wは無線LANのみ、3.6Wは有線LAN・キーボード・マウス・画面あり |
| Nest Disk（N150） | 約11W | 約2,987円 | 第三者レビュー（[Tao of Mac](https://taoofmac.com/space/reviews/2026/01/25/2000)） | 測り方の記載なし。OpenMediaVault、12GB、試用はSSD1枚 |
| Beelink Mini S12 Pro（N100） | 5.7〜8.8W（約6〜9W） | 約1,548〜2,390円 | 第三者の実測（[Notebookcheck](https://www.notebookcheck.net/Intel-N100-performance-debut-Beelink-Mini-S12-Pro-mini-PC-review.758950.0.html)、[個人の検証](https://windgate.net/beelink-s12-pro-intel-n100-powersave-optimization/)） | 8.8WはWindows 11・16GB・512GB。5.7WはUbuntu Serverで省電力の調整後 |

表の値の幅は、年に約815〜2,987円（差は約2,200円）です。条件が違うので、これは機種の差ではなく、値のばらつきの幅として見てください。同じ機種でも、OS・設定・つないだ機器で数Wは変わります。Raspberry Pi の公式は、アイドルの値を出していません（公式の資料には、ベアボードの典型的な動作時の電流800mAとあります。[Raspberry Pi の資料](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html)、英語）。GEEKOM Air12 Lite（N95）は、メーカーのカナダ向けのページ（[GEEKOM](https://www.geekom.ca/geekom-mini-air12-lite-mini-pc/)、英語）にアイドル6W・負荷15Wとありますが、測った条件の記載がなく、日本向けは未確認なので、この表には入れていません。Intel N150 の機種が N100 の Mini S12 Pro と同じくらいかは、公式の値がないので分かりません。

## 選ぶ時のほかの点：動画の変換なら Intel、HDDの台数、Raspberry Pi 5 の電源

- **CPU**：動画の変換（Jellyfin など）をするなら、[Jellyfin の公式](https://jellyfin.org/docs/general/administration/hardware-selection/)（英語）は内蔵GPUに Intel を勧めています。EQR7・UM870 Slim は AMD です。
- **保存の仕方**：HDDを何台も回すと、本体がどれだけ省電力でも合計は上がります。容量が小さくて済むなら、NVMe SSDだけにするとHDDの分がかかりません（M.2の数は[上の表](#memory-ssd)で見ます）。
- **Raspberry Pi 5**：第三者の実測でアイドルは3W台ですが、x86向けのソフトが使え、メモリやSSDを足しやすいのはミニPCです。Pi 5 は版ごとにメモリが決まっていて（最大16GB）、M.2がない（別売のHATが要る）ことは、[機材のデータ表のミニPC](/data/#cat-minipc)に公式の出典つきで載せています。GPIOで電子工作をしたいならPiに分があります。**電源は、公式が5V・5Aの電源を勧めています**（3Aでは周辺機器の電流が制限されます）。電源・ケースは別に買います。

## 買ったあと：電源復帰・C-State・IPの固定と、HDDを20分で休ませる

機種を選んだら、電源を入れた日に以下を済ませておくと後が楽です。

1. **BIOSで「電源復帰時の自動起動」を有効化**（Restore on AC Power Loss → Power On）。停電後に自動で復帰しないと、外出先から復旧できません。
2. **BIOSの省電力設定（C-State）を有効化**。無効のままだと、アイドル電力が上がることがあります。
3. **ルーターでIPアドレスを固定**（DHCP固定割当）。IPが変わるとすべてのサービスに繋がらなくなります。

- **HDDを休ませる**：Linux では `hdparm -S 240` で、20分アクセスがなければHDDを止められます（240×5秒。[hdparm のマニュアル](https://man7.org/linux/man-pages/man8/hdparm.8.html)、英語）。1日に何度もアクセスする使い方なら、止めても電気代はあまり下がりません。この記事のコマンドは、どれも当サイトで動かして確かめた物ではありません。
- **自分の家で測る**：カタログの数値と実際の消費電力は一致しないことがあります。増設したSSDの枚数、メモリ容量、BIOSの省電力設定、接続したUSB機器で数W単位で変わるので、正確に知りたいならコンセントとの間に電力計（ワットチェッカー）を挟んで測ります。電源を入れた直後ではなく、しばらく置いてから読みます。

## ノートPCの流用・ファンレス・使える年数

**Q. ノートPCを流用するのはあり？**
ありです。バッテリーが内蔵UPSの代わりになるという意外な利点もあります。ただし、閉じたまま運用する設定（クラムシェル運用時のスリープ抑止）が必要で、長期間の満充電はバッテリー劣化・膨張のリスクがあります。数年単位で常用するなら専用機を推奨します。

**Q. ファンレス（静音）モデルはどうですか？**
寝室や書斎に置くなら魅力的です。ただし放熱をケース全体で行うため、**夏場の室温が高い環境ではサーマルスロットリング（性能低下）が起きることがある**点に注意してください。密閉した棚に入れるのは避け、上部に空間を確保してください。

**Q. 買った後にどれくらい使えますか？**
メーカーが何年もつとは示していないので、年数は言えません。SSDは、メーカーが保証する書き込み量（TBW）と保証の年数を見ておくと、替える目安になります。ファンやSSDを自分で替えられるかと、替えたあとも保証が続くかも、買う前に確かめます。

---

*※スペックは各メーカーの公開仕様（[機材のデータ表](/data/#cat-minipc)）に基づきます。EQR7 の1GbEの版は第三者の資料によります（2026年12月23日確認）。HDD・UPSなどの公式の値は2026年12月24日に確認しました。ミニPCのアイドル電力は第三者の実測で、当サイトで測った値ではありません。価格は2026年11月28日時点のAmazon.co.jpでの実売価格の目安であり、最新価格・在庫は各販売ページでご確認ください。*
