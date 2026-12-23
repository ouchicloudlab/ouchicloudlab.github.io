---
title: Proxmox入門｜ミニPC1台で始める自宅仮想化のはじめ方【2026年版】
slug: proxmox-nyumon-minipc
description: 自宅サーバーの定番、無料の仮想化基盤Proxmox VEをミニPC1台で始める手順を初心者向けに解説。インストールから最初のVM・LXCコンテナ作成、バックアップまで、つまずきやすい点も含めて紹介します。
date: 2026-07-09
updated: 2026-12-23
category: guide
type: guide
tags: [Proxmox, 仮想化, homelab, ミニPC, 入門]
products:
  - name: Beelink MINI-S13 Pro（Intel N150・16GB/512GB）
    price: "¥53,900前後"
    rating: 4.3
    spec: "Intel N150（4コア）/ 16GB DDR4（1枚・最大16GB）/ 512GB SSD / 1GbE×1・M.2 2280×2（版で違う。第三者レビューによる）"
    pros:
      - メモリ16GBとSSD 512GBが最初から載っており、届いたらすぐProxmoxを入れられる
      - N100の後継にあたるN150を搭載している
      - 低消費電力のCPUで、24時間稼働の入門機に向く
    cons:
      - CPU性能は控えめで、VMを何台も同時に回す用途には向かない
      - N150の公開仕様上、メモリを大きく積み増す前提の構成には向かない
      - 第三者レビューで確かめた版は有線LANが1GbE×1で、2口は使えない。M.2は2本あり2台目のSSDを足せる（2.5GbE×2や12GBメモリの版もあるため、販売ページで型番を見る）
    affiliate:
      amazon: "B0DPQ976XJ"
      rakuten: ""
  - name: Beelink Mini S12 Pro（Intel N100・16GB/512GB）
    price: "¥51,900前後"
    rating: 4.3
    spec: "Intel N100（4コア）/ 16GB DDR4（1枚・最大16GB）/ 512GB SSD / 有線LANは1GbE×1の版を確認（別の版もある。第三者レビューによる）"
    pros:
      - 3機種の中で最も安く、Proxmoxを試す最初の1台にしやすい
      - メモリ16GB・SSD 512GB構成で、LXC中心の運用なら買い足しが要らない
      - N100搭載機は情報が多く、設定で迷ったときに調べやすい
    cons:
      - 第三者レビューで確かめた版の有線LANは1GbEが1口なので、ネットワークを物理的に分けたい構成には向かない（2.5GbEの版もあるため、販売ページで型番と口数を見る）
      - N100の公開仕様上、メモリ増設による伸びしろは小さい
    affiliate:
      amazon: "B0BYYZGWGX"
      rakuten: ""
  - name: MINISFORUM MS-02U（Core Ultra 5 235HX・ベアボーン）
    price: "¥104,000前後（メモリ・SSD別売）"
    rating: 4.4
    spec: "Core Ultra 5 235HX / 10GbE + 2.5GbE / DDR5 SO-DIMM 最大256GB / ベアボーン"
    pros:
      - DDR5を最大256GBまで積めるため、VMを複数台常駐させても余裕を持たせられる
      - 10GbEを搭載し、NASとの間でVMのディスクやバックアップを高速にやり取りできる
      - CPU性能に余裕があり、Docker用VMとWindows VMの同居なども現実的になる
    cons:
      - ベアボーンのためメモリ・SSDが別売りで、総額は本体価格より大きく上がる
      - 入門用途やLXC数本の運用には明らかに過剰で、消費電力も入門機より大きい
      - Amazonの商品名には25GbE SFP+の記載があるが、メーカー公式の仕様では25GbEは上位のCore Ultra 9 285HX構成のみのため、購入前に構成を確認する必要がある
    affiliate:
      amazon: "B0H3TRTCF5"
      rakuten: ""
quickPicks:
  - label: 少しでも安く
    product: 2
    reason: LXCコンテナ中心で始める人向けの16GB機。メモリは16GBより増やせない
  - label: 新しめのCPU
    product: 1
    reason: N150の16GB機。メモリは16GBより増やせず、VMを何台も動かすには向かない
  - label: VMを何台も並べる
    product: 3
    reason: 32GB以上のメモリを積める10GbE機。メモリとSSDは別売りで、総額は大きく上がる
---

