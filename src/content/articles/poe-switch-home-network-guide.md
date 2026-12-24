---
title: "ホームラボ向けPoEスイッチおすすめ比較2026｜台数別の選び方と電気代"
slug: poe-switch-home-network-guide
description: "給電が4台までで設定が要らないなら、TP-Link TL-SG1005P（約5,500円、2026年11月28日確認）が候補。ホームラボや自宅ネットワークのPoEスイッチを、給電する台数とVLANの要否で比べ、PoE予算の計算と常時稼働の電気代もまとめました。"
date: 2026-09-28
updated: 2026-12-24
category: network
type: comparison
tags: ["PoEスイッチ", "ホームラボ", "自宅ネットワーク", "ネットワーク機器", "監視カメラ", "Wi-Fiアクセスポイント"]
products:
  - name: TP-Link TL-SG1005P
    price: "¥5,500前後"
    spec: "5ポート（うちPoE+給電4ポート、1ポート最大30W）/ 非管理型 / PoE予算 65W（TP-Link日本の公式の値）/ PD機器をつながない時の消費 最大4.29W（220V・50Hz）"
    pros:
      - PoE予算65Wは、5ポートの4機種の中でいちばん大きい
      - ファンレスで、設定なしにつなぐだけで使える
    cons:
      - 65Wを超えると、優先度の低いポートから給電が止まる（公式）
      - VLANなどの管理機能はない
    affiliate:
      amazon: "B0763TGBTS"
      rakuten: ""
  - name: Netgear GS305P
    price: "¥8,000 前後"
    spec: "5ポート（うちPoE+給電4ポート、1ポート最大30W）/ 非管理型 / PoE予算 63W（GS305Pv3。初代はPoE（802.3af）だけで合計55.5W）/ 外付けACアダプター / スタンバイ1.02W"
    pros:
      - スタンバイ1.02Wと、公式の値では4機種でいちばん小さい
      - ファンレスで小さい
    cons:
      - 初代はPoE+に対応しない。PoE+の機器を使うなら、GS305Pv3（GS305P-300系）かを確かめる
      - 電源は外付けのACアダプター
    affiliate:
      amazon: "B0CMXG41F7"
      rakuten: ""
  - name: TP-Link TL-SG1210P
    price: "¥12,900前後"
    spec: "PoE+給電8ポート + ギガビットRJ45 1ポート + SFP 1つ / 非管理型 / PoE予算 63W / PoEオートリカバリー・分離モード・拡張モード（最大250m・10Mbps）"
    pros:
      - PoE+のポートが8つあり、SFPで光ファイバーにもつなげる
      - 応答しないPoE機器を自動で再起動する「PoEオートリカバリー」がある（公式）
    cons:
      - ポートは8つでも合計は63Wなので、5ポートの機種と同じ台数までしか給電できないことが多い
      - VLANの設定や、時間を決めた再起動はできない（ポート1〜4と5〜8を分ける分離モードはある）
    affiliate:
      amazon: "B08562FQTW"
      rakuten: ""
  - name: Ubiquiti USW-Lite-8-PoE
    price: "流通価格の幅が大きい（2026年11月時点、Amazonでは第三者出品で3万円台）"
    spec: "8ポート（うちPoE+給電4ポート）/ 管理型（UniFi Network）/ PoE予算 52W / VLAN対応 / 消費 最大8W（PoE出力を除く）、60W（含む）"
    pros:
      - VLANを設定でき、実験用の機器を家族のネットワークから分けられる
      - ファンレス
    cons:
      - 設定と管理は UniFi Network を使う前提
      - Amazonでは第三者出品が中心で、販売元と保証の確認が要る
    affiliate:
      amazon: "search"
      rakuten: ""
chart:
  title: "PoEスイッチが給電できる合計（PoE予算・公式の値）"
  rows:
    - label: "TL-SG1005P"
      value: 65
      display: "65W"
      highlight: false
    - label: "GS305P（v3）"
      value: 63
      display: "63W"
      highlight: false
    - label: "TL-SG1210P"
      value: 63
      display: "63W"
      highlight: false
    - label: "USW-Lite-8-PoE"
      value: 52
      display: "52W"
      highlight: false
  caption: "ポートの数が倍のTL-SG1210Pでも、給電できる合計は5ポートの機種と同じ63Wです。何台つなげるかは、ポートの数ではなく、この合計で決まります。"
  note: "※各社の公式の仕様の値（2026年12月24日確認）。"
---

