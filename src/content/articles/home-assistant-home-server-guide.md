---
title: "Home Assistantを自宅サーバーで始める方法｜必要機材と選び方ガイド"
slug: home-assistant-home-server-guide
description: "Home Assistantを自宅サーバーで動かす始め方を解説。必要機材の選び方、電気代の目安、インストールの種類の違い、始める前の注意まで初心者向けにまとめました。"
date: 2026-10-12
updated: 2026-12-30
category: guide
type: guide
tags: [Home Assistant, スマートホーム, 自宅サーバー, ミニPC, 入門]
chart:
  title: "Home Assistant OS のメモリの条件と、機材のメモリ（公式の値）"
  rows:
    - label: "Raspberry Pi 5 の1GB版"
      value: 1
      display: "1GB（不足）"
      highlight: false
    - label: "公式の最低（Raspberry Pi・仮想マシン）"
      value: 2
      display: "2GB"
      highlight: true
    - label: "公式が多くの家庭に勧める量（仮想マシン）"
      value: 4
      display: "4GB"
      highlight: true
    - label: "Home Assistant Green"
      value: 4
      display: "4GB"
      highlight: false
  caption: "色の違う2本が公式の条件です。専用機を新しく買うなら、メモリ2GBを下回る物は選ばず、4GBあれば公式が多くの家庭に勧める量に届きます。"
  note: "※Home Assistant の公式の資料と、各機器の公式の仕様の値（2026年12月確認）。Container で動かす場合の最低メモリは、公式の資料に書かれていません。"
---

**手持ちの機材で足りることがあります。** どれを使うかは、次の順に決めると早く決まります。

