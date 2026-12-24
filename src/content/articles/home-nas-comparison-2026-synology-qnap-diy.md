---
title: 自宅NASは2ベイか4ベイか｜Synology・QNAP・自作を容量と電気代で比べる
slug: home-nas-comparison-2026-synology-qnap-diy
description: 2ベイのRAID1で使えるのはHDD 1台分です。容量の式と、DS223j・DS425+・TS-464など5機種の公式の電力から出した1年の電気代で、Synology・QNAP・自作の選び方を整理します。
date: 2026-07-07
updated: 2026-12-25
category: nas
type: comparison
tags: [NAS, Synology, QNAP, 自作NAS, ホームサーバー]
products:
  - name: Synology DS223j
    price: "¥33,000前後"
    spec: "2ベイ / Realtek RTD1619B 1.7GHz / 1GB RAM / 1GbE×1 ※HDD別売"
    pros:
      - 公式の電力はHDD休止時4W・アクセス時16.31W（HDDを入れた状態）
      - 騒音18.2dB(A)（2TBのHDDを全ベイ、アイドル、1mの公式の条件）
    cons:
      - メモリは1GBで増やせない。動画の変換のような重い処理は苦手なことが多い
      - 2ベイなので、RAID1で使える容量は、1台分まで
    affiliate:
      amazon: "B0C8814GKB"
      rakuten: ""
  - name: Synology DS425+
    price: "¥108,000前後"
    spec: "4ベイ / Intel Celeron J4125 / 2GB RAM（最大6GB）/ 2.5GbE×1＋1GbE×1 / M.2×2 ※HDD別売"
    pros:
      - 4ベイで、RAID5なら4台のうち3台分の容量を使える
      - 2.5GbEのポートがある
    cons:
      - 公式の仕様に、ハードウェアでの動画変換の記載が見当たらない
      - アクセス時の電力は28.25Wで、2ベイの機種の倍近い（HDDの台数も倍）
    affiliate:
      amazon: "B0FGPXFW1B"
      rakuten: ""
  - name: QNAP TS-464
    price: "¥124,000前後（8GBモデル TS-464-8G）"
    spec: "4ベイ / Intel Celeron N5095 / 4GB（TS-464-4G）・8GB（TS-464-8G）、最大16GB / 2.5GbE×2 / PCIe Gen3 x2 / M.2×2 / HDMI 2.1 ※HDD別売"
    pros:
      - Intel のCPUで、Jellyfin の公式が内蔵GPUの映像変換に勧める側
      - PCIeスロットで、10GbEのカードなどを足せる
    cons:
      - ZFSの QuTS hero はメモリ8GB以上が必要。4GBの TS-464-4G は増設が要る
      - 公式の電力はドライブを全部入れた状態でディスクスタンバイ21.6W・動作40.5Wと、今回の中でいちばん大きい
    affiliate:
      amazon: "B0BP97WV3R"
      rakuten: ""
  - name: 自作NAS（ミニPC + TrueNAS / Unraid）
    price: "構成しだい"
    spec: "ミニPCなど + HDD/SSD + TrueNAS SCALE / Unraid"
    pros:
      - 構成を自由に決められ、同じ機械で仮想化やコンテナも動かせる
      - ZFSを追加の費用なしで使える
    cons:
      - 構築と故障の対応を自分でやる。メーカーの保証は本体の部品ごと
      - ミニPCはSATAの口が少ない物が多く、3.5インチHDDを何台もつなぐのは難しい
    affiliate:
      rakuten: ""