自宅サーバーを本格的に楽しむなら、避けて通れないのが **仮想化** です。1台のミニPCの中に、複数の仮想マシン（VM）や軽量コンテナ（LXC）を同居させ、「NAS用」「メディアサーバー用」「実験用」と役割を分けて動かせます。

その仮想化基盤として自宅サーバー界隈で圧倒的な定番が、無料で使える **Proxmox VE** です。この記事では、ミニPC1台でProxmoxを始める手順を、初心者がつまずきやすいポイントとあわせて解説します。

> **対象バージョン**：本記事の手順は、2025年8月にリリースされた **Proxmox VE 9系（Debian 13 "trixie" ベース）** を前提にしています。リポジトリ設定のように8系（Debian 12 "bookworm" ベース）と手順が異なる部分は、両方の書き方を併記しています。

<!-- AD -->

## Proxmox VEとは

Proxmox VE（Virtual Environment）は、Debian Linuxをベースにした**無料のオープンソース仮想化プラットフォーム**です。ブラウザから使えるWeb管理画面が付属し、VMとコンテナの両方を1つの画面で管理できます。

- **VM（仮想マシン）**：WindowsやLinuxを丸ごと動かせる。用途を強く分離したいとき向き
- **LXCコンテナ**：Linux環境を軽量に動かせる。省メモリで多数動かせる

商用のVMware系が有料化・変更で揺れる中、無料で情報も豊富なProxmoxは、2026年も自宅サーバーの第一候補です。

## 準備するもの

1. **ミニPC**（メモリ16GB以上を推奨。VMを複数動かすなら余裕を持って）
2. **8GB以上のUSBメモリ**（インストール用）
3. **有線LAN接続**（安定運用のため無線より有線を推奨）
4. 別のPC（Web管理画面にアクセスする用）

> メモリはProxmox運用で最も効いてくる要素です。8GBでも始められますが、VM/コンテナを増やすとすぐ足りなくなります。増設できる機種なら16〜32GBにしておくと快適です。

## Proxmox用ミニPCの選び方：メモリ16GBで足りるかで決める

ホスト用の2GBを引くと、16GB機で動かせるのは「LXCの軽量サービス5〜6個＋Docker用VM 1台（4GB前後）」程度が目安で、Pi-holeやUptime Kumaなどを中心に始めるならMINI-S13 ProかMini S12 Proで足ります。一方、Docker用VMに加えてHome Assistant OSやWindowsのVMを同時に常駐させ、ImmichやJellyfinも動かす構成になると16GBでは割り当てが窮屈になり、Intelの公開仕様で最大メモリが限られるN100/N150機では増設での解決も難しくなります。MS-02Uはメモリ（DDR5、最大256GB）とSSDが別売りのベアボーンで、本体価格にそれらを足すと総額は入門機の数倍になるため、10GbEでNASとつなぎたい人や、32GB以上のメモリでVMを何台も並べると決まっている人向けの選択肢です。入門機の2つは差額が2,000円前後なので、1世代新しいCPUを選びたいならMINI-S13 Pro、少しでも安く試したいならMini S12 Pro、という分け方が現実的です。管理用とVM用で有線LANを分けたい場合は、メーカー公式の製品ページに2口あると書かれた機種を選んでください（[ミニPCの比較記事](/articles/mini-pc-osusume-2026/) で紹介しています）。

※価格は2026年11月28日時点のAmazon.co.jpの目安です。購入前にリンク先で最新価格をご確認ください。

<!-- PRODUCTS -->

新品にこだわらない場合は、法人向けの中古ミニPCも候補になります。機種によってメモリ上限は16〜32GB程度と幅があるため、VMを複数立てるなら32GB対応の個体を選ぶのがポイントです。選び方は [中古法人ミニPCで自宅サーバー化するガイド](/articles/used-business-mini-pc-home-server-guide/) にまとめています。

## インストールの手順

### 1. インストーラーを用意する

Proxmox公式サイトから「Proxmox VE」のISOイメージをダウンロードし、**Rufus**（Windows）や **balenaEtcher** などのツールでUSBメモリに書き込みます。

### 2. USBから起動してインストール

ミニPCにUSBを挿して起動し、BIOS/UEFIで**USBブート**を選択します。画面の案内に従い、インストール先ディスク・タイムゾーン（Asia/Tokyo）・rootパスワード・固定IPアドレスを設定します。

- **固定IP**は必ず控えておきましょう（後で管理画面にアクセスするのに使います）。
- インストール時間は環境によりますが、目安として10分前後です。

