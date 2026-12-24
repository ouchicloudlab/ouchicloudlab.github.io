---
title: 中古法人ミニPCで自宅サーバー化｜ThinkCentre・OptiPlex選び方2026
slug: used-business-mini-pc-home-server-guide
description: "中古法人ミニPCは第8世代以降の「T」付きCPUが定番。M.2がSATA限定の個体に注意。アイドル6〜8Wなら電気代は年約1,629〜2,173円の試算。6機種を比較します。"
date: 2026-09-14
updated: 2026-12-24
category: mini-pc
type: comparison
tags: [中古ミニPC, ThinkCentre, OptiPlex, 自宅サーバー, Proxmox]
products:
  - name: Lenovo ThinkCentre M720q（第8世代Core）
    price: "¥12,000前後"
    spec: "Core i5-8500T相当 / メモリDDR4 / M.2+2.5インチ対応 / 65W電源"
    rating: 4.3
    pros: ["個体数が多く相場が安定", "分解・清掃情報がネットに豊富", "M.2とSATAを両方搭載できる個体が多い"]
    cons: ["電源投入（AC復電時の自動起動）の設定はBIOSで要確認", "ACアダプタ欠品の個体も多く、別途対応W数のアダプタが必要になることがある"]
    affiliate:
      amazon: "search"
      rakuten: ""
  - name: Lenovo ThinkCentre M920q（第8・9世代Core・vPro）
    price: "¥18,000前後"
    spec: "Core i5-8500T／9500Tなど（出品ごとに違う） / vPro対応個体あり / DDR4 / M.2 NVMe対応"
    rating: 4.4
    pros: ["vPro搭載個体はリモート起動・BIOS操作が可能", "第9世代CPUの個体も選べる（Celeron・Pentiumの個体もあるのでCPU型番を確認）", "後継部品がM720qと共通点が多い"]
    cons: ["vPro個体は相場がやや高め", "電源ユニットが機種内で複数種類あり注意"]
    affiliate:
      amazon: "search"
      rakuten: ""
  - name: Dell OptiPlex 3060 Micro
    price: "¥10,000前後"
    spec: "Core i5-8500T相当 / DDR4 / M.2の対応（NVMe／SATA）は、型番の公式仕様で確認"
    rating: 4.0
    pros: ["法人放出数が多く価格がこなれている", "筐体がコンパクトで設置場所を選ばない", "電源アダプタが小型で扱いやすい"]
    cons: ["M.2の対応（NVMe／SATA）は、買う前に型番の公式仕様で確かめる", "内部拡張性はThinkCentreよりやや劣る"]
    affiliate:
      amazon: "search"
      rakuten: ""
  - name: Dell OptiPlex 5070 Micro
    price: "¥16,000前後"
    spec: "Core i5-9500T相当 / M.2 NVMe対応 / DDR4 / 有線LANは1GbE"
    rating: 4.3
    pros: ["第9世代CPUで仮想化にも余裕がある", "NVMe対応で起動・I/O性能が安定", "法人整備品の状態が比較的良い"]
    cons: ["第8世代機より相場がやや高め", "BIOSがDell独自仕様でクセがある"]
    affiliate:
      amazon: "search"
      rakuten: ""
  - name: HP EliteDesk 800 G4 Mini
    price: "¥14,000前後"
    spec: "Core i5-8500T相当 / DDR4 / M.2+2.5インチ対応 / vPro個体あり"
    rating: 4.1
    pros: ["筐体剛性が高くファンノイズが比較的静か", "M.2とSATAを同時搭載できる", "vPro対応個体ならリモート管理も可能"]
    cons: ["情報量がThinkCentreよりやや少ない", "BIOSアップデートがHPサイト依存で手間"]
    affiliate:
      amazon: "search"
      rakuten: ""
  - name: HP ProDesk 400 G5 Mini
    price: "¥9,000前後"
    spec: "Core i3-9100T相当〜i5混在 / DDR4 / M.2 2280 NVMe（PCIe x4、HPの公式仕様）"
    rating: 3.8
    pros: ["価格帯が最も安い部類", "軽量サーバー用途なら十分な性能", "電源が小型で消費電力も低め"]
    cons: ["CPU性能に余裕がなく仮想化多重運用は厳しい", "HPの公式仕様のM.2はNVMe。M.2 SATAのSSDは公式資料に記載がないため選ばない"]
    affiliate:
      amazon: "search"
      rakuten: ""
