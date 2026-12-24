---
title: 中古法人ミニPCで自宅サーバー化｜ThinkCentre・OptiPlex選び方2026
slug: used-business-mini-pc-home-server-guide
description: 中古法人ミニPC（ThinkCentre・EliteDesk・ProDesk・OptiPlex）で自宅サーバーを始める選び方。CPU型番とM.2の接続を公式仕様で確認。ProDesk 400 G5は通常5Wで電気代は年約1,358円。6機種を比較します。
date: 2026-09-14
updated: 2026-12-25
category: mini-pc
type: comparison
priceCheckedOn: "2026年11月28日"
tags: [中古ミニPC, ThinkCentre, OptiPlex, 自宅サーバー, Proxmox]
products:
  - name: Lenovo ThinkCentre M720q（第8・9世代Core）
    price: "¥12,000前後"
    spec: "第8・9世代Core（T型番）・Celeron・Pentiumの構成がある / DDR4 SO-DIMM×2・最大32GB / SSD用M.2×1（NVMe）＋2.5インチ×1 / 1GbE×1 / B360チップセット（LenovoのPSREF）"
    pros: ["M.2のNVMe SSDと2.5インチのSSD・HDDを、1台ずつ同時に積める（PSREF）", "メモリは2枚で最大32GB（PSREF）", "M920qより約6,000円安い（2026年11月28日の目安）"]
    cons: ["チップセットはB360で、vPro（AMT）の欄がない。電源を入れるだけならWake-on-LAN（PSREFに対応と記載）でできるが、OSが動いていない時に画面を遠くから操作したいならM920q", "2.5インチのディスクと、PCIeのカードは同時に使えない（PSREF）", "ACアダプターが付かない出品は、純正の出力（65W・90W・135W）を確かめて用意する"]
    affiliate:
      amazon: "search"
      rakuten: ""
  - name: Lenovo ThinkCentre M920q（第8・9世代Core・vPro）
    price: "¥18,000前後"
    spec: "第8・9世代Core（T型番）・Celeron・Pentiumの構成がある / DDR4 SO-DIMM×2・最大32GB / SSD用M.2×1（NVMe）＋2.5インチ×1 / 1GbE×1 / Q370チップセット・Intel AMT 12.0の構成あり（LenovoのPSREF）"
    pros: ["vPro（Intel AMT 12.0）の構成がある。使えるかは出品のCPU型番で確かめる", "メモリ・M.2・2.5インチの構成はM720qと同じ（PSREF）", "i5-9500Tなど第9世代の個体を選べば、Windows 11の対応CPUにも入る"]
    cons: ["この記事の6機種で最も高い（約18,000円、2026年11月28日の目安）", "Celeron・Pentiumの個体もあるので、CPU型番を必ず見る", "2.5インチのディスクと、PCIeのカードは同時に使えない（PSREF）"]
    affiliate:
      amazon: "search"
      rakuten: ""
  - name: Dell OptiPlex 3060 Micro
    price: "¥10,000前後"
    spec: "CPUは出品のCPU型番で確認 / メモリ・M.2の対応（NVMe／SATA）は、型番の公式仕様で確認"
    pros: ["この記事の6機種で2番目に安い（約10,000円、2026年11月28日の目安）", "Pi-holeなど軽い用途を、まず安く試すのに向く"]
    cons: ["M.2の対応（NVMe／SATA）は、買う前に型番の公式仕様で確かめる", "メモリの上限と消費電力も、当サイトではDellの公式資料で確かめられていない"]
    affiliate:
      amazon: ""
      rakuten: ""
  - name: Dell OptiPlex 5070 Micro
    price: "¥16,000前後"
    spec: "CPUは出品のCPU型番で確認 / M.2の対応（NVMe／SATA）とメモリの上限は、型番の公式仕様で確認"
    pros: ["i5-9500Tなど第9世代のCoreの出品なら、Windows 11の対応CPUにも入る（出品のCPU型番で確認）"]
    cons: ["OptiPlex 3060 Microより約6,000円高い（2026年11月28日の目安）", "M.2・メモリ・消費電力は、当サイトではDellの公式資料で確かめられていない"]
    affiliate:
      amazon: "search"
      rakuten: ""
  - name: HP EliteDesk 800 G4 Desktop Mini
    price: "¥14,000前後"
    spec: "第8世代Coreほか / DDR4 SODIMM×2・最大32GB / SSD用M.2×2（2230／2280）/ 1GbE×1（HPのQuickSpecs）"
    pros: ["SSD用のM.2が2つあり、OS用とデータ用を分けられる（QuickSpecs）", "メモリは2枚で最大32GB（QuickSpecs）", "動作音の公表値がある（アイドル20dB、典型構成。QuickSpecs）"]
    cons: ["消費電力は、HPの資料に2つの値があってどちらか決められないため、当サイトでは数字を載せていない", "vProの有無は、出品のCPU型番で確かめる"]
    affiliate:
      amazon: "search"
      rakuten: ""
  - name: HP ProDesk 400 G5 Desktop Mini
    price: "¥9,000前後"
    spec: "Celeron G4930T／Core i3-9100T／i5-9500T／i5-9600T（構成で違う）/ DDR4 SODIMM×2・最大64GB / M.2 2280 NVMe（PCIe x4）/ 1GbE×1 / 消費電力 通常5W・最大30W（Core i3・i5、HPの公式仕様）"
    pros: ["この記事の6機種で最も安い（約9,000円、2026年11月28日の目安）", "消費電力の公式の値がある（通常5W・最大30W。最小構成・本体のみ）", "HPの仕様表のメモリ上限は64GB（注文時の構成は32GBまで）"]
    cons: ["Celeronの個体もあるので、CPU型番を必ず見る", "HPの公式仕様のM.2はNVMe。M.2 SATAのSSDは公式資料に記載がないため選ばない", "有線LANはRealtekの1GbE"]
    affiliate:
      amazon: "search"
      rakuten: ""