| いまの状況 | 使う機材と入れ方 | 条件 |
|---|---|---|
| 24時間動かしているLinux機か、SynologyかQNAPのNASがある | そのまま Home Assistant Container を入れる（買い足しなし） | Dockerが使える。「アプリ」（追加機能）が使えなくてよい。Matter・Threadを使う予定がない。メモリが1〜2GBのNASは[下の表](#nas)を先に見る |
| Proxmox VE などの仮想化サーバーがある | 仮想マシンに Home Assistant OS を入れる（買い足しなし） | 仮想マシンにメモリ2GB以上（公式は多くの家庭で4GBを勧める）と仮想CPU 2個以上を割ける |
| 使っていないPCがある | Home Assistant OS を直接入れる | 64ビットのIntel・AMDでUEFI起動できる。ドライブは32GB以上で、**中身はすべて消える** |
| 何もない。専用機を買う | 完成品の Home Assistant Green、Raspberry Pi 5か4（メモリ2GB以上）、ミニPCのどれか | Home Assistant OS を使う |

Home Assistant OS は、公式が勧める入れ方です。迷っていて専用の機器を用意できるなら、こちらを選びます。新しく買うなら、**Home Assistant だけを動かす人は Green か Raspberry Pi**（公式の条件はメモリ2GB以上）、**ほかのサーバーも1台で動かしたい人はミニPC**から考えます。この記事の条件は、2026年12月30日に公式の資料で確かめたものです。

<!-- AD -->

<h2 id="types">インストールの種類は2つ：アプリを使うなら Home Assistant OS</h2>

[公式の説明](https://www.home-assistant.io/installation/how-home-assistant-runs/)（英語）にある種類は、次の2つです。

| | Home Assistant OS | Home Assistant Container |
|---|---|---|
| 中身 | Home Assistant 専用のOSごと入れる | 自分で管理するOSの上で、Dockerなどのコンテナとして動かす |
| アプリ（以前の呼び名はアドオン） | 使える | 使えない |
| 更新 | 画面から1クリックで更新できる | コンテナを自分で更新する |
| 自動化・ダッシュボード・連携・バックアップ | 使える | 使える |
| Thread・Z-Wave | アプリで用意できる | 自分で用意する |

以前あった **Home Assistant Core（Pythonの環境に直接入れる方式）と Supervised（自分のOSに後から組み込む方式）は、[非推奨になり](https://www.home-assistant.io/blog/2025/05/22/deprecating-core-and-supervised-installation-methods-and-32-bit-systems/)、2025年12月の版からサポートされていません。** 32ビットの機器（i386・armhf・armv7）も対象外になりました。古い手順の記事を読むときは、この2点に気をつけてください。

Matter の機器を使う予定があるなら、Home Assistant OS を選びます。[公式のMatterの案内](https://www.home-assistant.io/integrations/matter/)（英語）で、サポートされる形は Home Assistant OS と公式の Matter Server アプリの組み合わせです。Matter Server を単体のDockerコンテナで動かす形は、サポート対象外とされています。

## 公式が示す機材の条件

| 機材 | 公式の条件 |
|---|---|
| Raspberry Pi（[手順](https://www.home-assistant.io/installation/raspberrypi)） | Pi 5 か Pi 4、メモリ2GB以上、32GB以上のmicroSD（A2表記が望ましい）、用途に合った電源 |
| ミニPC・PC（[手順](https://www.home-assistant.io/installation/mini-pc/)） | 64ビットのIntel・AMD、UEFI起動、32GB以上のドライブ。Secure Boot は無効、SATAの設定は AHCI にする（**設定を変える前に、[データの退避](#before)を済ませる**） |
| 仮想マシン | 最低はメモリ2GB・仮想CPU 2個。多くの家庭ではメモリ4GB・仮想CPU 4個が向く |
| Proxmox VE（[手順](https://www.home-assistant.io/installation/proxmox/)） | 8.4.1以降、仮想マシン用に32GB以上の空き |
| Container（[手順](https://www.home-assistant.io/installation/linux/)） | Linux と Docker Engine 23.0.0以降。**Docker Desktop は使えない**。メモリの最低値の記載はない |

<!-- FIGURE -->

専用機に入れる場合は、機器のほかに、インストール用のソフト（Home Assistant Installer）を動かすPCが1台必要です。最初の起動にはインターネット接続が要り、有線LANが勧められています。ミニPCのドライブが論理セクター4K専用（4Kn）だと、Home Assistant OS は起動できません。

## 手持ちの機材で足りるか：機種ごとの判定

[機材のデータ表](/data/)にある機種を、上の条件に当てはめました。メモリは各メーカーの公式の値です。ミニPCは、手元の1台のメモリとドライブが条件を満たすかを必ず確かめてください（表の「上限」は、選べる・積める最大の量です。Mac mini と Beelink EQR7 は、買ったあとでメモリを増やせません）。

### ミニPC・小型PC

電気代は、公式に電力の値がある機種だけ載せます。**測り方がメーカーごとに違うので、機種の順位は付けられません。**

| 機種 | メモリ | Home Assistant OS | 公式の電力 → 1年の電気代 |
|---|---|---|---|
| Home Assistant Green（完成品） | 4GB（保存領域32GB） | 導入済み | [アイドル約1.7W → 約462円、負荷時約3W → 約815円](https://www.home-assistant.io/green/)（12V側の値で、ACアダプターの損失は含まれない） |
| Raspberry Pi 5 | 1〜16GBの版 | **2GB以上の版なら条件内。1GB版は不足** | 公式の値なし |
| Apple Mac mini（M6） | 上限32GB | 直接は入れず、仮想マシン（UTM）で動かす | [待機中4W → 約1,086円](https://support.apple.com/ja-jp/103253) |
| HP ProDesk 400 G5 DM | 上限64GB | 条件内 | 「通常」4〜5W → 約1,086〜1,358円 |
| HP Pro Mini 400 G9 | 上限64GB | 条件内 | 「通常」7〜8W → 約1,901〜2,172円 |
| HP Elite Mini 800 G9 | 上限64GB | 条件内 | 「通常」約7W → 約1,901円 |
| HP ProDesk 4 Mini G1i | 上限64GB | 条件内 | 「通常」約6W → 約1,629円 |
| HP EliteDesk 8 Mini G1i | 上限64GB | 条件内 | 「通常」約7W → 約1,901円 |
| HP EliteDesk 800 G4 DM | 上限32GB | 条件内 | 公式の資料に値が2つあり、判断できない |
| Lenovo ThinkCentre M720q・M920q | 上限32GB | 条件内 | 公式の値なし |
| ASUS NUC 14 Essential | 上限16GB | 条件内（キットはメモリとSSDが別売） | 公式の値なし |
| ASUS NUC 14 Pro | 上限96GB | 条件内（同上、型番で確認） | 公式の値なし |
| Beelink EQR7 | 16GBか24GB | 条件内 | 公式の値なし |
| MINISFORUM UM870 Slim | 上限96GB | 条件内 | 公式の値なし |
| GEEKOM Air12 Lite | 上限16GB | 条件内（日本向けの仕様は未確認） | アイドル6W → 約1,629円（カナダ向けページの値） |

「条件内」は、CPUの種類とメモリから見た判定です。UEFIの設定とドライブの容量は、実機で確かめてください。HPの「通常」は最小構成などで測った値で、アイドルかどうかは書かれていません（[ProDesk 400 G5 DMの仕様](https://jp.ext.hp.com/content/dam/jp-ext-hp-com/jp/ja/ec/lib/products/desktops/spec_pdf/400g5dm_cto.pdf)など）。

:::details 電気代の計算式
- 1年の電気代 ＝ 電力（W）× 24時間 × 365日 ÷ 1,000 × 31円（[家電公取協の目安単価](https://www.eftc.or.jp/qa/)）＝ 電力（W）× 271.56円
- 1.7W ≒ 462円、3W ≒ 815円、4W ≒ 1,086円、5W ≒ 1,358円、6W ≒ 1,629円、7W ≒ 1,901円、8W ≒ 2,172円
:::

Home Assistant Green は、Zigbee と Thread の受信機を内蔵していません。日本向けの販売と円の価格は、この記事では確かめていません。

メモリが何十GBもある機種は、Home Assistant だけなら公式の条件を大きく超えます。ほかのサーバーも一緒に動かす予定があるなら、[ミニPCの選び方](/articles/mini-pc-osusume-2026/)で比べてください。中古を考えるなら[中古の小型PCの記事](/articles/used-business-mini-pc-home-server-guide/)があります。Raspberry Pi 5 の8GBモデルは、2026年11月28日の目安で36,400円前後です（電源・microSD・ケースは別）。

<h3 id="nas">NAS</h3>

公式の手順があるNASは、[SynologyとQNAP](https://www.home-assistant.io/installation/alternative)（英語）で、入れ方は Container です。

| 機種 | メモリ（標準／上限） | 判定 |
|---|---|---|
| Synology DS224+・DS225+・DS425+ | 2GB／6GB | [Container Manager の対応機種](https://www.synology.com/en-us/dsm/packages/ContainerManager)。Container を入れられる |
| Synology DS223j | 1GB／上限の記載なし | Container Manager の対応機種だが、メモリが1GB。Home Assistant は Container の最低メモリを示していないので、足りるかは判断できない |
| QNAP TS-264・TS-464 | 8GB（型番による）／16GB | [Container Station](https://www.qnap.com/ja-jp/product/ts-464/) が使える。Container を入れられる |
| QNAP TS-233 | 2GB（増設不可） | [Container Station](https://www.qnap.com/ja-jp/product/ts-233/) は使える。ただし公式の手順ページに、Container Station 3 でコンテナを作れないという利用者の報告が載っている |
| バッファロー LS720D0802 | 記載なし | Home Assistant の公式の手順がない。別の機器を使う |

NASの仮想化機能で Home Assistant OS を動かす方法は、SynologyとQNAPについての公式の手順がありません。アプリや Matter が必要なら、NASとは別に専用機を用意するほうが、公式の手順どおりに進められます。

NASの消費電力の公式の値は、本体だけでなくドライブを入れた状態の値で、Home Assistant を足して何W増えるかは分かりません。機種ごとの値と5年の費用は、[機材のデータ表](/data/)と[5年間の総額](/sogaku/)で確かめられます。

<!-- AD -->

## USBの受信機が要る人・要らない人

受信機は、**使う機器の通信方式**で決まります。

| 使いたい機器 | 受信機 |
|---|---|
| Wi-Fi・有線LANで動く機器、メーカーのハブ経由で使う機器 | 多くは不要（[公式のFAQ](https://www.home-assistant.io/green/)。対応は機種ごとに確認） |
| Zigbee の機器を直接つなぐ | Zigbee の受信機（コーディネーター）が必要 |
| Z-Wave の機器 | Z-Wave の受信機が必要 |
| Thread 方式の Matter 機器 | Thread のボーダールーターが必要。対応する機器がすでに家にあれば、買い足さなくてよい場合がある |

Zigbee の受信機を持っていない人向けに、[公式の説明](https://www.home-assistant.io/integrations/zha/)（英語）は Home Assistant Connect ZBT-2 を勧めています。ZBT-2 は Zigbee か Thread のどちらか一方で使う機器で、[両方を同時には使えません](https://www.home-assistant.io/connect/zbt-2/)。Green の公式ページには、Thread の対応は開発中との注記があります（2026年12月30日確認）。

**受信機も、つなぐ機器（センサー・電球・プラグなど）も、買う前に日本の技適マークを確かめてください。** Zigbee・Thread・Z-Wave の機器は電波を出します。日本で売られていても、海外向けの並行輸入品には付いていないことがあります。総務省は、技適マークのない無線機を日本で使うと、電波法違反になる場合があると案内しています（[技適マークのQ&A](https://www.tele.soumu.go.jp/j/adm/monitoring/summary/qa/giteki_mark/)）。ZBT-2 に技適マークがあるかは、この記事では確かめていません。無線機能のある Raspberry Pi も同じです。コンセントにつなぐ機器は、PSEマークと、使える電力の上限も確かめます。

受信機は、延長ケーブルでUSB 3.0の機器から離し、USB 2.0の口につなぐよう案内されています。USB 3.0のまわりの電波ノイズが、通信の邪魔になるためです。

## NASや仮想マシンに同居させる前に確かめること

- **受信機をコンテナに渡せるか**：Container でUSBの受信機を使うには、`/dev/ttyUSB0` などの機器を、コンテナに割り当てる設定が要ります。
- **Synology**：公式の画面操作の手順だけでは、USBの Bluetooth アダプターや Z-Wave の受信機にコンテナがアクセスできません。追加の設定が要ります。
- **Hyper-V**：[USBに対応していません](https://www.home-assistant.io/installation/windows/)。USBの受信機を使うなら、別の方法を選びます。
- **Proxmox VE**：公式のインストール手順のページに、USBの受信機を仮想マシンに渡す手順は載っていません。Proxmox 側の設定を先に調べておきます。
- **Mac**：公式の手順でMacの中に仮想マシンを作れるのは、Appleシリコンの Mac（macOS 14.5以降）です。
- **止まらないか**：Home Assistant は、動かしている機器が止まるかスリープすると、自動化も止まります。普段使いのPCに入れる場合は特に注意します。

<h2 id="before">入れる手順と、始める前の注意</h2>

手順は版によって変わるので、[公式のインストールの案内](https://www.home-assistant.io/installation/)（英語）から、自分の機器のページを開いて進めてください。専用機と Proxmox VE は、Home Assistant Installer を使う手順になっています。

- **直接インストールすると、そのドライブの Windows もファイルも消えます。** 残したいデータは、**BIOSの設定を変える前に**別の場所へ写してください。Secure Boot や SATA の設定を変えると、今の Windows が起動しなくなったり、BitLocker の回復キーを求められたりすることがあります。回復キーも先に確かめておきます。
- **インストールに使うUSBメモリーやmicroSDカードも、中身が消えます。** 残したいファイルは先に写してください。書き込み先を選ぶときは、ドライブの名前と容量を確かめ、作業に使うPCの外付けドライブなどを選ばないようにします。
- **バックアップは、本体とは別の場所にも置きます。** [公式のバックアップの説明](https://www.home-assistant.io/common-tasks/general/backups/)（英語）によると、バックアップは最初から暗号化されます。復元には暗号化キーが必要なので、キーを書いた緊急用のファイル（emergency kit）を、安全な場所に別に保管してください。
- **更新の前にバックアップを取ります。** [公式の更新の案内](https://www.home-assistant.io/common-tasks/os/#updating-home-assistant)（英語）は、本体の外にバックアップを置いてから更新するよう求めています。Container の人も、同じように取ってから更新すると戻しやすくなります。

保存先をNASにする場合の考え方は、[3-2-1ルールの記事](/articles/nas-backup-3-2-1-rule-guide/)にまとめています。

## 買わなくてよい人

- 24時間動いていて Docker が使える Linux 機やNASがあり、アプリと Matter が要らない人
- Proxmox VE などのサーバーに、メモリ2〜4GBと32GBほどの空きを回せる人
- 64ビットで UEFI 起動できる、中身を消してよいPCが余っている人（電気代は機種によります。古いPCは消費電力を確かめてください）
- いまのメーカーのアプリやハブだけで困っておらず、メーカーをまたいだ自動化をする予定がない人

何を買うかで迷う場合は、[診断](/shindan/)もあります。

---

*※電力とメモリはメーカーの公開情報、条件は Home Assistant の公式の資料に基づきます。当サイトで測った値ではありません。仕様や手順は変わることがあるので、始める前に公式のページを確かめてください。*