chart:
  title: "中古ミニPCのアイドル時想定・年間電気代目安（比較6機種のうち5機種）"
  rows:
    - label: "OptiPlex 3060 Micro（6W想定）"
      value: 1629
      display: "約1,629円"
      highlight: true
    - label: "ThinkCentre M720q（7W想定）"
      value: 1901
      display: "約1,901円"
      highlight: false
    - label: "OptiPlex 5070 Micro（7W想定）"
      value: 1901
      display: "約1,901円"
      highlight: false
    - label: "ThinkCentre M920q（8W想定）"
      value: 2173
      display: "約2,173円"
      highlight: false
    - label: "EliteDesk 800 G4 Mini（8W想定）"
      value: 2173
      display: "約2,173円"
      highlight: false
  caption: "アイドル消費電力が1〜2W違うだけでも、24時間365日稼働させる自宅サーバーでは年間の電気代に数百円単位の差が出ます。購入価格の安さだけでなく、稼働時の消費電力も比較材料に入れましょう。"
  note: "※各機種のアイドル消費電力はメーカー公開の省電力仕様や一般的なレビュー傾向をもとにした編集部試算値です。実測ではなく、個体・BIOS設定・接続機器によって変動します。電気代は31円/kWhで計算。"
quickPicks:
  - label: 軽い用途で安く
    product: 6
    reason: Pi-holeや軽いDocker向き。中古なのでCPUは個体で違い、OSは自分で用意する
  - label: 仮想マシンを複数
    product: 4
    reason: i5-9500Tなど第9世代の個体を選べば、Proxmoxに余裕がある。CPU型番と状態は出品ごとに確認。OSは自分で用意する
  - label: 動画サーバー
    product: 1
    reason: 軽い変換のJellyfinに向く。NVMeに対応する個体か、ACアダプタが付くかを確認。OSは自分で用意する
---

## 法人放出の中古ミニPCが自宅サーバーに向いている理由

自宅サーバーを始めるとき、候補になるのはRaspberry Pi、NAS、そして中古の法人向けミニPCです。このうち中古法人ミニPCが選ばれる理由は単純で、「法人がリース満了で3〜5年で入れ替えるため、状態の良い個体が安価に大量流通する」からです。ThinkCentre（Lenovo）、OptiPlex（Dell）、EliteDesk／ProDesk（HP）が代表格で、いずれも企業のデスクトップ端末として大量導入・大量廃棄されるため、中古市場での供給が安定しています。

Raspberry Piと比べるとx86アーキテクチャなのでUbuntu ServerやProxmox VE、TrueNASなど一般的なLinuxディストリビューションがそのまま動き、Dockerコンテナも普通に動作します。NASと比べると汎用サーバーとして自由度が高く、Pi-hole・Home Assistant・Jellyfin・各種自作Webアプリなどを1台に同居させられるのが強みです。

一方で「法人向け」であるがゆえの制約もあります。この記事では価格だけでなく、消費電力・拡張性・つまずきやすいポイントまで含めて、ThinkCentre・OptiPlex・EliteDeskを横並びで比較します。

<!-- AD -->

## 選び方のポイント：見るべき5項目

中古ミニPCを選ぶときは、価格の前に次の5項目を必ずチェックします。

**1. CPU世代とTDP**
第8世代（Coffee Lake）以降のTシリーズ（末尾T、TDP 35W）が自宅サーバー用途では定番です。第6〜7世代はやや非力になりつつあり、仮想化を複数動かすなら第9世代以降を選ぶと余裕が出ます。