### 3. Web管理画面にアクセス

インストール後、別のPCのブラウザから `https://（設定したIP）:8006` にアクセスします。自己署名証明書の警告が出ますが、そのまま進んでOK。ユーザー名 `root` と設定したパスワードでログインできれば成功です。

<!-- AD -->

## 最初のコンテナ（LXC）を作ってみる

まずは軽量なLXCコンテナで感覚をつかむのがおすすめです。

1. 管理画面でLXCテンプレート（例：Debian や Ubuntu）をダウンロード
2. 「CTを作成」からコンテナを新規作成（CPU・メモリ・ディスクを割り当て）
3. 起動してコンソールからログイン

これだけで、独立したLinux環境が1つ手に入ります。ここに Pi-hole や Nextcloud などを入れていく、というのが自宅サーバーの基本的な広げ方です。

## インストール直後にやる4つの設定

インストールが終わってログインしたら、**最初に済ませておくべき設定**があります。ここを飛ばすと後で必ずつまずきます。

### 1. 「有効なサブスクリプションがありません」の対処

ログインするたびに表示される警告と、`apt update` でのリポジトリエラーです。Proxmox VE は無料で使えますが、標準では**有料サブスクリプション向けのリポジトリ**を参照しているため、更新時にエラーになります。

無料版（no-subscription）のリポジトリに切り替えます。いちばん簡単なのは、Web管理画面の「ノード → アップデート → リポジトリ」で enterprise リポジトリを「無効化」し、「追加」から「No-Subscription」を選ぶ方法です。コマンドで行う場合は、バージョンによって設定ファイルの形式が異なります。

**Proxmox VE 9系（Debian 13 trixie）**：リポジトリ設定は deb822 形式の `.sources` ファイルです。

```bash
# エンタープライズリポジトリを無効化（ファイル末尾に Enabled: no を追記）
echo "Enabled: no" >> /etc/apt/sources.list.d/pve-enterprise.sources
# Cephのエンタープライズリポジトリ（ceph.sources）がある場合も同様に無効化する
# echo "Enabled: no" >> /etc/apt/sources.list.d/ceph.sources

# 無料版リポジトリを追加
cat > /etc/apt/sources.list.d/proxmox.sources <<'SRC'
Types: deb
URIs: http://download.proxmox.com/debian/pve
Suites: trixie
Components: pve-no-subscription
Signed-By: /usr/share/keyrings/proxmox-archive-keyring.gpg
SRC

apt update && apt full-upgrade -y
```

**Proxmox VE 8系（Debian 12 bookworm）**：従来の1行形式の `.list` ファイルです。

```bash
# エンタープライズリポジトリを無効化
sed -i 's/^deb/#deb/' /etc/apt/sources.list.d/pve-enterprise.list

# 無料版リポジトリを追加
echo "deb http://download.proxmox.com/debian/pve bookworm pve-no-subscription" \
  > /etc/apt/sources.list.d/pve-no-subscription.list

apt update && apt full-upgrade -y
```

同じリポジトリを `.list` と `.sources` の両方に書くと、`apt update` で「configured multiple times」という警告が出ます。8系から9系へアップグレードした環境では、古い `.list` ファイルが残っていないか確認してください。最新の正確な記述は公式の「Package Repositories」ドキュメントで確認できます。

ログイン時のダイアログ自体は消えませんが、**動作には一切影響ありません**。無料で使い続けて問題ないライセンスです。

### 2. バックアップの保存先を決める

Proxmox の最大の利点は、**VM/コンテナを丸ごとバックアップ・復元できる**ことです。ただし初期状態ではバックアップ先がローカルディスクのみで、本体が壊れたら一緒に失われます。

「データセンター → ストレージ → 追加」で、NASは **NFS** または **SMB/CIFS**、本体につないだ外付けディスクは（Linux用にフォーマットしてマウントしたうえで）**ディレクトリ**として追加します。追加するときに「内容（Content）」で**バックアップ**を選ばないと、バックアップ先の候補に出ません。世代を長く残したい場合は、[Proxmox Backup Serverの構築手順](/articles/proxmox-backup-server-home-setup/) も参考にしてください。

### 3. 定期バックアップのスケジュールを組む

「データセンター → バックアップ → 追加」から設定します。おすすめの初期設定は次のとおりです。