chart:
  title: "NASのアクセス時の電力（公式の値・HDDを入れた状態）"
  rows:
    - label: "DS224+（2ベイ）"
      value: 14.69
      display: "14.69W"
      highlight: false
    - label: "DS223j（2ベイ）"
      value: 16.31
      display: "16.31W"
      highlight: false
    - label: "DS225+（2ベイ）"
      value: 16.98
      display: "16.98W"
      highlight: false
    - label: "DS425+（4ベイ）"
      value: 28.25
      display: "28.25W"
      highlight: false
    - label: "TS-464（4ベイ）"
      value: 40.536
      display: "40.5W"
      highlight: false
  caption: "4ベイは、HDDを4台入れて測った値なので、2ベイよりHDDの分だけ大きくなります。1年中アクセスし続けた場合、DS223jは年約4,429円、TS-464は年約11,008円です。"
  note: "※Synologyは測定方法の案内で、3.5インチ対応の機種はドライブを全部入れて測るとしています。QNAPは仕様書に「ドライブを全部取り付けた状態」とあります。測ったHDDの種類は各社で違います。"
---

**2ベイのNAS（例：DS223j）にHDDを2台入れたRAID1で使えるのは、HDD 1台分の容量です**（4TB×2台なら4TB、8TB×2台なら8TB）。それより多く保存したいか、あとからHDDを足したいなら4ベイ、動画の変換もさせたいならIntelのCPUの4ベイ（TS-464）です。そもそもNASが要るかは、[診断](/shindan/)で「買わなくてよい」も含めて確かめられます。