chart:
  title: "5年間つけっぱなしにしたときの電気代"
  rows:
    - label: "5W（ProDesk 400 G5の「通常」・公式）"
      value: 6789
      display: "約6,789円"
      highlight: true
    - label: "8W（仮の値）"
      value: 10862
      display: "約10,862円"
      highlight: false
    - label: "15W（仮の値）"
      value: 20367
      display: "約20,367円"
      highlight: false
    - label: "30W（ProDesk 400 G5の「最大」・公式）"
      value: 40734
      display: "約40,734円"
      highlight: false
  caption: "公式の値があるのはProDesk 400 G5だけです。いつも「通常」の5Wなら5年で約6,789円。30W（最小構成・本体のみの「最大」）で計算すると約40,734円です。部品を足すと変わります。8W・15Wは出典のない仮の値です。"
  note: "※31円/kWh、24時間365日。1Wで年約271.56円。5W・30WはHP ProDesk 400 G5 DMの仕様表（Core i3・i5、最小構成・本体のみ）。"
---

## 中古の法人ミニPCで始めてよい。ただし同じ型名でもCPUとM.2は出品ごとに違う

中古の法人向けミニPC（ThinkCentre Tiny、EliteDesk／ProDesk Mini、OptiPlex Micro）は、自宅サーバーの最初の1台に使えます。Linux や Proxmox VE を入れ、Pi-hole や Docker のアプリを動かす用途です。ただし同じ型名でも、中のCPUやディスクは出品ごとに違います。

| やりたいこと | 選ぶもの | 理由（公式の仕様） |
|---|---|---|
| まず安く、軽いアプリを動かす | **HP ProDesk 400 G5 Mini**（約9,000円） | 6機種で最も安く、消費電力の公式の値（通常5W）がある。メモリ上限64GB、M.2はNVMe |
| Proxmoxで仮想マシンを複数 | **ThinkCentre M920q** か **M720q**（第9世代のi5の個体） | メモリは2枚で最大32GB。M.2のNVMeと2.5インチを同時に積める |
| OSが止まっている時も、画面やBIOSを遠くから操作したい | **ThinkCentre M920q**（vProのCPUの個体） | Q370チップセットで、Intel AMT 12.0の構成がある。M720qにはない（電源を入れるだけなら、どちらもWake-on-LANでできる） |
| OS用とデータ用のSSDを分けたい | **EliteDesk 800 G4 Mini** | SSD用のM.2が2つある |
| OptiPlexが安く出ている | 買う前に**型番の公式仕様**を見る | M.2がNVMeかSATAか、メモリの上限を、当サイトでは確かめられていない |