| 項目 | 推奨設定 | 理由 |
|---|---|---|
| 実行時間 | 深夜（例：03:00） | 負荷が高くなるため |
| モード | スナップショット | 稼働したままバックアップできる |
| 圧縮 | ZSTD | 速度と圧縮率のバランスが良い |
| 保持数 | 直近3〜7世代 | 容量と復旧可能性のバランス |

**復元も一度は試してください。** バックアップは「取れていること」ではなく「戻せること」が目的です。

### 4. 電源復帰時の自動起動とVMの自動起動

ミニPC側のBIOSで「Restore on AC Power Loss → Power On」を設定し、Proxmox側では各VM/コンテナのオプションで「起動時に開始」を有効にします。これをやっておかないと、**停電後にサーバーは戻ってきません**。


<figure class="figure">
<svg viewBox="0 0 720 320" role="img" aria-labelledby="px-t px-d" xmlns="http://www.w3.org/2000/svg">
  <title id="px-t">ProxmoxのVMとLXCコンテナの構造の違い</title>
  <desc id="px-d">VMはゲストOSのカーネルを丸ごと持つため独立性が高いがメモリを多く使う。LXCコンテナはホストのカーネルを共有するため軽いが、動かせるOSがLinuxに限られる。</desc>
  <g font-family="sans-serif" text-anchor="middle">
    <text x="180" y="22" font-size="13" fill="#63b3ed">VM（仮想マシン）</text>
    <text x="540" y="22" font-size="13" fill="#4fd1c5">LXC コンテナ</text>
    <rect x="20" y="36" width="150" height="42" rx="6" fill="#1f2630" stroke="#2a323d"/>
    <text x="95" y="62" font-size="11.5" fill="#e6e9ee">アプリ</text>
    <rect x="190" y="36" width="150" height="42" rx="6" fill="#1f2630" stroke="#2a323d"/>
    <text x="265" y="62" font-size="11.5" fill="#e6e9ee">アプリ</text>
    <rect x="20" y="84" width="150" height="42" rx="6" fill="#1f2630" stroke="#63b3ed"/>
    <text x="95" y="103" font-size="11.5" fill="#63b3ed">ゲストOS</text>
    <text x="95" y="119" font-size="10" fill="#9aa4b2">カーネルを丸ごと持つ</text>
    <rect x="190" y="84" width="150" height="42" rx="6" fill="#1f2630" stroke="#63b3ed"/>
    <text x="265" y="103" font-size="11.5" fill="#63b3ed">ゲストOS</text>
    <text x="265" y="119" font-size="10" fill="#9aa4b2">Windowsも動く</text>
    <rect x="20" y="132" width="320" height="34" rx="6" fill="#2a323d"/>
    <text x="180" y="154" font-size="11.5" fill="#e6e9ee">仮想化レイヤ（KVM）</text>
    <rect x="380" y="36" width="150" height="42" rx="6" fill="#1f2630" stroke="#2a323d"/>
    <text x="455" y="62" font-size="11.5" fill="#e6e9ee">アプリ</text>
    <rect x="550" y="36" width="150" height="42" rx="6" fill="#1f2630" stroke="#2a323d"/>
    <text x="625" y="62" font-size="11.5" fill="#e6e9ee">アプリ</text>
    <rect x="380" y="84" width="150" height="42" rx="6" fill="#1f2630" stroke="#4fd1c5"/>
    <text x="455" y="103" font-size="11.5" fill="#4fd1c5">最小限のOS環境</text>
    <text x="455" y="119" font-size="10" fill="#9aa4b2">カーネルは持たない</text>
    <rect x="550" y="84" width="150" height="42" rx="6" fill="#1f2630" stroke="#4fd1c5"/>
    <text x="625" y="103" font-size="11.5" fill="#4fd1c5">最小限のOS環境</text>
    <text x="625" y="119" font-size="10" fill="#9aa4b2">Linuxのみ</text>
    <rect x="380" y="132" width="320" height="34" rx="6" fill="#2a323d"/>
    <text x="540" y="154" font-size="11.5" fill="#e6e9ee">ホストのカーネルを共有</text>
    <rect x="20" y="174" width="680" height="34" rx="6" fill="#181d24" stroke="#2a323d"/>
    <text x="360" y="196" font-size="12" fill="#9aa4b2">Proxmox VE（ホスト）／ ミニPCの物理ハードウェア</text>
  </g>
  <g font-family="sans-serif" font-size="11">
    <text x="20" y="236" fill="#63b3ed">VMを選ぶとき</text>
    <text x="20" y="258" fill="#9aa4b2">Windowsを動かす／カーネルごと分離したい／</text>
    <text x="20" y="276" fill="#9aa4b2">壊れても他に影響させたくない。起動は分単位、</text>
    <text x="20" y="294" fill="#9aa4b2">メモリは割り当てぶんを丸ごと確保する。</text>
    <text x="380" y="236" fill="#4fd1c5">LXCを選ぶとき</text>
    <text x="380" y="258" fill="#9aa4b2">Linuxの軽いサービスを数多く動かしたい。</text>
    <text x="380" y="276" fill="#9aa4b2">起動は数秒、メモリは使ったぶんだけ。</text>
    <text x="380" y="294" fill="#9aa4b2">同じミニPCでも動かせる数が段違いに増える。</text>
    <text x="20" y="316" font-size="10.5" fill="#9aa4b2">※Dockerを動かす場合は、公式にはVM上での実行が推奨されています。LXC上でも動きますが、権限まわりの設定が必要になります。</text>
  </g>