**2. ストレージ拡張性（M.2の種類に注意）**
「M.2スロットがある」と書かれていても、実は**SATA接続限定でNVMeが刺さらない個体**があります。対応は機種ごとに違うため、購入前にメーカー公式の仕様書で、型番ごとのM.2の接続方式（NVMeかSATAか）を確認するのが安全です。なお、ProDesk 400 G5 Desktop Miniは、HPの公式仕様ではM.2（PCIe x4）のNVMeです。

**3. メモリ規格とスロット数**
DDR4のSO-DIMMが主流ですが、スロット数が1〜2しかない機種が多く、増設の上限が16GB〜32GB程度に収まることが多いです。仮想マシンを複数立てたい場合は32GB対応個体を選びましょう。

**4. リモート管理機能（vPro/AMT）の有無**
vPro対応CPU＋対応チップセットの個体は、OS抜きでBIOS画面にリモートアクセスしたり、電源オフ状態から遠隔起動できたりします。SSH接続前提の自宅サーバーでは必須ではありませんが、「モニターを繋がずに初期セットアップしたい」場合には強い武器になります。

**5. 電源方式（内蔵電源かACアダプタか）**
Micro/Tinyサイズの筐体は外部ACアダプタ方式がほとんどです。内蔵電源より静音・省電力な反面、アダプタ単体の紛失・故障には注意が必要です。予備アダプタの入手性も選定基準に入れておくと安心です。

<!-- FIGURE -->

## 比較早見表

まずは代表的な6機種を横並びで見てみます。価格は中古相場の目安で、状態・付属品の有無により変動します。

<!-- COMPARE -->

同じ型名でもCPUは出品ごとに違います。型番（i5-9500Tなど）を確認してください。

## CPU世代別の性能目安

同じ「Core i5」でも世代によって体感差があります。自宅サーバー用途での目安を表にまとめました。

| CPU世代 | 該当CPU例 | 自宅サーバーでの目安 |
|---|---|---|
| 第6〜7世代 | i5-6500T / i5-7500T | 軽量な用途（Pi-hole、簡易Web）向け。複数コンテナの同時稼働はやや重い |
| 第8世代 | i5-8500T | Docker多重運用・Jellyfin軽量トランスコードまで対応可能 |
| 第9世代 | i5-9500T | 仮想化（Proxmox上に複数VM）でも余裕がある世代 |
| 第10世代以降 | i5-10500T等 | 中古価格はやや高めだが省電力性・性能ともに有利 |

<!-- PRODUCTS -->

## 電気代シミュレーションの計算過程

「本体は安いが、24時間稼働させ続けたら電気代はどうなるのか」は必ず気になるポイントです。計算式は次の通りです。

```
年間電気代（円） = 消費電力(W) × 24時間 × 365日 ÷ 1000 × 電力単価(円/kWh)
```

電力単価を31円/kWh（家庭用電力の一般的な目安）とすると、アイドル時消費電力ごとの年間電気代は以下のようになります。

| アイドル消費電力 | 計算式 | 年間電気代の目安 |
|---|---|---|
| 6W | 6×24×365÷1000×31 | 約1,629円 |
| 7W | 7×24×365÷1000×31 | 約1,901円 |
| 8W | 8×24×365÷1000×31 | 約2,173円 |
| 15W（負荷時想定） | 15×24×365÷1000×31 | 約4,074円 |

アイドル時と負荷時の差が大きいことが分かります。動画のトランスコードやビルド処理を頻繁に行う場合は、アイドル値だけで判断せず「常時どれくらいの負荷がかかるか」も含めて見積もる必要があります。

<!-- AD -->

## 用途別のおすすめ

