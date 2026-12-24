---
title: 省電力ミニPCの電気代は、本体よりHDDとUPSで決まる｜アイドル電力の出どころつき
slug: low-power-mini-pc-idle-under-10w-home-server
description: 比べた4機種のミニPCどうしのアイドルの電気代の差は、最大で年約2,200円。HDD 2台とUPSを公式の値で積み上げると、UPSだけで年約2,716円かかります。誰が測った値かも書きました。
date: 2026-07-13
updated: 2026-12-24
category: mini-pc
type: comparison
priceCheckedOn: "2026年11月28日"
tags: [省電力ミニPC, おうちサーバー, Intel N100, 電気代, 自宅サーバー]
products:
  - name: Raspberry Pi 5（8GBモデル）
    price: "¥36,400前後"
    spec: "Broadcom BCM2712（4コア）/ 8GB RAM / アイドル3〜4W前後（公式値ではなく第三者レビューの目安）"
    pros:
      - 第三者の実測では、アイドル3.0〜3.6W（公式はアイドルの値を公表していない）
      - 情報量が多く、詰まったときに解決策が見つかりやすい
      - 公式は5V・5Aの電源を推奨（3Aでは周辺機器の電流が制限される）
    cons:
      - x86ではないため、動かないDockerイメージがある
      - 電源・ケース・NVMe HATを別途そろえる必要があり、総額は本体価格よりさらに上がる
    affiliate:
      amazon: "B0CQZHN2K4"
      rakuten: ""
  - name: Nest Disk（Amazonでの販売名義はWayPonDEV）
    price: "¥45,000前後"
    spec: "Intel N150（4コア）/ 12GB LPDDR5（オンボード）/ M.2 NVMeスロット×4 / 2.5GbE×2（i226-V）/ Wi-Fi 6 / 小型ファン搭載（販売ページ上の表記は12GB+64GBモデル）"
    pros:
      - NVMeを4枚積めて、HDDを使わない静かなNASを組める
      - 2.5GbEが2口あり、リンクアグリゲーションを組める
      - メモリ12GBを搭載し、8GB機よりコンテナを並べたときの余裕がある
    cons:
      - NVMe中心の構成になるため、大容量を狙うと費用がかさむ
      - 国内での流通が少なく、情報も多くない
      - メモリはオンボードで、あとから増設できない
    affiliate:
      amazon: "B0G1T214SR"
      rakuten: ""
  - name: Beelink Mini S12 Pro（Intel N100）
    price: "¥51,900前後"
    spec: "Intel N100（4コア）/ 16GB DDR4（1枚・最大16GB）/ 512GB SSD / 有線LANは1GbE×1の版を確認（別の版もある。第三者レビューによる）"
    pros:
      - メモリ16GBとSSD 512GBが最初から載っており、買い足しが要らない
    cons:
      - 第三者レビューで確かめた版の有線LANは1GbEが1口なので、ネットワークを物理的に分けたい構成には向かない（2.5GbEの版もあるため、販売ページで型番と口数を見る）
      - 内部は版で違い、旧版は2.5インチ、新しい版はM.2で2台目を足せるとされる（第三者レビューなどによる）。買う物の形が違うので、販売ページの写真と仕様欄で確かめる
    affiliate:
      amazon: "B0BYYZGWGX"
      rakuten: ""
  - name: GEEKOM Air12 Lite（Intel N95）
    price: "¥56,500前後"
    spec: "Intel N95（4コア）/ 最大16GB / メーカー公称の消費電力 アイドル6W・負荷15W / 3年限定保証（どちらもカナダ向けのページの値。日本向けは未確認）"
    pros:
      - メーカーが消費電力6〜15Wと明示しており、見積もりが立てやすい
      - 3年限定保証（カナダ向けのページの値。日本向けは未確認）
    cons:
      - 価格は今回の4機種で最も高い（11月28日の目安）
      - 有線LANは1GbEで、2.5GbEは持たない
    affiliate:
      amazon: "B0GS9DDK59"
      rakuten: ""
chart:
  title: "ミニPCにHDD 2台とUPSをつないだ時の、1年の電気代の内訳"
  rows:
    - label: "ミニPC（6〜9Wの中ほど 7.5W）"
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
---

**下の表のミニPCどうしなら、アイドルの電気代の差は、いちばん大きくても年に約2,200円です**（約815〜2,987円）。 差が大きく出るのは、本体よりも、つなぐHDDとUPSです。3.5インチHDDは1台でアイドル約3〜8W、UPSは本体だけで約10W使う物があります（どちらも公式の値）。省電力にするなら、本体の数Wより先に、HDDの台数とUPSを決めてください。

ミニPCのアイドル電力は、公式に出している機種が少ないので、下の表の多くは**第三者の実測**です（どこが測ったかを書いています）。当サイトで測った値ではありません。

## アイドル電力：多くは第三者の実測で、4機種の差は年に最大約2,200円