価格はどれも2026年11月28日時点の中古の目安です。仕様の出典は、Lenovoの [M720 Tiny の PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M720_Tiny/ThinkCentre_M720_Tiny_Spec.pdf) と [M920 Tiny の PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M920_Tiny/ThinkCentre_M920_Tiny_Spec.pdf)、HPの [EliteDesk 800 G4 の QuickSpecs](https://h20195.www2.hp.com/v2/getpdf.aspx/c06040430.pdf) と [ProDesk 400 G5 DM の仕様表](https://jp.ext.hp.com/content/dam/jp-ext-hp-com/jp/ja/ec/lib/products/desktops/spec_pdf/400g5dm_cto.pdf) です（いずれも英語または日本語のPDF、2026年12月24日確認）。同じ値は [機材のデータ表](/data/#cat-minipc) にもまとめています。

**持っている物で答えが変わります。** すでにNASがあり、ファイルの保存はそちらで足りているなら、ミニPCはアプリを動かす係だけでよく、2.5インチのベイは要りません。NASがなく、ミニPCにデータも置くなら、内蔵のディスクとは別に控え（バックアップ）の置き場が要ります。どちらを先に買うか迷う人は、[ミニPCとNASのどっち](/articles/mini-pc-vs-nas-docchi/) か、5つの質問に答える [診断](/shindan/) で決められます。使っていないPCがあるときの診断の答えは、用途で変わります。動画を見る・いろいろなソフトを試す用途なら、買う前にそのPCで試すのが答えです。写真・書類の保存では、1TBまでならクラウド、予算が3万円より多く1日中つけておけるなら、使っていないPCがあっても答えはNAS（2ベイ。4TBより多く、7万円より多く出せるなら4ベイ）です。

<!-- AD -->

## 6機種の公式の仕様：内蔵の有線LANは、確かめた4機種とも1GbE

Lenovo と HP は、上の公式の資料で確かめた値です。Dell の仕様のページは、当サイトからは開けなかったため（2026年12月24日）、OptiPlex の欄は空けています。

| 機種 | 中古の目安 | CPU（構成で違う） | メモリ上限 | ストレージ | 有線LAN |
|---|---|---|---|---|---|
| ThinkCentre M720q | 約12,000円 | 第8・9世代Core（T型番）、Celeron、Pentium | 32GB（2枚） | M.2 NVMe×1＋2.5インチ×1 | 1GbE（I219-V） |
| ThinkCentre M920q | 約18,000円 | 同上。vPro（AMT 12.0）の構成あり | 32GB（2枚） | M.2 NVMe×1＋2.5インチ×1 | 1GbE（I219-LM） |
| OptiPlex 3060 Micro | 約10,000円 | 出品のCPU型番で確認 | 型番の公式仕様で確認 | M.2の接続は型番の公式仕様で確認 | 型番の公式仕様で確認 |
| OptiPlex 5070 Micro | 約16,000円 | 出品のCPU型番で確認 | 型番の公式仕様で確認 | M.2の接続は型番の公式仕様で確認 | 型番の公式仕様で確認 |
| EliteDesk 800 G4 Mini | 約14,000円 | 第8世代Coreほか | 32GB（2枚） | SSD用M.2×2（2230／2280） | 1GbE（I219-LM） |
| ProDesk 400 G5 Mini | 約9,000円 | Celeron G4930T、i3-9100T、i5-9500T、i5-9600T | 64GB（2枚） | M.2 2280 NVMe（PCIe x4）×1 | 1GbE（Realtek） |

公式の仕様を確かめた4機種は、内蔵の有線LANがどれも1GbEです（OptiPlexは未確認）。2.5GbE が要るなら、USB の 2.5GbE アダプターなどを足すことになります。考え方は [自宅の2.5GbE](/articles/home-2-5gbe-network-2026/) にまとめています。

### M920q と M720q の約6,000円の差は、おもに vPro の構成

Lenovo の PSREF で比べると、2台はメモリ・M.2・2.5インチ・大きさ（179×183×34.5mm）が同じで、おもな違いはチップセットです（有線LANのコントローラーも I219-V と I219-LM で違います）。M720q は B360、M920q は Q370 で、M920q にだけ「Intel vPro with Intel AMT 12.0」の構成があります。

2026年11月28日の目安では、M920q が約18,000円、M720q が約12,000円で、差は約6,000円です。この差で手に入るのは、仕様の上ではおもに vPro の構成です。ただし、**遠くから電源を入れるだけなら、vPro は要りません。** M720q の PSREF にも、有線LAN が Wake-on-LAN に対応すると書かれています。vPro（Intel AMT）でしかできないのは、OS が動いていない時や眠っている時でも、画面とキーボードを遠くから操作できること（KVM）です（[Intel の KVM の説明](https://www.intel.com/content/www/us/en/docs/active-management-technology/developer-guide/2021/kvm.html)、英語。KVM は vPro の機種だけ）。BIOS の設定を変えたい、OS が起動しない理由を画面で見たい、という人には意味のある差です。電源を入れたあとは SSH でつなげれば足りる人は、M720q で十分です。M920q でも、CPU が vPro に対応していない個体（Celeron など）では使えないので、CPU の型番を確かめてください。

どちらも、**2.5インチのディスクと PCIe のカードは同時に使えない**と PSREF に書かれています。LAN のカードを足したい人は、2.5インチのベイをあきらめる前提で考えてください。

### OptiPlex の M.2 は、型番ごとの公式の仕様で確かめる

「M.2スロットあり」と書かれていても、NVMe の SSD が使えるとは限りません。SATA だけに対応する M.2 に NVMe の SSD を挿しても、認識しません。OptiPlex Micro は、当サイトでは Dell の公式資料を確かめられていないため、**買う前に、Dell のサポートの「仕様」の資料で、その型番の M.2 が NVMe か SATA かを確かめてください**。サービスタグ（本体のラベルの番号）で調べると、その1台の出荷時の構成も分かります。同じ値段なら、当サイトで公式の仕様を確かめられた ThinkCentre か HP のほうが、届いてからの食い違いを減らせます。

なお、HP ProDesk 400 G5 Desktop Mini は、HP の公式仕様では M.2（PCIe x4）の NVMe です。M.2 の SATA の SSD は公式資料に記載がないため、選ばないでください。

### HP の消費電力は、400 G5 だけ数字を出す

ProDesk 400 G5 DM の仕様表には、消費電力の「通常」が Celeron で4W、Core i3・i5 で5W、「最大」が30W とあります（最小構成・本体のみの値）。HP は「通常」がアイドルかどうかは書いていません。

EliteDesk 800 G4 は、QuickSpecs の中にアイドルの値が2つ（シリーズの欄と、CPU 版の欄）あり、どちらがこの機種の値か決められません。そのため、当サイトでは数字を出していません。Lenovo の PSREF には消費電力の値がなく、書いてある 65W・90W・135W は AC アダプターの出力（上限）で、消費電力ではありません。

<!-- PRODUCTS -->

## 電気代：公式の値があるのは ProDesk 400 G5 だけ

24時間365日つけたままにした電気代は、次の式で計算します。単価は [家電公取協の目安単価](https://www.eftc.or.jp/qa/) の31円/kWh です。

```
年間の電気代（円） = 消費電力(W) × 24時間 × 365日 ÷ 1000 × 31円
1Wあたり = 24 × 365 ÷ 1000 × 31 = 年 約271.56円
```

| 消費電力 | 出典 | 1年 | 5年 |
|---|---|---|---|
| 5W | ProDesk 400 G5 の「通常」（Core i3・i5、公式） | 約1,358円 | 約6,789円 |
| 6W | 仮の値 | 約1,629円 | 約8,147円 |
| 8W | 仮の値 | 約2,172円 | 約10,862円 |
| 15W | 仮の値 | 約4,073円 | 約20,367円 |
| 30W | ProDesk 400 G5 の「最大」（公式） | 約8,147円 | 約40,734円 |

6W・8W・15W は、**出典のない仮の値**です。ThinkCentre・EliteDesk・OptiPlex は公式の値を確かめられていないので、機種の名前を付けて並べていません。かりに6〜8Wなら、年に約1,629〜2,172円です。動画の変換などで CPU を使う時間が長いと、電力は上がります。自分の1台の値は、[5年間の総額の「電気代の出し方」](/sogaku/#denkidai) の方法で確かめられます。

<!-- FIGURE -->

### M920q と ProDesk 400 G5 の約9,000円の差は、5年の電気代では埋まらない

ProDesk 400 G5（約9,000円）と M920q（約18,000円）の差は約9,000円です。高いほうの機種が、安いほうより何W少なければ、電気代で9,000円を取り返せるかを、年数ごとに計算します。

| 使う年数 | 1Wの差でたまる額 | 9,000円を取り返すのに要る差 |
|---|---|---|
| 1年 | 約272円 | 約33.1W |
| 2年 | 約543円 | 約16.6W |
| 3年 | 約815円 | 約11.0W |
| 4年 | 約1,086円 | 約8.3W |
| 5年 | 約1,358円 | 約6.6W |

ProDesk 400 G5 が仕様表の「通常」5Wで動くなら、M920q がそれより6.6W以上少なくなることはないので、**この2台の差は5年の電気代では埋まりません。** ほかの組み合わせは電力の値がなく、比べられません（たとえば差が5,000円なら5年で約3.7W、1,000円なら約0.7Wの差で埋まる計算です）。M920q を選ぶ理由は、vPro・2.5インチのベイなどの機能です。

ProDesk 400 G5 を5年使う総額は、本体 約9,000円＋電気代 約6,789円（通常5Wのまま）＝ **約15,789円** です。足りないメモリや SSD、付いていない AC アダプター、データの控えを置く外付けの HDD を買う分は入れていません（控えの考え方は [NASバックアップの3-2-1ルール](/articles/nas-backup-3-2-1-rule-guide/)）。HDD や UPS まで入れた5年の総額は、[5年間の総額](/sogaku/) で計算できます。

<!-- AD -->

## 選ぶ順番：CPU型番 → M.2 → メモリ → ACアダプター → vPro

1. **CPU の型番**：同じ型名でも、Celeron から Core i7 まであります。Windows も使うなら、第8世代以降の Core を選んでください。第6・7世代の Core i5 は、Windows 11 の [対応CPU一覧](https://learn.microsoft.com/en-us/windows-hardware/design/minimum/supported/windows-11-supported-intel-processors) にありません。Windows 10 のサポートは2025年10月14日に終わりました（個人向けの延長セキュリティ更新は2027年10月12日まで。[Microsoft](https://www.microsoft.com/windows/extended-security-updates)）。Linux だけで使うなら、この条件は関係ありません。
2. **M.2 の接続（NVMe か SATA か）**：上の表で確かめ、OptiPlex は Dell の型番ごとの仕様で確かめます。
3. **メモリ**：仮想マシンを複数動かすなら、2枚で32GBまで積める機種を選びます。積んでいる量は出品ごとに違うので、足りない分を買う費用も見込んでください。
4. **AC アダプター**：付いていない出品があります。ThinkCentre の純正は 65W・90W・135W の3種類（PSREF）です。本体の型番と、純正のアダプターのW数を確かめてから用意してください。
5. **vPro**：電源を入れるだけなら Wake-on-LAN で足ります。OS が動いていない時に、画面や BIOS を遠くから操作したいときだけ選びます。M920q は Q370 の構成、ほかの機種は出品の CPU 型番で確かめます。

ディスクの数で言えば、ThinkCentre は M.2 と2.5インチが1つずつ、EliteDesk 800 G4 は M.2 が2つ、ProDesk 400 G5 は M.2 が1つです。**3.5インチHDDを2台入れる作りではないので、大容量を2台に重ねて保存したい人にはNASが向きます。** 比べ方は [家庭用NASの比較](/articles/home-nas-comparison-2026-synology-qnap-diy/) にまとめています。

## 家のLANにつなぐ前に：Windows のライセンスと、前の会社の AMT の設定

### 「Windows 付き」なら、ライセンスが正規かを見る

中古の法人機は、Windows のライセンスが付かない状態で売られていることがあります。「Windows 付き」と書いていない出品は、OS を自分で入れる前提で考えてください。Linux のサーバーにするなら、ここは問題になりません。

「Windows 付き」の出品は、Microsoft の [コンピューター購入の案内（How to Tell）](https://www.microsoft.com/ja-jp/howtotell/hardware-pc-purchase) にある点を、届いたらすぐ確かめます。

- 本体に COA（正規品の証明のラベル）か、Microsoft が認めた再生業者の PC に付く「Genuine Microsoft Refurbisher」のラベル（2020年10月から）があるか。Windows Pro なのに正規のラベルも COA も見当たらないときは、正しくライセンスされていないおそれがあると、この案内に書かれています。
- プロダクトキーを隠す銀色の部分が、大きくはがされていないか。ソフトを付けずに COA だけで売られている物は、偽物の可能性が高いとされています。
- 付いてきた回復用のメディアが、その PC の物か。回復用のメディアは、もともと出荷された機器でしか有効でなく、別の機器では認証できないことがあります。

当てはまらない点があれば、使い始める前に売った店にライセンスの種類を聞いてください。

### vPro の個体は、前の持ち主の AMT の設定を消して、パスワードを変える

vPro の CPU の個体（M920q の vPro の構成など）は、前の会社が Intel AMT（遠くから電源や画面を操作する仕組み）を設定したまま売られていることがあります。そのままだと、前の持ち主の設定で遠くから操作できる状態が残ることがあるので、家の LAN につなぐ前に次を行います。

1. 起動の直後に MEBx（Intel ME の設定画面）を開きます。開くキーと、BIOS のどこで AMT を切り替えるかは、メーカーの説明で確かめます。
2. MEBx の「Full Unprovision」で、前の設定を消します。Intel の資料では、ネットワーク・証明書・管理者の設定などは消えますが、**MEBx のパスワードは初めの値に戻りません**（[Intel の AMT の資料](https://software.intel.com/sites/manageability/AMT_Implementation_and_Reference_Guide/WordDocuments/restoringintelamttofactorymode.htm)、英語）。
3. MEBx のパスワードを、自分の長い物に変えます。前の持ち主のパスワードが分からず開けないときは、Intel の案内では、CMOS 電池を外して5分以上待つと初めのパスワード（admin）に戻ります。機種によっては、BIOS で AMT を一度切って入れ直す必要があります（[Intel のサポート](https://www.intel.com/content/www/us/en/support/articles/000006328/technologies.html)、英語）。CMOS 電池を外すと、BIOS の設定も工場出荷の状態に戻ります。
4. AMT を使わないなら、BIOS か MEBx で切っておきます。

BIOS 自体にパスワードがかかっていて、出品の説明に「BIOS 初期化済み」「パスワードなし」とない個体は、起動の順も AMT の設定も変えられないことがあります。届いたら、まず BIOS の画面が開けるかを確かめてください。

## 入れる OS：Proxmox VE か Ubuntu Server

Proxmox VE の入れ方は、公式の手順と [TrueNAS・Unraid・Proxmoxの比較](/articles/truenas-unraid-proxmox-comparison-2026/#proxmox) にまかせ、ここでは中古の法人機で気をつける点だけ書きます。

1. 起動の直後に BIOS の画面を開き、USB メモリから起動する順にします。開くキーは起動時の画面か、メーカーの説明で確かめます（例：F1、F2、F10）。
2. Proxmox VE は 8.1 から Secure Boot に対応しています。古い ISO で起動しないときだけ、Secure Boot を切って試します。
3. ISO を USB メモリに書き込みます（balenaEtcher、Rufus なら「DDモード」、または `dd`）。**USB メモリの中身は消えます。** `dd` は書き込み先を取り違えるとそのディスクが上書きされるので、`lsblk` で名前を確かめてから使ってください。
4. **インストール先のディスクの中身は、すべて消えます。** 中古の SSD に何か残っていても、入れたあとは戻せません。2.5インチと M.2 の両方にディスクがあるときは、入れる先を取り違えないでください。
5. 停電のあとに自動で立ち上がるよう、BIOS で「電源が戻ったら起動する」設定にします。項目の名前は、メーカーで違います。

Docker だけで足りるなら、Ubuntu Server に Pi-hole を入れる方法もあります。Ubuntu Serverでも、インストール先の中身は消えます。入れる例は次のとおりです。**当サイトでは、この設定を動かして確かめていません。** 最初は試し用のフォルダで動かし、設定の控えがとれることと、元に戻せることを確かめてから使ってください。

```yaml
services:
  pihole:
    image: pihole/pihole:latest
    ports:
      - "53:53/tcp"
      - "53:53/udp"
      - "8080:80/tcp"
    environment:
      TZ: "Asia/Tokyo"
      # Pi-hole v6 以降の管理画面パスワード
      FTLCONF_webserver_api_password: "your_password_here"
      # Docker の標準（bridge）ネットワークで動かすときに必要
      FTLCONF_dns_listeningMode: 'ALL'
    volumes:
      - "./etc-pihole:/etc/pihole"
    restart: unless-stopped
```

`your_password_here` は、**必ず自分の長いパスワードに変えてから**起動してください。管理画面（8080番）とDNS（53番）は家のLANの中だけで使い、ルーターのポート開放でインターネットに公開しないでください。

Ubuntu Serverでは、最初から動いている systemd-resolved が53番ポートを使うため、このままではPi-holeを起動できません。起動する前に、[Pi-hole公式の手順](https://docs.pi-hole.net/docker/tips-and-tricks/)で DNSStubListener を無効にしてください。

## 届いてから困ること：NVMe が認識しない、Celeron だった、SSD がすり減っていた

- **M.2 の規格違い**：SATA 専用の M.2 に NVMe の SSD を挿しても認識しません。OptiPlex は型番ごとの公式の仕様で、ほかの機種は上の表で確かめてください。
- **CPU が思ったものと違う**：型名だけで買うと、Celeron の個体のことがあります。出品の説明か写真で CPU の型番を見てください。
- **付いてきた SSD の消耗**：前の持ち主の使い方で、すり減り方が違います。Linux なら `smartctl` で書き込み量や異常の記録を見られます。24時間動かすなら、新しい SSD に換える費用も最初の予算に入れておきます。
- **SSD を換えると中身は消える**：付いてきた SSD から新しい SSD に換えるときは、新しい SSD に OS を入れ直します。前の SSD に置いたデータは、先に別の場所へ写してください。

## 保証・HDD 2台・GPU が要るなら、中古の法人ミニPCは向かない

- **保証やサポートが要る**：中古品の保証は、売る店によって違います（なし、または短い期間のことがあります）。メーカーの保証が要るなら、新品のミニPCを [ミニPCおすすめ5選](/articles/mini-pc-osusume-2026/) から選んでください。
- **大きなデータを2台のディスクに重ねて守りたい**：3.5インチHDDを2台入れる作りではないので、大容量を2台に重ねて保存したい人にはNASが向きます。
- **GPU を使う重い処理（AI の推論など）**：この6機種で確かめた構成は、CPU 内蔵のグラフィックスです。ThinkCentre の PCIe は low-profile の1本で、電源も AC アダプターです。

ほかの省電力の機種と比べたい人は、[省電力ミニPC](/articles/low-power-mini-pc-idle-under-10w-home-server/)、メモリと SSD を増やせるかは [ミニPCの比較の「メモリとSSDを増やせるか」](/articles/mini-pc-osusume-2026/#memory-ssd) をご覧ください。

---
※中古の価格は2026年11月28日時点の目安で、状態や付属品で変わります。仕様と消費電力は、LenovoのPSREF、HPのQuickSpecs・仕様表の記載です（2026年12月24日確認）。OptiPlexはDellの公式資料を確かめられていません。電気代は31円/kWhで編集部が計算した値で、実測ではありません。6W・8W・15Wは仮の値です。購入前に最新の出品と仕様をご確認ください。