</svg>
<figcaption>VMとLXCの違いは「カーネルを自分で持つかどうか」です。ミニPC1台のメモリは限られているので、Linuxで済むサービスはLXCに寄せるほど多くのサービスを同居させられます。WindowsやOSごとの分離が要る場合だけVMを使うのが定石です。</figcaption>
</figure>

## VMとLXCコンテナ、どちらを使うべきか

Proxmox では2つの方式を選べます。使い分けの基準は明確です。

| 観点 | LXCコンテナ | VM（仮想マシン） |
|---|---|---|
| メモリ消費 | 少ない（数十MB〜） | 多い（最低512MB〜1GB） |
| 起動速度 | 数秒 | 数十秒 |
| 分離の強さ | 弱め（ホストとカーネル共有） | 強い（完全に独立） |
| Windows | **不可** | 可能 |
| Docker を動かす | 可能だが設定が必要 | **推奨** |
| GPUの利用 | 共有しやすい | パススルー設定が必要 |
| スナップショット | 可能 | 可能 |

**基本方針**：単機能のLinuxサービス（Pi-hole、Uptime Kuma など）は **LXC**、Docker をまとめて動かす環境や Home Assistant OS は **VM**、という切り分けが定番です。

### Docker は LXC と VM のどちらで動かすか

自宅サーバーで最もよく議論される点です。

- **LXC上のDocker**：メモリ効率が良く、リソースを節約できる。ただし「特権コンテナ」設定やネスト設定が必要な場合があり、非特権コンテナでは一部のイメージが動かないことがあります。
- **VM上のDocker**：素直に動き、トラブルが少ない。Proxmox 公式も、隔離や無停止での移動を重視する使い方では、コンテナをVMの中で動かす方法をすすめています（LXCでアプリのコンテナを直接動かす機能は、2026年12月20日の時点で技術プレビュー）。メモリを1〜2GB余分に使う代わりに、**ハマる時間を買える**構成です。

**初心者には VM 上での Docker をおすすめします。** 動かないときの原因切り分けが格段に簡単だからです。

## ストレージ構成の基礎（local と local-lvm の違い）

インストール直後、ストレージが2つ見えて混乱しがちです。

- **local**：ISOイメージ、コンテナテンプレート、バックアップファイルを置く場所
- **local-lvm**：VMやコンテナの仮想ディスク本体を置く場所

「ISOをアップロードしようとしたら local-lvm が選べない」というのは、この役割分担によるものです。

ディスクを1本しか積んでいない場合、**システムとデータが同居**します。M.2スロットが2つある機種なら、システム用とデータ用を分けておくと、後の管理が楽になります。

## 省電力設定を忘れずに

Proxmox はサーバー用途を前提としているため、初期状態では**省電力よりも性能を優先**する設定になっています。24時間稼働の自宅サーバーでは、ここを調整すると数W下がります。

```bash
# CPUの周波数制御ツール（cpupower）を入れる
apt install linux-cpupower

# 使えるgovernorと現在の状態を確認
cpupower frequency-info

# governorを省電力寄り（powersave）に切り替える
cpupower frequency-set -g powersave

# 現在の状態を確認
cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_governor
```

`cpupower frequency-set` の設定は再起動で元に戻るため、恒久化したい場合は `crontab -e` に `@reboot /usr/bin/cpupower frequency-set -g powersave` を追記するなどの方法で起動時に実行させます。CPUとドライバ（intel_pstate / amd-pstate など）の組み合わせによって選べるgovernorや効果は異なるため、変更前後の消費電力をワットチェッカーで確認すると確実です。