ここでの電力と仕様は、各社の公式の仕様書の値です（[DS223j](https://global.download.synology.com/download/Document/Hardware/ProductSpec/DiskStation/23-year/DS223j/jpn/Product_Spec_DS223j_jpn.pdf)・[DS425+](https://global.download.synology.com/download/Document/Hardware/ProductSpec/DiskStation/25-year/DS425+/jpn/Product_Spec_DS425+_jpn.pdf)・[TS-464](https://www.qnap.com/ja-jp/product/ts-464/specs/hardware)、2026年12月24日確認）。当サイトで機材を動かして測った値ではありません。

## 2ベイのRAID1で使えるのはHDD 1台分：5年後の量で2ベイか4ベイかを決める

NASは、HDDが1台こわれても止まらないように組むのがふつうです（RAID）。そのぶん、入れたHDDの全部は使えません。4TBと8TBのHDDで数えると、こうなります。

| 組み方 | HDD | 使える容量 | こわれても大丈夫な台数 |
|---|---|---|---|
| 2ベイ・RAID1 | 4TB×2台 | 4TB | 1台 |
| 2ベイ・RAID1 | 8TB×2台 | 8TB | 1台 |
| 4ベイ・RAID5 | 4TB×4台 | 12TB | 1台 |
| 4ベイ・RAID6 | 4TB×4台 | 8TB | 2台 |

必要な容量の目安は、次の式で出します。

```
5年後の使用量 ＝ いまのデータ量 ＋ 1年で増える量 × 5
```

5年後が3.2TB（4TBの8割。空きを2割残す）までなら、2ベイ・RAID1で4TBのHDDを2台、6.4TBまでなら8TBを2台です。たとえば、いま1.5TBで年0.3TB増えるなら 1.5 ＋ 0.3 × 5 ＝ 3.0TB で4TB、年0.5TB増えるなら 4.0TB で8TBです。くわしくは[4TBと8TBどっち](/articles/nas-hdd-comparison-wd-red-ironwolf/#4tb-8tb)にあります。

| データ | 容量の目安 |
|---|---|
| スマホの写真（1枚3〜5MB） | 1万枚で約40GB |
| 4K動画（1分350MB） | 3分を100本で約105GB |
| 一眼レフのRAW（1枚25〜45MB） | 1万枚で約350GB |
| PC 1台の丸ごとバックアップ | 250GB〜1TB |

## 電気代：HDDが休む時間で、年に数千円変わる

NASは1日中つけておく物です。公式の電力は「アクセス時」と「HDD休止時」の2つで、実際はその間になります。下の表は、どちらかの状態のまま1年動かした場合の電気代です（31円/kWh、[家電公取協の目安単価](https://www.eftc.or.jp/qa/)）。

| NAS | ベイ | HDD休止時 | アクセス時 | 1年（ずっと休止〜ずっとアクセス） |
|---|---|---|---|---|
| DS223j | 2 | 4W | 16.31W | 約1,086〜4,429円 |
| DS224+ | 2 | 4.41W | 14.69W | 約1,198〜3,989円 |
| DS225+ | 2 | 6.08W | 16.98W | 約1,651〜4,611円 |
| DS425+ | 4 | 6.1W | 28.25W | 約1,657〜7,672円 |
| TS-464 | 4 | 21.6W | 40.5W | 約5,871〜11,008円 |

:::details 計算式を見る
- 1年の電気代 ＝ 電力（W）× 24時間 × 365日 ÷ 1,000 × 31円 ＝ 電力（W）× 約271.6円
- DS223j：4 × 271.56 ≒ 1,086円、16.31 × 271.56 ≒ 4,429円
- TS-464：21.618 × 271.56 ≒ 5,871円、40.536 × 271.56 ≒ 11,008円
:::

<!-- FIGURE -->

**値はHDDを入れた状態の物です**。HDDの電力を別に足すと、二重に数えます。各社が測ったHDDの台数と種類はちがうので、機種どうしの差は目安です。HDDを休ませる設定にすると電気代は下がりますが、休ませるかどうかは使い方で決めてください。5年の総額は、[5年間の総額](/sogaku/)でクラウドやミニPCとも比べられます。

## Synology・QNAP・自作は、動画の変換・メモリ・故障の時の直し方がちがう

| | Synology（DS223j・DS425+） | QNAP（TS-464） | 自作（ミニPC＋TrueNAS など） |
|---|---|---|---|
| 動画の変換 | DS223j は苦手なことが多い。DS425+ は公式にハードウェア変換の記載が見当たらない | Intel のCPU（N5095）。[Jellyfin の公式](https://jellyfin.org/docs/general/administration/hardware-selection/)（英語）は、内蔵GPUの映像変換に Intel を勧めている | CPUしだい |
| メモリ | DS223j は1GBで増やせない。DS425+ は最大6GB | 最大16GB。ZFSの QuTS hero は8GB以上が必要（[QNAP の案内](https://www.qnap.com/en/how-to/faq/article/which-qnap-nas-models-support-quts-hero-1)、英語） | TrueNAS の公式の手引きでは最低8GB（[ハードウェアの手引き](https://www.truenas.com/docs/scale/25.04/gettingstarted/scalehardwareguide/)、英語） |
| 足せる物 | DS425+ は M.2×2 | PCIe スロット、M.2×2、HDMI 出力 | 機械しだい |
| 故障の時 | メーカーの手順と保証 | メーカーの手順と保証 | 自分で直す |

自作は、ミニPCのSATAの口が少ないことが多いので、3.5インチHDDを何台もつなぐ前に、口の数と電源を確かめてください。本体の候補は[自宅サーバー向けミニPCの選び方](/articles/mini-pc-osusume-2026/)にあります。

<h2 id="ssd-cache">SSDキャッシュは最初に買わない：写真や動画の保存では速さはHDDとLANで決まる</h2>

下の商品カードの市販の3機種（DS223j・DS425+・TS-464）のうち、M.2のSSDをキャッシュとして足せるのは DS425+ と TS-464 です（どちらもM.2×2。各社の仕様書）。DS224+・DS225+ は、仕様書でM.2の有無を確かめてください。**最初に買う物ではありません。** 次の3つを確かめてから決めます。SSDの値段は、この記事の価格の目安に入れていません。

**1. 使えるSSDが決まっている機種がある**：Synologyの2025年以降のPlusシリーズ（DS425+ など）は、メーカーの互換性リストにないM.2 SSDでは、キャッシュを新しく作れません（[Synologyの説明](https://kb.synology.com/en-global/DSM/tutorial/Drive_compatibility_policies)、英語）。DS425+ のリストにあるのは、Synology製の SNV5420・SNV3410・SNV3400 だけです（2026年12月23日確認）。ほかの機種も、[Synologyの互換性リスト](https://www.synology.com/ja-jp/compatibility)やQNAPの互換性リストで、機種とSSDの型番を確かめてから買ってください。

**2. 効くのは、小さいデータをあちこち読み書きする使い方**：QNAPの[キャッシュの作り方の説明](https://docs.qnap.com/operating-system/quts-hero/5.0.x/en-us/creating-the-ssd-cache-7EE67CF5.html)（QuTS hero 5.0.x、英語）は、小さいデータだけをSSDに載せる「Random I/O」を仮想化やデータベース向け、大きいデータも載せる「All I/O」を動画の配信や大きいファイル向けとしています。同じ説明は、HDDの台数がSSDの3倍以上あるRAID（RAID 0・5・6・10）なら、連続した読み書きではHDDの側のほうが速くなりうる、とも書いています。写真や動画をしまう・家族でファイルを共有する、といった大きいファイルを1回ずつ読み書きする使い方では、速さはHDDとLANで決まります（[家庭内LANを速くする記事](/articles/home-2-5gbe-network-2026/)で計算しています）。

**3. 選んだSSDの中身は消え、書き込みに使うなら2枚以上**：QNAPの同じ説明では、キャッシュに選んだSSDのデータはすべて消えます。読み取りのキャッシュはSSD 1枚から作れますが、書き込み（write log）に使うなら2枚以上の偶数枚が要ります。種類はあとから変えられず、変えるときはキャッシュを消して作り直します。SSDの費用は、書き込みにも使うなら2枚分で考えてください。

**自作（TrueNAS）の場合**：読み取りのキャッシュ（L2ARC）について、[TrueNASのハードウェアの手引き](https://www.truenas.com/docs/scale/25.04/gettingstarted/scalehardwareguide/)（英語）は、メモリ（ARC）のほうが速く、L2ARCの管理にもメモリを使うとしています。容量の目安はメモリの5〜20倍、L2ARC 50GBごとにメモリ約1GBを足す、とあります。

| メモリ | L2ARCの目安（5〜20倍） | いちばん大きくした時に管理に使うメモリ |
|---|---|---|
| 8GB（TrueNASの最低） | 40〜160GB | 160 ÷ 50 ＝ 約3.2GB |
| 16GB | 80〜320GB | 320 ÷ 50 ＝ 約6.4GB |

メモリが8GBのままだと、L2ARCの管理に4割ほどを使う計算です。自作では、SSDを足す前に、メモリを増やせるかを先に見てください（ミニPCのメモリの上限は[ミニPCの比較](/articles/mini-pc-osusume-2026/)）。

## NASのほかに、CMRのHDDと控えの置き場所を最初の予算に入れる

- **HDD**：NAS用で、CMR方式の物にします。WD Red（無印）の2〜6TBは、RAIDの作り直しが遅くなりやすいSMR方式です（[WD の資料](https://documents.westerndigital.com/content/dam/doc-library/en_us/assets/public/western-digital/product/internal-drives/wd-red-hdd/product-brief-western-digital-wd-red-hdd.pdf)、英語）。型番ごとの電力は[データ表のHDD](/data/#cat-hdd)と[NAS用HDDの比較](/articles/nas-hdd-comparison-wd-red-ironwolf/)にあります。
- **控えの置き場所**：RAIDは、HDDが1台こわれた時のための物で、消したファイル・ランサムウェア・落雷や盗難からは守れません。コピーを3つ、2種類の媒体に、1つは別の場所に置くのが基本です（[米CISA のバックアップの案内](https://www.cisa.gov/sites/default/files/publications/data_backup_options.pdf)、英語）。外付けHDDかクラウドを、最初から予算に入れてください。くわしくは[3-2-1ルールの記事](/articles/nas-backup-3-2-1-rule-guide/)にあります。

<!-- PRODUCTS -->

※価格は確認した時の目安で、変わります。仕様と電力は、各社の公式の仕様書（2026年12月24日確認）です。