PoEでつなぐ機器が**4台まで**で設定も要らないなら、5ポートの[TL-SG1005P](#p-1)かGS305Pで足ります。8ポートのTL-SG1210Pも、給電できる合計は63Wで同じなので、**5台目以降に給電したいだけなら合計Wが先に足りなくなります**。実験用の機器を家族のネットワークから分けたい（VLAN）なら、管理型のUSW-Lite-8-PoEです。

下の計算は、各社の公式の値だけで作っています。当サイトで機器をつないで測った値ではありません。

## 何台つなげるか：給電できる合計から数える

PoEスイッチには「1ポートあたりの上限」と「全部のポートの合計（PoE予算）」があります。つなげる台数を決めるのは、たいてい合計のほうです。

数え方は2通りあります。

1. **機器のクラスの上限で数える（いちばん安全）**：PoE（802.3af）の機器は、スイッチ側で1台15.4Wまで、PoE+（802.3at）は30Wまでの電力を使うことがあります（[Ethernet Alliance の規格の解説](https://ethernetalliance.org/wp-content/uploads/2019/12/WP_EA_Overview8023bt_V2p1_FINAL.pdf)、英語）。
2. **機器の公式の最大消費で数える**：たとえば Wi-Fi 7 のアクセスポイント UniFi U7 Pro は、公式の最大消費が21W（PoE+）です（[Ubiquiti の技術仕様](https://techspecs.ui.com/unifi/wifi/u7-pro)、英語）。起動時や将来の追加の分として、当サイトは3割の余裕を見て1台27.3W（21W×1.3）で数えます。

| スイッチ | 給電の合計 | PoEのポート | PoE機器（15.4W）なら | PoE+機器（30W）なら | U7 Pro（21W＋3割）なら |
|---|---|---|---|---|---|
| TL-SG1005P | 65W | 4 | 4台 | 2台 | 2台 |
| GS305P（v3） | 63W | 4 | 4台 | 2台 | 2台 |
| TL-SG1210P | 63W | 8 | 4台 | 2台 | 2台 |
| USW-Lite-8-PoE | 52W | 4 | 3台 | 1台 | 1台 |
| BS-GS2016P（16ポートの例） | 180W | 16 | 11台 | 6台 | 6台 |

:::details 計算式を見る
- 台数 ＝ 給電の合計 ÷ 1台あたりの電力（小数点以下は切り捨て。PoEのポートの数を超える時は、ポートの数）
- TL-SG1005P：65 ÷ 15.4 ＝ 4.2 → 4台、65 ÷ 30 ＝ 2.1 → 2台、65 ÷ 27.3 ＝ 2.4 → 2台
- TL-SG1210P：63 ÷ 15.4 ＝ 4.1 → 4台（ポートは8つあっても4台）
- USW-Lite-8-PoE：52 ÷ 15.4 ＝ 3.4 → 3台、52 ÷ 30 ＝ 1.7 → 1台
- BS-GS2016P：180 ÷ 15.4 ＝ 11.7 → 11台
:::

<!-- FIGURE -->

**読み方**：PoE+のカメラやアクセスポイントを3台以上つなぐなら、表の5ポート・8ポートの機種はどれも合計が足りなくなることがあります。そのときは、合計の大きい機種（例：16ポートで180Wの[バッファロー BS-GS2016P](https://www.buffalo.jp/product/detail/bs-gs2016p.html)。2014年発売で、メーカーは後継機を案内しています。ファンを搭載）を選ぶか、2台に分けます。

合計を超えた時の動きは機種で違います。TL-SG1005Pは、65Wを超えると優先度の低いポートから給電を止めると公式に書いています（[TP-Link の製品ページ](https://www.tp-link.com/jp/business-networking/poe-switch/tl-sg1005p/)）。

## 4機種の違い（給電の台数のほかに）

| 使い方 | 向いている機種 | 理由 |
|---|---|---|
| 4台まで・設定なし | TL-SG1005P／GS305P | 合計65W／63W。どちらもファンレス |
| 5台以上にLANを配りたいが、給電は4台まで | TL-SG1210P | PoE+のポートが8つとSFP。応答しない機器を自動で再起動する機能がある（[公式](https://www.tp-link.com/jp/business-networking/poe-switch/tl-sg1210p/)） |
| VLANで分けたい・UniFiでそろえている | USW-Lite-8-PoE | VLAN対応。管理は UniFi Network が前提 |

GS305Pは、**初代とv3で中身が違います**。初代はPoE（802.3af、1ポート15.4Wまで）だけで合計55.5W（[初代の取付ガイド](https://www.downloads.netgear.com/files/GDC/GS305P/GS305P_GS305PP_IG_EN.pdf)、英語）、v3はPoE+で合計63Wです（[NETGEAR の製品ページ](https://www.netgear.com/jp/business/wired/switches/unmanaged/gs305p/)）。PoE+の機器を使うなら、型番が GS305P-300系かを確かめてください。

## 1年中つけたときの電気代

スイッチは1日中つけておく物なので、機器に給電していない時の本体の電力も効きます。1Wを1年つけると、約272円です（31円/kWh、[家電公取協の目安単価](https://www.eftc.or.jp/qa/)、令和4年7月22日改定・税込）。

| スイッチ | 給電していない時の電力（公式の条件） | 1年の電気代 |
|---|---|---|
| GS305P（v3） | 1.02W（スタンバイ。測定条件の説明はなし） | 約277円 |
| TL-SG1005P | 4.29W（PD機器をつながない時の最大、220V・50Hz） | 約1,165円 |
| TL-SG1210P | 7.0W（PD機器をつながない時の最大、220V・50Hz） | 約1,901円 |
| USW-Lite-8-PoE | 8W（PoE出力を除く最大） | 約2,172円 |

ここに、つないだ機器の分が加わります。U7 Pro を1台、公式の最大の21Wのまま1年中動かすと約5,703円です（実際は、これより少ないことが多い）。各機種の値と出典は、[機材のデータ表のスイッチ](/data/#cat-switch)にもまとめています。

## 買う前に確かめること

- **ケーブルの長さ**：LANの伝送距離は100mまでです（[BS-GS2016P の仕様](https://www.buffalo.jp/product/detail/bs-gs2016p.html)）。TL-SG1210Pには、ポート1〜4を最大250m（10Mbps）にする拡張モードがあります。
- **管理型の最初の設定**：管理型は最初の設定が必要で、方法は機種で違います。USW-Lite-8-PoE は UniFi Network で登録します。
- **ONUやルーター**：データのためにはつなげますが、PoEで電源を取る物はふつうありません。ACアダプターはそのまま使います。

<!-- PRODUCTS -->

※価格は2026年11月28日に確認した目安で、変わります。PoE予算・消費電力は各社の公式の仕様（2026年12月24日確認）です。

関連：[家庭内LANを2.5GbE化する機材](/articles/home-2-5gbe-network-2026/)