| 用途 | おすすめ機種 | 理由 |
|---|---|---|
| Pi-hole・軽量Docker | ProDesk 400 G5 Mini / OptiPlex 3060 Micro | 低負荷用途なら旧世代CPUでも十分、価格重視で選べる |
| Proxmox VEで複数VM | ThinkCentre M920q / OptiPlex 5070 Micro | 第9世代CPU（i5-9500Tなど）の個体＋メモリ拡張性でVM同時稼働に余裕 |
| Jellyfin等メディアサーバー | ThinkCentre M720q / EliteDesk 800 G4 Mini | M.2 NVMe対応個体を選べば動画ファイルの読み書きも快適 |
| リモート初期構築を重視 | vPro搭載のM920q / EliteDesk 800 G4（vPro個体） | モニター無しでBIOS操作・遠隔起動が可能 |

## セットアップ手順：Proxmox VEでの初期構築

中古法人ミニPCは、UEFIブートやSecure Bootが有効な設定のまま流通している個体もあります。Proxmox VEをインストールする場合の基本手順は次の通りです。

1. 画面・キーボード・USBメモリを用意してつなぎ、起動直後にBIOS設定画面を開き（Lenovo ThinkCentreはF1、Dell OptiPlexはF2、HP EliteDesk/ProDeskはF10が一般的）、ブート順をUSBメモリ優先に変更する。一時的にブートデバイスを選ぶだけなら、Lenovo・DellはF12、HPはF9のブートメニューも使える。Proxmox VEは8.1以降でSecure Bootに対応しているため必ずしも無効化は不要だが、古いISOを使う場合や起動できない場合はSecure Bootを無効にして試す
2. Proxmox VEの公式ISOをUSBメモリに書き込む（`balenaEtcher`、Rufusなら「DDモード」、または`dd`コマンド）。USBメモリの中身は消える。`dd`は書き込み先を取り違えるとそのディスクが上書きされるため、`lsblk`で名前を確かめてから実行する
3. インストール後、ネットワークブリッジ（vmbr0）の設定を確認
4. 必要に応じてDockerを動かすLXCコンテナやVMを作成

Docker運用だけで十分な場合は、Ubuntu Server上に以下のようなdocker-compose.ymlでPi-holeを立てるだけでも十分実用的です。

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

## つまずきポイント