| 機種 | アイドル電力の目安 | 年間の電気代 | 出どころ | 条件 |
|---|---|---|---|---|
| Raspberry Pi 5（8GB） | 3.0〜3.6W | 約815〜978円 | 第三者の実測（[CNX Software](https://www.cnx-software.com/2023/11/05/raspberry-pi-5-review-raspberry-pi-os-bookworm-benchmarks-power-consumption/)） | 壁の電力計、Raspberry Pi OS、公式クーラー。3.0Wは無線LANのみ、3.6Wは有線LAN・キーボード・マウス・画面あり |
| Nest Disk（N150） | 約11W | 約2,987円 | 第三者レビュー（[Tao of Mac](https://taoofmac.com/space/reviews/2026/01/25/2000)） | 測り方の記載なし。OpenMediaVault、12GB、試用はSSD1枚 |
| Beelink Mini S12 Pro（N100） | 約6〜9W | 約1,548〜2,390円 | 第三者の実測（[Notebookcheck](https://www.notebookcheck.net/Intel-N100-performance-debut-Beelink-Mini-S12-Pro-mini-PC-review.758950.0.html)、[個人の検証](https://windgate.net/beelink-s12-pro-intel-n100-powersave-optimization/)） | 8.8WはWindows 11・16GB・512GB。5.7WはUbuntu Serverで省電力の調整後 |
| GEEKOM Air12 Lite（N95） | 約6W | 約1,630円 | [メーカー公称・カナダ向け](https://www.geekom.ca/geekom-mini-air12-lite-mini-pc/)（英語。日本向けは未確認） | 条件の記載なし（負荷時は15W） |

同じ機種でも、OS・設定・つないだ機器で数Wは変わります。Raspberry Pi の公式は、アイドルの値を出していません（公式の資料には、ベアボードの典型的な動作時の電流800mAとあります。[Raspberry Pi の資料](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html)、英語）。

年間の電気代 ＝ 電力（W）× 24時間 × 365日 ÷ 1,000 × 31円（[家電公取協の目安単価](https://www.eftc.or.jp/qa/)）。1Wで年約272円です。

## ミニPCの差より、UPS 1台（10W）のほうが大きい：3つ足すと年に約6,029〜6,843円

ミニPCにHDDとUPSをつないだ、よくある組み方で数えます。HDDとUPSは公式の値、ミニPCは上の第三者の実測の幅です。

| 部品 | 電力 | 1年の電気代 | 出どころ |
|---|---|---|---|
| ミニPC（Beelink Mini S12 Pro） | 6〜9W | 約1,629〜2,444円 | 第三者の実測（上の表） |
| HDD 2台（WD Red Plus 4TB・WD40EFPX） | 3.1W×2＝6.2W | 約1,684円 | [WD の公式データシート](https://documents.westerndigital.com/content/dam/doc-library/en_us/assets/public/western-digital/product/internal-drives/wd-red-plus-hdd/data-sheet-western-digital-wd-red-plus-hdd.pdf)（英語）、アイドル |
| UPS（オムロン BW55T） | 10W | 約2,716円 | [オムロンの仕様書](https://socialsolution.omron.com/jp/ja/products_service/ups/support/download/ups/bw_t/bw-t_shiyosho_ko.pdf)、無負荷の本体の消費（通常） |
| **合計** | **22.2〜25.2W** | **約6,029〜6,843円** | |

:::details 計算式を見る
- 1年の電気代 ＝ 電力（W）× 271.56円（24 × 365 ÷ 1,000 × 31）
- 6W ≒ 1,629円、9W ≒ 2,444円、6.2W ≒ 1,684円、10W ≒ 2,716円
- 22.2W ≒ 6,029円、25.2W ≒ 6,843円
:::

<!-- FIGURE -->

この組み方では、**UPS 1台の電力（10W）が、ミニPCどうしの差（数W）より大きい**ことが分かります。HDDを8TB・7,200rpmにすると、1台のアイドルは約4.9〜7.8W（WD Red Pro・東芝 N300・IronWolf Pro の公式の値。[データ表のHDD](/data/#cat-hdd)）で、4TBの2台と比べて年に約980〜2,550円増えます。HDDやUPSの機種ごとの公式の値は、[機材のデータ表](/data/)にまとめています。5年の総額は[5年間の総額](/sogaku/)で計算できます。

## 選ぶ時に見る3つ：動画の変換なら Intel、HDDの台数、Raspberry Pi 5 の電源

- **CPU**：動画の変換（Jellyfin など）をするなら、[Jellyfin の公式](https://jellyfin.org/docs/general/administration/hardware-selection/)（英語）は内蔵GPUに Intel を勧めています。
- **保存の仕方**：HDDを何台も回すと、本体がどれだけ省電力でも合計は上がります。容量が小さくて済むなら、NVMe SSDだけにするとHDDの分がかかりません（Nest Disk は NVMe を4枚積めます）。
- **電源**：Raspberry Pi 5 は、公式が5V・5Aの電源を勧めています。電源・ケースは別に買います。

<!-- PRODUCTS -->

## 買ったあと：HDDを20分で休ませる、自分の家の電力計で測る

- **HDDを休ませる**：Linux では `hdparm -S 240` で、20分アクセスがなければHDDを止められます（240×5秒。[hdparm のマニュアル](https://man7.org/linux/man-pages/man8/hdparm.8.html)、英語）。1日に何度もアクセスする使い方なら、止めても電気代はあまり下がりません。
- **自分の家で測る**：同じ機種でも条件で数W変わるので、正確に知りたいならコンセントとの間に電力計を挟んで測ります。電源を入れた直後ではなく、しばらく置いてから読みます。

※価格は2026年11月28日に確認した目安で、変わります。公式の値は2026年12月24日に確認しました。
