---
title: Wi-Fi 7ルーターは要る？NASが1GbEなら替えなくてよい｜5機種の口と費用
slug: wifi7-router-home-server-wired-wireless
description: "NASや自宅サーバーは有線が基本。「10G対応」はインターネット側だけのことがあります。Wi-Fi 7ルーター5製品のうち、NAS用に1Gbps超の有線LANを作れるのはBE450とRT-BE92Uです。"
date: 2026-11-28
updated: 2026-12-25
category: network
type: comparison
priceCheckedOn: "2026年11月28日"
tags: [Wi-Fi 7, 無線LANルーター, 自宅サーバー, NAS, 有線LAN]
products:
  - name: TP-Link Archer BE220（BE3600）
    price: "¥8,000前後"
    spec: "Wi-Fi 7 デュアルバンド / 規格値 2882Mbps（5GHz）＋688Mbps（2.4GHz）/ 1Gbps WAN×1・1Gbps LAN×4 / MLO・EasyMesh対応 / VPNサーバー OpenVPN・PPTP・L2TP・WireGuard（TP-Link日本の公式の仕様）"
    pros:
      - 5機種のなかで価格がいちばん低い（2026年11月28日の目安）
      - LANポートが4つあり、NASやデスクトップPCを有線でつなげる
    cons:
      - WAN・LANとも全ポート1Gbpsで、NASとPCの間は1GbE（理論125MB/s）が上限
      - デュアルバンドで、6GHz帯と320MHz幅は使えない
      - VPN機能は、ブリッジ（アクセスポイント）モードとIPv6 IPoE接続のときは使えない（公式）
    affiliate:
      amazon: "B0DJQMPKRH"
      rakuten: ""
  - name: TP-Link Archer BE450（BE7200）
    price: "¥18,000前後"
    spec: "Wi-Fi 7 デュアルバンド / 規格値 5764Mbps（5GHz）＋1376Mbps（2.4GHz）/ 10Gbps WAN/LAN×1・2.5Gbps WAN/LAN×1・1Gbps LAN×3 / MLO・EasyMesh対応 / VPNサーバー OpenVPN・PPTP・L2TP・WireGuard（TP-Link日本の公式の仕様）"
    pros:
      - 10Gbpsと2.5GbpsのポートがWAN/LAN兼用で、片方をNAS用の1Gbps超のLANにできる
      - 1Gbps超のLANを作れる2機種（BE450・RT-BE92U）のうち、価格が低いほう（2026年11月28日の目安）
    cons:
      - 10ギガ回線で10GbpsをWANにすると、1Gbps超のLANは1つだけ。NASとPCの両方を速くするにはスイッチを足す
      - デュアルバンドで、6GHz帯と320MHz幅は使えない
      - VPN機能は、ブリッジ（アクセスポイント）モードとIPv6 IPoE接続のときは使えない（公式）
    affiliate:
      amazon: "B0DG1JKNTQ"
      rakuten: ""
  - name: バッファロー WSR6500BE6P/NBK（デュアルバンド）
    price: "¥22,500前後"
    spec: "Wi-Fi 7 デュアルバンド / 規格値 5764Mbps（5GHz・160MHz）＋688Mbps（2.4GHz）/ INTERNETポート 2.5Gbps×1・LAN 1Gbps×3 / MLO（2バンド同時・切替）・EasyMesh対応 / VPNサーバー機能なし / 消費電力 最大15W / JC-STAR ★1（バッファローの公式の仕様）"
    pros:
      - INTERNETポートが2.5Gbpsで、1Gbpsを超える回線プランに合わせられる
      - 最大消費電力（15W）を公式に出していて、電気代の上限を計算できる
      - JC-STAR ★1 の適合の表示がある
    cons:
      - LANポートは1Gbps×3で、NASとPCの間は1GbEが上限
      - VPNサーバー機能はない（仕様表で「ー」）
      - デュアルバンドで、6GHz帯と320MHz幅は使えない
    affiliate:
      amazon: "B0FSCNXC6B"
      rakuten: ""
  - name: バッファロー WXR9300BE6P/N（トライバンド）
    price: "¥29,700前後"
    spec: "Wi-Fi 7 トライバンド / 規格値 5764Mbps（6GHz・320MHz）＋2882Mbps（5GHz）＋688Mbps（2.4GHz）/ INTERNETポート 10Gbps×1・LAN 1Gbps×4（「INTERNETポートのみ10Gbps対応」）/ MLO（3バンド同時・切替）・EasyMesh対応 / 消費電力 最大23.5W / JC-STAR ★1（バッファローの公式の仕様）"
    pros:
      - 6GHz帯で320MHz幅に対応する
      - INTERNETポートが10Gbpsで、10ギガ回線を無線の端末で分け合える
    cons:
      - 10GbpsはINTERNETポートだけで、LANは1Gbps×4。NASとPCの間は1GbEが上限
      - VPNサーバー機能は、Windows・Mac・一部のAndroidからの接続に対応しない。IPv4 over IPv6の回線では使えない（公式）
      - 6GHz・320MHzは、端末側も対応していないと使われない
    affiliate:
      amazon: "B0DG8WHVH3"
      rakuten: ""
  - name: ASUS RT-BE92U（トライバンド）
    price: "¥30,500前後"
    spec: "Wi-Fi 7 トライバンド（BE9700）/ 規格値 5764Mbps（6GHz）＋2882Mbps（5GHz）＋1032Mbps（2.4GHz）/ 320MHz幅対応 / 10Gbps WAN/LAN×1・2.5Gbps WAN/LAN×1・2.5Gbps LAN×3 / VPNサーバー IPSec・OpenVPN・PPTP・WireGuard / AiMesh・AiProtection / 2.0GHzクアッドコア（ASUSの公式の仕様）"
    pros:
      - 2.5Gbps以上のポートが5つあり、10GbpsをWANにしても2.5GbpsのLANが4つ残る
      - 6GHz帯で320MHz幅に対応する
      - VPNサーバーにWireGuardなどがあり、IPSec・OpenVPN・PPTPも選べる
    cons:
      - 5機種のなかで価格がいちばん高い（2026年11月28日の目安）
      - 消費電力は公式の仕様に記載がない（電源の出力は12V・最大3A）
      - IPv4 over IPv6の回線で使えるかは、ASUSの確認済みの一覧で確かめる
    affiliate:
      amazon: "B0DM8PTZS1"
      rakuten: ""