あわせてBIOSでC-Stateを有効にしてください。詳しくは [アイドル10W以下の省電力ミニPC4選](/articles/low-power-mini-pc-idle-under-10w-home-server/) の設定編にまとめています。

## そのほかつまずきやすいポイント

- **仮想化支援（VT-x/AMD-V）が無効**：VMが作成できない、または起動しない場合はBIOSで有効化します。
- **メモリの割り当てすぎ**：全VM/CTの合計が物理メモリを超えると、ホストごと不安定になります。ホスト自身のために **2GB程度は空けておいてください**。
- **ブリッジ設定の理解**：`vmbr0` が仮想スイッチにあたります。VMやコンテナはこれに繋がることで家庭内LANに参加します。ここを誤って変更すると管理画面ごと繋がらなくなるため、リモートで作業する際は特に注意してください。
- **スナップショットを撮ったまま放置**：スナップショットは差分を保持し続けるため、長期間放置すると容量を圧迫します。検証が終わったら削除しましょう。
- **root で全部やってしまう**：慣れてきたら、日常操作用のユーザーを作って権限を分けると安全です。

> **ポイント**：最初から完璧な構成を目指さず、「コンテナを1つ作る→壊す→また作る」を繰り返して慣れるのが上達の近道です。**スナップショットを撮ってから作業する**習慣をつけると、失敗を恐れずに実験できます。これがProxmoxを使う最大の心理的メリットです。

<!-- AD -->

## よくある質問

**Q. Proxmox は無料で使い続けられますか？**
使えます。有料サブスクリプションは、企業向けの安定版リポジトリとサポートを得るためのものです。個人利用では no-subscription リポジトリで問題なく運用できます。

**Q. ミニPC1台にProxmoxを入れると、性能が落ちませんか？**
仮想化のオーバーヘッドはありますが、LXCコンテナならほぼ無視できる程度です。VMでも数%程度で、自宅サーバー用途で体感できる差にはなりにくいでしょう。それよりも「壊しても戻せる」利点の方が大きいと言えます。

**Q. メモリは何GB必要ですか？**
ホスト自身に2GB、そこに動かすサービス分を足します。LXCで軽量サービスを5〜6個なら8GBでも回りますが、**Immich や Jellyfin をVMで動かすなら16GB**は欲しいところです。

**Q. Proxmox を入れずに Ubuntu + Docker ではダメですか？**
問題ありません。むしろシンプルで、リソースの無駄も少ない構成です。Proxmox を選ぶ理由は「スナップショットで戻せること」と「Home Assistant OS のようなVM前提のソフトを同居させられること」の2点です。この2つが不要なら、Ubuntu + Docker で十分です。

**Q. クラスタを組むべきですか？**
自宅サーバーでは、まず1台で運用することをおすすめします。クラスタは過半数の投票（クォーラム）で動作を決めるため、基本は3台以上の構成です。2台で組む場合は、Raspberry Piなどの小型機を外部の投票役（QDevice）として加えることで、2台＋QDeviceの構成も可能です。いずれにしても消費電力は台数分かかるため、まずは1台で慣れてから検討するのが現実的です。

## まとめ

- Proxmox VE は無料で使える自宅サーバーの定番仮想化基盤
- インストール直後に **no-subscription リポジトリへの切り替え・バックアップ先の設定・定期バックアップ・自動起動**の4点を済ませる
- **単機能サービスはLXC、DockerやHome Assistantは VM** が定番の使い分け
- Docker を動かすなら、初心者は**VM上**が無難（トラブルが少ない）
- ホスト用に**メモリを2GB空けておく**
- スナップショットを撮ってから作業する習慣が、上達を早める

仮想化を覚えると、1台のミニPCの活用度が一気に上がります。次は [Dockerで動かす自宅サービス10選](/articles/docker-self-hosting-10/) で、実際に何を動かすかを選んでみてください。省電力なミニPC選びは [自宅サーバー向けミニPCおすすめ5選](/articles/mini-pc-osusume-2026/) をどうぞ。

---

*※手順・コマンド・バージョン名は記事作成時点のものです。環境により異なる場合があるため、実行前に[Proxmox VE 公式ドキュメント](https://pve.proxmox.com/pve-docs/)もあわせてご確認ください。設定変更は自己責任で、バックアップを取得のうえ実施してください。*