- **電源投入方式の違い**：一部の法人向けミニPCは「AC復電時に自動起動しない」設定がBIOSデフォルトになっています。停電後に自動で立ち上がらず困るケースがあるため、BIOSの「AC Power Recovery」項目を事前に確認・設定しておきましょう。
- **OSライセンスが付属しない**：法人リース機はWindowsライセンスが抹消された状態で流通することが多く、「Windows付き」と明記された個体以外は自分でOSを用意する前提で考える必要があります。Linuxサーバー用途なら問題になりませんが、Windows運用を考えている人は要注意です。Windows 10のサポートは2025年10月14日に終了しました（個人向けの延長セキュリティ更新は2027年10月12日まで。[Microsoft](https://www.microsoft.com/windows/extended-security-updates)）。第6〜7世代のCore i5は、Windows 11の[対応CPU一覧](https://learn.microsoft.com/en-us/windows-hardware/design/minimum/supported/windows-11-supported-intel-processors)にありません。
- **BIOSパスワードロック**：ごく一部の出品でBIOSパスワードが解除されていない不良個体が混ざることがあります。出品説明に「BIOS初期化済み」「パスワードなし」と明記されているかを必ず確認しましょう。
- **ファン交換部品の入手性**：3〜5年使用された個体はファンの経年劣化が進んでいることがあります。ThinkCentreは互換ファンの流通量が比較的多い一方、マイナーな型番ほど部品の入手性が落ちる点は覚えておいてください。
- **M.2スロットの規格違い**：前述の通り、SATA専用M.2スロットにNVMe SSDを挿しても認識しません。購入前に型番でストレージ仕様を必ず確認してください。

## 買わない方がいい人・向いていないケース

- **GPUを使った処理（動画エンコード多重、AI推論など）をしたい人**：これらのミニPCはCPU内蔵グラフィックスのみで、外部GPUを増設できない筐体がほとんどです。GPU性能が必要ならデスクトップ型やGPU搭載ミニPCを検討してください。
- **保証・サポートを重視する人**：中古品は基本的にジャンク保証か短期保証のみです。故障時のサポートを重視するなら新品の法人モデルやコンシューマー向け新品ミニPCの方が安心です。
- **大容量ストレージのNASとして使いたい人**：2.5インチベイが1つしかない筐体が多く、RAID構成を組みたい場合は専用NAS機器の方が向いています。
- **静音性を最優先する人**：ファンノイズは個体差が大きく、経年劣化したファンは新品よりノイズが出やすい傾向があります。静音性を最重視するならファンレスミニPCの新品も比較検討する価値があります。

## FAQ

**Q. 中古法人ミニPCは何年くらい使えますか？**
A. 個体差はありますが、法人リースで3〜5年使用された後の中古品でも、ファンやSSDを適切にメンテナンスすれば追加で3〜5年程度は実用に耐えるケースが多いです。ストレージは経年劣化しやすい部品なので、購入後早めにSSD換装しておくと安心です。

**Q. ThinkCentreとOptiPlex、結局どちらがおすすめですか？**
A. どちらも大差はありませんが、情報量（分解方法・ファン交換記事など）の多さで選ぶならThinkCentre、NVMe対応や第9世代CPUを確実に押さえたいならOptiPlex 5070 Microが候補になります。なお、今回取り上げた機種の内蔵有線LANはいずれも1GbEが基本で、2.5GbEが必要な場合はUSB接続の2.5GbEアダプタなどで補う形になります。用途と予算で決めて問題ありません。

**Q. メモリやSSDは中古品のまま使っても大丈夫ですか？**
A. メモリは基本的に問題なく流用できますが、SSD（特にSATA SSDやeMMC）は書き込み回数の消耗が進んでいる可能性があるため、サーバー用途で長時間稼働させるなら早めに新品SSDへの換装をおすすめします。

**Q. 電気代以外に注意すべきランニングコストはありますか？**
A. ファンやCMOS電池（ボタン電池）の交換が数年単位で発生する可能性があります。いずれも数百円〜千円程度で購入できる消耗品なので、大きな負担にはなりませんが「無料ではない」点は覚えておいてください。

**Q. 中古品でもvPro機能は使えますか？**
A. vPro対応CPU＋対応チップセットの個体であれば基本的に使えますが、BIOSでAMTが有効化されていない場合や、Intel Management Engineのパスワードが設定済みで初期化が必要な場合があります。出品説明に「AMT設定済み／未設定」の記載があるか確認しましょう。

## まとめ

中古法人ミニPCは、価格・性能・省電力性のバランスに優れた自宅サーバー候補です。ただし「M.2の規格」「電源投入設定」「OSライセンスの有無」など、法人機ならではの落とし穴もあります。この記事の比較表と電気代シミュレーションを参考に、自分の用途（軽量サービスか、仮想化多重稼働か）に合った1台を選んでみてください。

新品も含めたミニPC選びは[自宅サーバー向けミニPCおすすめ比較](/articles/mini-pc-osusume-2026/)、メモリ・SSDの交換手順は[ミニPCのメモリ増設・SSD換装ガイド](/articles/mini-pc-memory-ssd-upgrade-guide/)もあわせてご覧ください。選んだ機種にProxmox VEを導入する具体的な手順は[Proxmox入門｜ミニPC1台で始める自宅仮想化](/articles/proxmox-nyumon-minipc/)で解説しています。

---
※本記事の価格・スペックは記事公開時点の中古市場相場およびメーカー公開仕様をもとにした目安であり、実測値ではありません。中古品の価格・在庫・個体状態は変動するため、購入前に最新の出品情報を必ずご確認ください。電気代試算は31円/kWhを前提とした編集部計算であり、実際の電気料金プランや使用状況により変動します。