chart:
  title: "NASから10GBのファイルをコピーする時間（規格の公称値で計算）"
  rows:
    - label: "有線 1GbE"
      value: 80
      display: "80秒"
      highlight: false
    - label: "有線 2.5GbE"
      value: 32
      display: "32秒"
      highlight: false
    - label: "Wi-Fi 7 2,882Mbps"
      value: 27.8
      display: "約28秒（公称値の上限）"
      highlight: false
    - label: "Wi-Fi 7 5,764Mbps"
      value: 13.9
      display: "約14秒（公称値の上限）"
      highlight: false
    - label: "Wi-Fi 7→1Gbps口のNAS"
      value: 80
      display: "80秒（NAS側の1Gbpsで頭打ち）"
      highlight: true
  caption: "無線の公称値がいくら大きくても、NASがルーターの1Gbpsのポートにつながっていれば、コピーは有線1GbEと同じ80秒より速くなりません。無線の行は規格の公称値（理論上の最大値）で計算した下限の時間で、実際の速さは距離・壁・ほかの端末などの環境で変わります。"
  note: "※10GB＝10,000MB＝80,000Mbとして、公称の速さで割った値。無線の公称値はTP-Link・バッファロー・ASUSの公式の仕様（2026年12月24日確認）。"
---

NASや自宅サーバーは、**有線でつなぎます**。そのうえで、ルーターを替えるかどうかは、**NASのLANの口の速さ**と**ルーターのLANの口の速さ**で決まります。NASが2.5GbEで、NASとPCの両方を2.5GbEでつなぎたいなら、5機種のうちルーター単体でできるのは[RT-BE92U](#p-5)です。安く済ませるなら、今のルーターのまま2.5GbEのスイッチを足す方法もあります（費用は下で計算します）。NASとPCの2台だけなら、2.5GbEどうしを直結する方法（0円。どちらも別の口かWi-Fiで家のLANにつなぐ）もあります。NASが1GbEだけなら、ルーターを替えてもNASとの転送は速くなりません（1本の線なら。2本の口がある時の例外は下の表のあと）。

下の数字は、各メーカーの公式の仕様と、規格の公称値から計算した物です。当サイトで機器をつないで測った値ではありません（ほかの節の数字も同じです）。実際の速さは、距離・壁・同時に使う端末などの環境で変わります。

## NASが1GbEなら、ルーターは替えなくてよい：持っている物ごとの答え

| 持っている物 | ルーターを替えると | 先にすること |
|---|---|---|
| NASのLANが1GbEだけ（例：DS223j、DS224+） | NASとの転送は、1本の線なら有線1GbEの80秒（10GB）より速くならない（DS224+の例外は表の下） | ルーターは、無線や回線に不満があるときだけ替える |
| NASに2.5GbEの口がある（例：DS225+、DS425+、TS-464）、PCも2.5GbE | ルーター単体でNASとPCの間が速くなるのはRT-BE92U。BE450は速いLANが1つなので、スイッチを足す | ルーターを替えるか、2.5GbEのスイッチを足すかを費用で比べる |
| 今のルーターに2.5GbEのLANの口が、NASとPCの台数分ある | 替えなくても、NASとPCの間は2.5GbE | 何も買わない |
| スマホ・PCがWi-Fi 7に対応していない | 無線は今までの規格で通信する | 端末を買い替えるときに考える |
| 10ギガ回線にする（予定も） | WANが10GbpsのBE450・WXR9300BE6P・RT-BE92Uが候補 | 有線のPCで回線を使いたいなら、LANの口の速さも見る |

NASのLANの口は、[機材のデータ表のNAS](/data/)に、メーカーの仕様の値でまとめています（DS224+は1GbE×2、DS225+・DS425+は2.5GbE＋1GbE、TS-464は2.5GbE×2）。何を買うかを順に決めたいときは、[診断](/shindan/)も使えます。

**DS224+のように1GbEの口が2つあるNASの例外**：Windowsのファイル共有（SMB）の「SMB3 マルチチャネル」で2本の線を同時に使うと、合わせて1GbEを超えられます。Synologyの仕様では、DSM 7.1.1以上でSMB Service 4.15を使うx86のモデル（DS224+はIntel Celeron J4125、[DS224+の製品仕様](https://global.download.synology.com/download/Document/Hardware/ProductSpec/DiskStation/24-year/DS224+/jpn/Product_Spec_DS224+_jpn.pdf)）で使え、PCはWindows 8以上かmacOS 11.3以上、NASとPCの両方に複数のLANの口（またはRSSに対応するアダプター）が要り、リンクアグリゲーションとは同時に使えません（[Synologyの仕様](https://www.synology.com/en-global/dsm/7.4/software_spec/file_services_protocols)、英語、2026年12月24日確認）。PCの口が1GbE 1つなら、PCの口が上限のままです。2本を使えても、次はHDDの速さ（WD Red Plus 4TBで180MB/s）が上限になります。

## 1Gbps超のLANを作れるのは、5機種のうちBE450とRT-BE92Uだけ

ルーターには、光回線の終端装置（ONU）につなぐWAN（バッファローの表記ではINTERNET）と、家の中の機器をつなぐLANがあります。**NASとPCの間の通信はLANの中で済み、WANを通りません。** WANが10GbpsでもNASを1Gbpsの口につなげば、NASとの転送は1Gbpsが上限です。

| 製品 | 帯域 | WAN | LAN | 1Gbps超のLAN |
|---|---|---|---|---|
| Archer BE220 | 5GHz・2.4GHz | 1Gbps×1 | 1Gbps×4 | なし |
| Archer BE450 | 5GHz・2.4GHz | 10Gbps・2.5Gbps（WAN/LAN兼用） | 兼用のうちWANにしなかった方＋1Gbps×3 | 1つ |
| WSR6500BE6P | 5GHz・2.4GHz | 2.5Gbps×1 | 1Gbps×3 | なし |
| WXR9300BE6P | 6GHz・5GHz・2.4GHz | 10Gbps×1 | 1Gbps×4 | なし |
| RT-BE92U | 6GHz・5GHz・2.4GHz | 10Gbps・2.5Gbps（WAN/LAN兼用） | 兼用のうちWANにしなかった方＋2.5Gbps×3 | 4つ |

出典：[Archer BE220](https://www.tp-link.com/jp/home-networking/wifi-router/archer-be220/)・[Archer BE450](https://www.tp-link.com/jp/home-networking/wifi-router/archer-be450/)（TP-Link）、[WSR6500BE6P/NBK](https://www.buffalo.jp/product/detail/wsr6500be6p_nbk.html)・[WXR9300BE6P/N](https://www.buffalo.jp/product/detail/wxr9300be6p_n.html)（バッファロー）、[RT-BE92U の仕様](https://www.asus.com/jp/networking-iot-servers/wifi-7/all-series/asus-rt-be92u/techspec/)（ASUS）。いずれも2026年12月24日確認。

WXR9300BE6Pの仕様表には「INTERNETポートのみ10Gbps対応」とあります。10ギガ回線を、6GHz帯などでつながる無線の端末で分け合う使い方では10Gbpsが効きますが、有線のNASとPCの間は1Gbpsです。どのポートをWANにするかの設定は、各社のマニュアルで確かめてください。

## 10GBのコピーは、経路でいちばん遅い区間で決まる（計算1・2）

**計算1**：10GB（10,000MB）を、それぞれの公称の速さで送る時間です。

- 有線1GbE：`80,000Mb ÷ 1,000Mbps ＝ 80秒`
- 有線2.5GbE：`80,000 ÷ 2,500 ＝ 32秒`
- Wi-Fi 7 の2,882Mbps（BE220・WXR9300BE6P・RT-BE92Uの5GHzの規格値）：`80,000 ÷ 2,882 ≒ 27.8秒`
- Wi-Fi 7 の5,764Mbps（WXR9300BE6P・RT-BE92Uの6GHz、BE450・WSR6500BE6Pの5GHzの規格値）：`80,000 ÷ 5,764 ≒ 13.9秒`

無線の規格値は、バッファローの仕様表では「理論上の最大値」、TP-Linkの仕様では「物理速度」で、実際の速さは環境で変わると書かれています。端末の側も同じ帯域・同じ幅・同じ本数（ストリーム）に対応しているときの上限なので、**無線の行は「これより速くはならない」時間**として読んでください。有線の行も理論の帯域で、通信の処理の分は入れていません。

<!-- FIGURE -->

**計算2**：コピーの時間は、**NASからPCまでの経路でいちばん遅い区間**で決まります。

- NASがルーターの1Gbpsの口：無線が5,764Mbpsでも `min(5,764, 1,000) ＝ 1,000Mbps` → 80秒
- NASが2.5Gbpsの口：`min(5,764, 2,500) ＝ 2,500Mbps` → 32秒（無線の実際の速さが2,500Mbpsより遅ければ、そちらで決まる）

自分の端末で計算するときは、Windowsなら `netsh wlan show interfaces` の「受信速度（Mbps）」で今のリンクの速さが分かります（当サイトで動かして確かめたコマンドではありません）。`80,000 ÷ その値` が、10GBにかかる時間の下限です。NASのディスクの読み出しも上限になるので、NASとディスクの仕様もあわせて見てください。

## PCにも2.5GbEがあるなら、スイッチを足すのが約5,600円で安い（計算3・4）

NASとPCの両方を2.5GbEでつなぐ方法は、3通りあります。どれも、**NASとPCの両方に2.5GbEの口があること**が前提です。PCが1GbEだけなら、先にPCに2.5GbEの口を足します（増設のNICやUSBアダプターは[2.5GbE化の記事](/articles/home-2-5gbe-network-2026/)）。

2.5GbEのスイッチは、[2.5GbE化の記事](/articles/home-2-5gbe-network-2026/)と同じエレコム EHC-LQ01-5（5ポートすべて2.5GbE、約5,600円、2026年11月28日の目安）で数えます。同じ記事で比べているTP-Link TL-SG105S-M2（約6,000円）は、日本の公式ページが「発売予定」の表示でした（2026年12月24日）。

**計算3（買うときの費用）**

| 方法 | 買う物 | 費用 |
|---|---|---|
| A：今のルーターのまま | EHC-LQ01-5 | 約5,600円 |
| B：BE450に替える | BE450＋EHC-LQ01-5（BE450の2.5Gbps以上の口からスイッチへ） | 約23,600円 |
| C：RT-BE92Uに替える | RT-BE92U だけ | 約30,500円 |

NASとPCの2台だけなら、どちらにも2.5GbEの口があれば、ケーブル1本で直結する方法もあります（0円）。このときは、NASとPCのどちらも、別の口かWi-Fiで家のLANにつなぎ、直結の側のIPアドレスは手で決めます。直結の考え方は[2.5GbE化の記事](/articles/home-2-5gbe-network-2026/)にもあります。

Aは、今のルーターのLANが1Gbpsでも、NASとPCの間はスイッチの中で2.5GbEで通信します（インターネットへ出る分だけがルーターを通ります）。BとCは、無線もWi-Fi 7になり、10ギガ回線にも使えます。

**計算4（スイッチの電気代を足した1〜5年の費用）**：スイッチは1日中つけておく物です。EHC-LQ01-5の最大消費電力は5.3W（[エレコムの公式の仕様](https://www.elecom.co.jp/products/EHC-LQ01-5.html)、2026年12月20日確認）で、1Wを1年つけると約272円（31円/kWh、[家電公取協の目安単価](https://www.eftc.or.jp/qa/)）なので、`5.3 × 271.56 ≒ 1,439円/年` が上限です。

| 方法 | 1年 | 2年 | 3年 | 4年 | 5年 |
|---|---|---|---|---|---|
| A：スイッチだけ | 7,039円 | 8,479円 | 9,918円 | 11,357円 | 12,796円 |
| B：BE450＋スイッチ | 25,039円 | 26,479円 | 27,918円 | 29,357円 | 30,796円 |
| C：RT-BE92U | 30,500円 | 30,500円 | 30,500円 | 30,500円 | 30,500円 |

BとCを比べると、4年目まではBが安く、5年目にCが安くなります。ただしルーターの電気代は入れていません（BE450とRT-BE92Uは、公式の仕様に消費電力の記載がありません）。スイッチの電気代は最大の値です。実際が少なければBが安い期間は延び、5年でもBが安いことがあります。5年でBとCが並ぶのは `23,600 ＋ 5 × 271.56 × W ＝ 30,500` のときで、`W ＝ 6,900 ÷ 1,357.8 ≒ 5.08W`。スイッチが平均で約5.1W未満なら、5年でもBが安い計算です。機器の電気代を含めた5年の費用は、[5年間の総額](/sogaku/)でも比べられます。

ルーターの電気代が公式に出ている2機種は、最大の値で `WXR9300BE6P：23.5W × 271.56 ≒ 6,382円/年`（5年で約31,908円）、`WSR6500BE6P：15W × 271.56 ≒ 4,073円/年`（5年で約20,367円）が上限です。

## 10ギガ回線でも、有線のPCはつながる口の速さで止まる（計算5）

10ギガ回線（公称10,000Mbps）でも、有線のPCがつながる口の速さで止まります。

- 1Gbpsの口：`1,000 ÷ 10,000 ＝ 10%`。BE220・WSR6500BE6P・WXR9300BE6PのLAN、BE450の1Gbpsの3つの口
- 2.5Gbpsの口：`2,500 ÷ 10,000 ＝ 25%`。RT-BE92UのLAN、BE450の2.5Gbpsの口
- 10Gbpsの口：BE450とRT-BE92Uは10GbpsをLANにもできますが、そのときはWANが2.5Gbps（25%）になります

ONUやホームゲートウェイの口が1Gbpsなら、ルーターより手前でそこが上限になります。回線の公称値は、実際の速さとは別の物です。

「10G対応」のルーターを買っても、家の中が10Gbpsになるわけではありません。5機種のうち、WXR9300BE6Pの10GbpsはINTERNETポートだけで、BE450とRT-BE92Uは10Gbpsの口をLANにもできますが、その口は1つです。家の中を10GbEにするには10GbEのスイッチとNICが要ります（[家庭内LANの記事の10GbEの節](/articles/home-2-5gbe-network-2026/#10gbe)）。

## Wi-Fi 7の320MHz幅・4K QAM・MLOは、端末も対応して初めて使われる

| 項目 | Wi-Fi 7 | 効くための条件 |
|---|---|---|
| 320MHz幅 | Wi-Fi 6の2倍の通信量（[Wi-Fi Alliance](https://www.wi-fi.org/discover-wi-fi/wi-fi-certified-7)、英語） | 6GHz帯だけで使える（WXR9300BE6Pの仕様表）。ルーターと端末の両方が対応 |
| 4K QAM（4096QAM） | Wi-Fi 6の1024QAMより送る量が20%多い（Wi-Fi Alliance） | ルーターと端末の両方が対応 |
| MLO（マルチリンク） | 複数の帯域を同時に、または切り替えて使う | 端末もMLOに対応（BE450の仕様の注） |

5機種のうち、6GHz帯と320MHz幅があるのはWXR9300BE6PとRT-BE92Uだけです。デュアルバンドの3機種は6GHz帯がないので、320MHz幅は使えません。

端末がWi-Fi 7に対応していなければ、これらの機能は使われません。WindowsでWi-Fi 7が使えるのは Windows 11 バージョン24H2からで、PCの無線アダプターもWi-Fi 7とWPA3に対応している必要があります。対応は `netsh wlan show drivers` の「サポートされる無線の種類」に 802.11be があるかで分かります（[Microsoft の案内](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/faster-and-more-secure-wi-fi-in-windows)、英語）。

## 動かさない機器は有線、持ち歩く機器は無線

線の引き方は、**動かさない・大きなデータを送る・いつも応答してほしい機器は有線、持ち歩く機器は無線**です。

| 機器 | つなぎ方 | 理由 |
|---|---|---|
| NAS | 有線（NASに2.5GbEがあれば2.5GbE） | 家じゅうの端末が読み書きする。計算2のとおり、NASの口が全員の上限になる |
| 自宅サーバー・ミニPC | 有線 | 外からのアクセスやコンテナの通信を受け続ける |
| デスクトップPC | 有線 | 動かさず、NASとの大きなコピーをする |
| テレビ・レコーダー | 配線できれば有線 | NASの録画や動画を長い時間流す |
| メッシュの子機・中継機 | 有線でつなげる場所なら有線 | 無線で中継すると、その区間の電波を端末と分け合う |
| スマホ・タブレット・ノートPC | 無線 | 持ち歩く。端末がWi-Fi 7に対応していれば新しいルーターの機能が使われる |
| スマート家電・センサー | 無線（製品が対応する帯域） | 通信量が小さい。対応する帯域は製品の仕様で見る |

ルーターのLANが足りないときや1Gbpsのときは、NASを置く場所にスイッチを1台置きます。アクセスポイントやカメラに給電もしたいならPoEスイッチです（[PoEスイッチの比較](/articles/poe-switch-home-network-guide/)）。

### サーバーを無線にすると、待ち時間・DFS・省電力で応答が止まりやすい

ミニPCにWi-Fiが付いていても、サーバーは有線にします。理由は速さより安定です。

- **電波は順番に使う**：同じチャンネルの端末が送受信を交代で使うため、ほかの端末が通信を始めると待ち時間が増えます。
- **DFSで止まることがある**：5GHz帯の一部のチャンネル（W53・W56）は気象レーダーなどと共用で、レーダーを検知したルーターはチャンネルを移ります。移る先によっては、使い始める前の確認の間、通信が止まります。
- **省電力で応答が遅れる**：端末の無線の省電力が働くと、外からの通信への反応が遅れたり、Wake on LANが効かなかったりします。
- **原因が分けにくい**：つながらないとき、サーバーの問題か電波の問題かを分けにくくなります。

有線と無線のどちらでも、`ping -n 50 <サーバーのIP>` の最大と平均を比べると、遅れのばらつきが分かります。（当サイトで動かして確かめたコマンドではありません。）ネットワークだけの速さを測る iperf3 の使い方は、[2.5GbE化の記事](/articles/home-2-5gbe-network-2026/)にあります。

## 5機種のポート・VPN・消費電力

<!-- PRODUCTS -->

※価格は2026年11月28日に確認した目安で、変わります。仕様は各社の公式の仕様（2026年12月24日確認）です。

## 回線とNASの口で、5機種から選ぶ

| 状況 | 候補 | 理由 |
|---|---|---|
| 1Gbps回線、NASは1GbE、無線の端末を新しくしたい | Archer BE220 | 回線もNASも1Gbpsなら、LANが1Gbpsでも上限は変わらない（計算2） |
| 10ギガ回線（予定も）、NASとPCはスイッチを足して2.5GbEで | Archer BE450 | 兼用の口でWANと速いLANを1つずつ作れる。速いLANからスイッチへ（計算3のB） |
| 1Gbpsを超える回線プラン、VPNサーバーは使わない、消費電力の上限の公表とJC-STARを重く見る | WSR6500BE6P | INTERNETが2.5Gbps。最大15WとJC-STAR ★1が公式に出ている。NASを速くするならスイッチを足す |
| 10ギガ回線、6GHz・320MHzに対応する端末がある、速いLANは要らない | WXR9300BE6P | 6GHz・320MHz対応。RT-BE92Uとの価格差は約800円なので、速いLANも要るならRT-BE92U |
| 10ギガ回線、NASとPCを何台も2.5GbEで | RT-BE92U | 2.5Gbps以上の口が5つ（計算3のC） |
| 端末がWi-Fi 7に対応せず、NASに2.5GbEの口があり、不満はNASの転送だけ | 買い替えない | PCにも2.5GbEの口があるなら、2.5GbEのスイッチを足す（計算3のA）。PCが1GbEだけなら、先にPCに2.5GbEの口を足す。1GbEだけのNAS（DS223j・DS224+ など）は、1本の線ならスイッチを足しても速くならない（DS224+の2本の例外は、上の「持っている物ごとの答え」の表の下） |

### 外からサーバーを使うなら、VPNサーバーの対応で絞る

ルーターのポート転送やVPNサーバーで外から自宅サーバーにつなぐなら、ルーターの機能が関わります。公式の仕様では、RT-BE92UはIPSec・OpenVPN・PPTP・WireGuardのVPNサーバーに対応します。WXR9300BE6PもVPNサーバー機能を持ちますが、**Windows・Mac・一部のAndroidからの接続には対応せず**、IPv4 over IPv6の回線では使えません。WSR6500BE6PはVPNサーバー機能がありません。TP-Linkの2機種は、VPN機能が「ブリッジ（アクセスポイント）モード動作時およびIPv6 IPoE接続時は利用できません」とあります（[BE450](https://www.tp-link.com/jp/home-networking/wifi-router/archer-be450/)）。v6プラスなどのIPoE回線でルーターのVPNを使いたいなら注意してください。ルーターのポートを開けない方法として、Tailscaleで外からつなぐ構成もあります（Tailscaleの[公式の説明](https://tailscale.com/kb/)（英語））。

TP-Linkは、Wi-Fi 8ルーター「Archer BN800」（想定販売価格140,800円）を2027年1月に発売する予定です（[TP-Link の発表](https://www.tp-link.com/jp/press/news/22631/)、2026年12月23日確認）。

## 買う前は技適とONUの口、替えたあとは管理パスワードとファームウェア

- **技適マーク**：日本で使う無線LANルーターには、電波法の技適マークが要ります。並行輸入品や海外向けの版は、日本の技適マークがないことがあります。総務省は、外国製の無線機は日本と周波数の使い方が違うため、国内で使うと違法になるおそれがあるとして、技適マークを確かめるよう案内しています（[総務省 近畿総合通信局](https://www.soumu.go.jp/soutsu/kinki/kankyou/guide/gaikoku.html)）。5機種は、上の出典の日本の公式ページの製品です。買う前に、日本向けの正規品で、技適マークがあるかを確かめてください。
- **6GHz帯を屋外で使うか**：6GHz帯の無線LANには、屋内だけで使う方式（LPI、最大e.i.r.p. 200mW相当）と、屋外でも使える小さい出力の方式（VLP、25mW相当）があります。LPIの機器は「屋内においてのみ」送信できる旨を表示する決まりです（[総務省 電波監理審議会の資料](https://www.soumu.go.jp/main_content/000912150.pdf)、令和5年11月15日）。LPIの機器は、ベランダや庭など屋外では6GHz帯を使えません。6GHz帯のあるWXR9300BE6PとRT-BE92Uを屋外で使う予定があるなら、6GHz帯がどちらの方式で動くかを、買う前に製品の取扱説明書で確かめてください。
- **ONU・ホームゲートウェイの口**：10ギガ回線でも、ルーターとの間が1Gbpsならそこが上限です（計算5）。
- **ルーターが2台にならないか**：ホームゲートウェイにルーター機能があるまま新しいルーターもルーターとして動かすと、外からサーバーへつなぐ設定（ポート転送など）が二重になります。どちらかをブリッジ（アクセスポイント）モードにします。TP-Linkの2機種は、ブリッジモードではVPN機能が使えません（公式）。
- **NASのIPアドレス**：ルーターを替えると、NASやサーバーのIPアドレスが変わることがあります。PCのネットワークドライブ、バックアップの送り先、ポート転送の設定がIPアドレスで書かれていると、つながらなくなります。替える前に、今のNASのIPアドレスと設定を控えておきます。
- **回線の設定と古いルーター**：替える前に、回線の接続ID・パスワードと今のルーターの設定を控えます。新しいルーターが回線の方式（IPv4 over IPv6 など）に対応するかを、メーカーの仕様や対応の一覧で確かめます。古いルーターは、新しいルーターでインターネットにつながるまで残しておきます。
- **WAN/LAN兼用の口**：BE450とRT-BE92Uは、どの口をWANにするかを設定で選びます。NASを挿した口がWANのままだと、NASにつながりません。
- **替えたらすぐ、管理パスワードを変える**：ルーターの設定画面に入るパスワードを、初めの値から、ほかで使っていない長いものに変えます。Wi-Fiのパスワード（暗号化キー）とは別の物です。ポート転送やVPNで外から入れるようにしているなら、なおさら先に変えます。
- **ファームウェアを最新にする**：設定画面でファームウェアを更新し、自動更新の設定があれば有効にします。更新の手順は各社のマニュアルで確かめ、更新中は電源を切らないでください。
- **ケーブル**：2.5GbEのケーブルの条件は[2.5GbE化の記事](/articles/home-2-5gbe-network-2026/)、10GbEのケーブルも同じ記事の[ケーブルの節](/articles/home-2-5gbe-network-2026/#cable)にまとめています。

有線のリンクの速さは、Windowsなら次で分かります。2.5GbEでつながっていれば `2.5 Gbps` と出ます（当サイトで動かして確かめたコマンドではありません）。

```powershell
Get-NetAdapter | Select-Object Name, Status, LinkSpeed
```

関連：[家庭内LANを2.5GbE化する機材](/articles/home-2-5gbe-network-2026/)、[自宅NASの比較](/articles/home-nas-comparison-2026-synology-qnap-diy/)

---
※価格は2026年11月28日に確認した目安です。仕様は各社の公式の仕様（2026年12月24日確認）で、変わることがあります。無線の速さは規格の公称値（理論上の最大値）で、実際の速さは環境で変わります。コピーの時間と電気代は公称値・最大の値からの計算です。
