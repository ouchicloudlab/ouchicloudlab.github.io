---
title: Immichで自宅サーバーにGoogleフォト代替を構築する完全ガイド2026
slug: immich-selfhosted-google-photos-alternative-guide
description: 無料の写真管理ツールImmichをセルフホストし、Googleフォトの容量制限や有料化から脱却する方法をDocker導入手順とともに解説します。
date: 2026-07-27
updated: 2026-12-24
category: guide
type: guide
tags: [Immich, セルフホスト, Googleフォト代替, Docker, 自宅サーバー]
products:
  - name: 東芝 N300 8TB（HDWG780）
    price: "¥52,750前後"
    rating: 4.2
    spec: "CMR方式 / 7,200rpm / 3.5インチ SATA / 8TB / NAS向け"
    pros:
      - 8TBあれば4K動画やRAWが多い家庭でも数年分の写真を1台に収めやすい
      - CMR方式のNAS向けHDDで、24時間稼働を前提にしている
      - 1台で容量を稼げるため、ベイ数の少ないNASやHDDケースでも構成しやすい
    cons:
      - 7,200rpmのため、5,400rpm級より動作音と発熱は大きめ
      - 時期によって発送まで日数がかかる場合がある（2026年11月28日時点の商品ページでは6〜7日以内に発送）
    affiliate:
      amazon: "B0DJCP4KM1"
      rakuten: ""
  - name: WD Red Plus 4TB（WD40EFZZ-AJP）
    price: "¥29,990前後"
    rating: 4.3
    spec: "CMR方式 / 5,400rpm / キャッシュ128MB / 3.5インチ SATA / 4TB（Amazon.co.jp限定モデル）"
    pros:
      - スマホ写真中心の家庭なら、4TBで数年分の増加を見込める
      - 5,400rpmで動作音と発熱が控えめ、居室に置くサーバーに向く
      - 今回の4TB 2機種の価格目安では安いほうで、バックアップ用と2台そろえやすい
    cons:
      - 7,200rpm系より連続読み書きの速度は控えめ
      - Amazon.co.jp限定モデルのため、他の販売店では同じ型番を見つけにくい
    affiliate:
      amazon: "B0FY2N485X"
      rakuten: ""
  - name: Seagate IronWolf 4TB（ST4000VN006）
    price: "¥34,980前後"
    rating: 4.2
    spec: "CMR方式 / 3.5インチ SATA / 4TB / NAS向け"
    pros:
      - WD Red Plusと並ぶNAS向けHDDの定番で、運用情報が多い
      - IronWolf Health Management に対応したNASでは状態を監視しやすい
      - 本体用とバックアップ用でメーカーを分けたいときの選択肢になる
    cons:
      - 今回の価格目安ではWD Red Plus 4TBより5,000円前後高い
      - 元データが1.5TB前後で年350GB以上増える、または年550GB以上増える家庭では、サムネイル分の15%を足すと5年以内に4TB（OS表示で約3.6TB）が足りなくなる計算になる
    affiliate:
      amazon: "B0D8KTQBYS"
      rakuten: ""
  - name: Beelink Mini S12 Pro（Intel N100・16GB/512GB）
    price: "¥51,900前後"
    rating: 4.3
    spec: "Intel N100（4コア）/ 16GB DDR4（1枚・最大16GB）/ 512GB SSD / 有線LANは1GbE×1の版を確認（別の版もある。第三者レビューによる）"
    pros:
      - Quick Sync対応の内蔵GPUで、動画のトランスコードをCPUから逃がせる
      - メモリ16GBが最初から載っており、写真数万枚規模の目安を満たす
      - 512GB SSDにデータベースとサムネイルを置き、写真本体だけHDDに分けられる
    cons:
      - 3.5インチHDDは内蔵できず、写真用ディスクは外付けかNASになる
      - 初回取り込み時の機械学習処理は、上位CPUの機種より時間がかかる
    affiliate:
      amazon: "B0BYYZGWGX"
      rakuten: ""
---

## Googleフォトの容量制限に悩んでいませんか

Googleフォトの無料枠は15GBしかなく、スマホで撮った写真や動画はあっという間に上限に達します。有料プランへの加入を続けるか、別のクラウドサービスに乗り換えるか——そんな悩みを解決してくれるのが、オープンソースの自己ホスト型写真管理ツール「Immich」です。

Immichはスマホアプリからの自動バックアップ、顔認識、地図表示、共有アルバムなど、Googleフォトに匹敵する機能を無料かつプライバシーを守った状態で使えます。本記事では、自宅サーバーやNASにImmichを構築する手順と、運用のコツを紹介します。

<!-- AD -->

## Immichとは何か

Immichは2022年頃から開発が始まったオープンソースプロジェクトで、Docker Composeを使って自宅のサーバーやNASに簡単に導入できます。主な特徴は以下の通りです。

- iOS/Android向け公式アプリがあり、バックグラウンドで自動バックアップが可能
- 顔認識・オブジェクト検出による写真の自動タグ付け（AI処理はローカルで完結）
- 地図表示、タイムライン表示、アルバム共有などGoogleフォトに近いUI
- 開発が非常に活発で、月単位で機能追加やバグ修正が行われている

2025年秋には初の安定版となるv2系がリリースされ、以前のように頻繁に互換性が崩れる段階は脱しつつあります。その後も版は進み、2026年12月23日時点の最新は v4.0.1 です。それでも開発ペースが速く、メジャーバージョンアップ時には設定やデータベースまわりに破壊的変更が入ることがあるため、アップデート前のバックアップは必須です。

## 構築に必要な機材の目安

Immichは写真のサムネイル生成やAI解析でそれなりにCPU・メモリを使います。快適に運用するための目安は次の通りです。

- **CPU**: Intel N100搭載ミニPCなど、近年の省電力CPUで十分動作します
- **メモリ**: 8GB以上を推奨。写真枚数が数万枚を超えるなら16GB前後が安心です
- **ストレージ**: 写真・動画の保存用に大容量HDD/SSD、加えてサムネイル用に高速なSSDがあると快適
- **NAS**: Synology・QNAPなどでもDocker（Container Manager）対応モデルなら導入可能

すでにNASやミニPCで自宅サーバーを運用している方は、追加のコンテナとしてImmichを載せるだけで始められます。

## 必要なストレージ容量を先に計算する

構築の前に、**何TB必要か**を出しておきましょう。ここを見誤ると、半年後にディスクを買い足すことになります。

| データ | 1枚/1本あたり | 1,000件で |
|---|---|---|
| スマホ写真（JPEG） | 3〜5MB | 約4GB |
| スマホ写真（HEIC） | 1.5〜3MB | 約2GB |
| 一眼レフ RAW | 25〜45MB | 約35GB |
| スマホ動画（1080p・1分） | 約130MB | — |
| スマホ動画（4K・1分） | 約350MB | — |

写真の枚数から要る容量を出すには、[写真は何枚入る？（無料の計算ページ・同じ運営者）](https://keisan-kobo.github.io/tools/shashin-nanmai/)が使えます。（計算ページの初期値は写真1枚3MBで、上の表の小さめの値です）

**Immich はサムネイルとプレビューを別途生成します。** その分として、**元データの10〜20%程度**を上乗せしてください。写真2万枚（約80GB）＋4K動画300本（1本1分前後で約100GB）なら、`180GB × 1.2 ≒ 216GB` が最低ライン。ここに数年分の増加を見込んで、**1TB程度**を確保しておくと安心です。


<figure class="figure">
<svg viewBox="0 0 720 320" role="img" aria-labelledby="im-t im-d" xmlns="http://www.w3.org/2000/svg">
  <title id="im-t">Immichで必要になるストレージ容量の内訳</title>
  <desc id="im-d">元の写真データに加えて、サムネイルとプレビュー、データベース、そして今後増える分の余白が必要になる。さらに同じ容量のバックアップ先が別に要る。</desc>
  <g font-family="sans-serif">
    <text x="12" y="20" font-size="13" fill="#4fd1c5">写真3万枚（約120GB）＋4K動画約1,000本（1本1分前後で約350GB）＝元データ約500GBの場合</text>
    <g font-size="11.5">
      <text x="150" y="60" text-anchor="end" fill="#9aa4b2">元の写真・動画</text>
      <rect x="158" y="46" width="300" height="22" rx="3" fill="#4fd1c5" opacity="0.85"/>
      <text x="468" y="62" fill="#e6e9ee">約500GB</text>
      <text x="150" y="98" text-anchor="end" fill="#9aa4b2">サムネイル・プレビュー</text>
      <rect x="158" y="84" width="60" height="22" rx="3" fill="#63b3ed" opacity="0.85"/>
      <text x="228" y="100" fill="#e6e9ee">約50〜100GB（元データの10〜20%）</text>
      <text x="150" y="136" text-anchor="end" fill="#9aa4b2">データベース・索引</text>
      <rect x="158" y="122" width="14" height="22" rx="3" fill="#63b3ed" opacity="0.6"/>
      <text x="182" y="138" fill="#e6e9ee">数GB（顔認識・検索の索引を含む）</text>
      <text x="150" y="174" text-anchor="end" fill="#9aa4b2">今後3年ぶんの余白</text>
      <rect x="158" y="160" width="180" height="22" rx="3" fill="#4a5568"/>
      <text x="348" y="176" fill="#e6e9ee">約300GB（年100GB増える想定）</text>
    </g>
    <line x1="12" y1="198" x2="708" y2="198" stroke="#2a323d"/>
    <text x="150" y="224" text-anchor="end" font-size="12" fill="#e6e9ee">用意すべき容量</text>
    <rect x="158" y="210" width="500" height="24" rx="3" fill="#f6ad55" opacity="0.85"/>
    <text x="170" y="227" font-size="12" fill="#181d24">合計 約900GB → 実際には 1TB 以上のディスクを選ぶ</text>
    <text x="12" y="266" font-size="12" fill="#f6ad55">これとは別に、同じ容量のバックアップ先がもう1つ必要です</text>
    <text x="12" y="288" font-size="11" fill="#9aa4b2">Immichを入れた時点では「Googleフォトから乗り換えた」だけで、まだ写真は1か所にしかありません。</text>
    <text x="12" y="308" font-size="11" fill="#9aa4b2">サーバーのディスクが壊れれば全部消えます。外付けHDDかクラウドへの複製を、運用開始と同時に用意してください。</text>
  </g>
</svg>
<figcaption>Immichに必要な容量は、元の写真データだけでは足りません。サムネイルとプレビューで1〜2割、さらに今後増える分の余白が必要です。そして最も見落とされやすいのが、同じ容量のバックアップ先をもう1つ用意することです。</figcaption>
</figure>

## 容量の伸び方から選ぶHDDと本体

上の試算どおり、元データ500GB前後の家庭でも、サムネイルと3年分の余白を足すと約900GBになります。スマホ中心で家族2〜3人、年100〜200GBずつ増える程度なら、4TBのNAS向けHDD（CMR方式）で5年以上の余裕を見込めます。4K動画を頻繁に撮る、一眼のRAWも入れる、家族全員の写真を集約するといった条件で、元データが1.5TB前後あって年350GB以上増える、または年550GB以上増えそうなら、サムネイル分（15%上乗せ）を含めて5年以内に4TB（OS表示で約3.6TB）を使い切る計算になるため、最初から8TBを選んだほうが途中で移し替える手間を避けられます。どちらの容量でも、前述のバックアップ先として同じ容量をもう1台用意する前提で予算を組んでください。

本体は、Intel N100級のミニPCで足ります。Immichの重い処理は初回取り込み時の機械学習が中心で、時間はかかっても一度終われば日常の負荷は小さく、動画のトランスコードはQuick Syncに任せられるためです。一方、写真10万枚を超える規模を短期間で解析したい場合や、同じ機械で多数のVMやコンテナを並行して動かす場合は、N100級では処理待ちが長くなるので[上位CPUの機種](/articles/mini-pc-osusume-2026/)を検討してください。なお、3.5インチHDDはミニPCに内蔵できないため、USB接続のHDDケースに入れるか、NASに入れて使う構成になります。

| 条件 | HDD容量の目安 | 本体 |
|---|---|---|
| スマホ写真中心・家族2〜3人（年100〜200GB増） | 4TB ×2台（本体用＋バックアップ用） | N100級ミニPC |
| 4K動画・RAWが多い／家族全員を集約（元データ1.5TB前後で年350GB以上増、または年550GB以上増） | 8TB ×2台 | N100級ミニPC（解析は時間に余裕を持つ） |
| 写真10万枚超を短期間で解析／VMを多数併用 | 上の2行の増え方で決める（4TBか8TB） | N100より上位のCPU |

<!-- PRODUCTS -->

※価格は2026年11月28日時点のAmazon.co.jpの目安です。購入前にリンク先で最新価格をご確認ください。

HDDの方式や回転数の違いは [NAS用HDDおすすめ比較2026 WD RedとIronWolfの違いと選び方](/articles/nas-hdd-comparison-wd-red-ironwolf/) で詳しく比べています。HDDをミニPCに外付けするか、NASに入れるかで迷う場合は [自宅NASおすすめ比較2026｜Synology・QNAP・自作の選び方](/articles/home-nas-comparison-2026-synology-qnap-diy/) を、24時間動かす本体の電気代を抑えたい場合は [アイドル10W前後を狙える省電力ミニPC4選](/articles/low-power-mini-pc-idle-under-10w-home-server/) も参考にしてください。4TBと8TBで迷う場合は、[何年で埋まるかの計算](/articles/nas-hdd-4tb-8tb-docchi/)から決められます。

## 構築手順（Docker Compose）

### 1. 事前準備

Docker と Docker Compose がインストールされている環境を用意します。Ubuntu Server や Debian を入れたミニPC、あるいはNASのコンテナ機能を使うのが一般的です。

### 2. 公式のcompose定義を取得する

Immich 公式では、必要な `docker-compose.yml` と `.env` のサンプルが配布されています。

```bash
mkdir -p /srv/docker/immich && cd /srv/docker/immich
wget -O docker-compose.yml https://github.com/immich-app/immich/releases/latest/download/docker-compose.yml
wget -O .env https://github.com/immich-app/immich/releases/latest/download/example.env
```

### 3. .env を編集する

最低限、次の項目を自分の環境に合わせます。

```bash
# 写真・動画の保存先（大容量ストレージのパスを指定）
UPLOAD_LOCATION=/mnt/photos/immich

# データベースの保存先（本体のローカルディスク。できればSSD上に。NFS/SMBの共有は不可）
DB_DATA_LOCATION=/srv/docker/immich/postgres

# タイムゾーン
TZ=Asia/Tokyo

# データベースのパスワード（必ず変更する。記号と空白は使わず、英数字だけの長い値にする）
DB_PASSWORD=ここに英数字の長いパスワード
```

**重要な注意点**：`UPLOAD_LOCATION` を後から変更するのは非常に面倒です。**最初に「今後数年使えるパス」を決めてください**。また、ここをNFS/SMBでマウントしたネットワーク先にすると、パフォーマンスと安定性が落ちることがあります。可能な限り**ローカルディスクを指定**してください。

**データベースの保存先（`DB_DATA_LOCATION`）は、NASの共有フォルダ（NFS/SMB）に置かないでください。** [Immichの公式](https://docs.immich.app/install/docker-compose)は、データベースをネットワーク共有に置くことに対応していないと明記しています（2026年12月20日確認）。写真をNASに置く場合も、データベースだけは、Immichを動かす本体のディスクに置きます。

### 4. コンテナ起動

```bash
docker compose up -d
```

初回起動時は、サーバー本体・PostgreSQL・Redis・機械学習用コンテナのダウンロードに時間がかかります（合計で数GB）。起動後、ブラウザで `http://サーバーのIP:2283` にアクセスすると初期設定画面が表示されます。

**最初に作成したアカウントが管理者**になります。家族分のアカウントは、管理画面から後で追加できます。

### 5. スマホアプリの設定

公式アプリをインストールし、サーバーURLとログイン情報を入力すれば自動バックアップが始まります。

設定で確認しておきたい項目は次の3つです。

- **バックアップ対象のアルバム**：カメラロールだけか、スクリーンショットも含めるか
- **Wi-Fi接続時のみバックアップ**：モバイル通信量を節約したい場合は必ずON
- **バックグラウンドバックアップ**：iOS では制約があり、アプリを開いたときにまとめて処理されることがあります

外出先からも使いたい場合は、**Tailscale と組み合わせるのが安全**です。ポート開放によるインターネット直接公開は、写真という極めてプライベートなデータを扱う以上おすすめしません。設定方法は [Tailscaleで自宅サーバーに外部から安全にアクセスする設定方法](/articles/tailscale-home-server-remote-access-2026/) をご覧ください。

## 初回インポートは「寝る前に始める」

導入して最初に驚くのが、**初回取り込み時の負荷**です。

Immich は取り込んだ全写真に対して、サムネイル生成・顔認識・被写体のタグ付けといった機械学習処理を実行します。これがCPUを長時間占有します。

| 写真枚数 | 省電力ミニPC（N100級）での目安 |
|---|---|
| 5,000枚 | 数時間 |
| 20,000枚 | 半日〜1日 |
| 50,000枚以上 | 数日 |

**この間、ミニPCのCPUはほぼ100%で張り付き、消費電力も上がります。** 途中で止めても再開できるので、慌てる必要はありません。**寝る前や外出前に開始する**のが現実的な進め方です。

処理が重すぎる場合は、管理画面の「ジョブ」から機械学習系のジョブを一時停止し、まずバックアップ（写真の保存）だけを完了させてから、後日AI処理を回すという分割も可能です。

### ハードウェアアクセラレーションで軽くする

Intel の内蔵GPU（Quick Sync）を搭載したミニPCなら、動画のトランスコードをGPUに任せてCPU負荷を下げられます。手順は3つです（[公式の案内](https://docs.immich.app/features/hardware-transcoding)、2026年12月23日確認）。

1. [`hwaccel.transcoding.yml`](https://github.com/immich-app/immich/releases/latest/download/hwaccel.transcoding.yml) をダウンロードして、`docker-compose.yml` と同じフォルダに置く
2. `docker-compose.yml` の `immich-server` にある `extends` の行のコメントを外し、`cpu` を `quicksync` に変えて、`docker compose up -d` を実行する
3. 管理画面の動画変換の設定（Video transcoding settings）で、ハードウェアアクセラレーションを Quick Sync にして保存する

機械学習側も、OpenVINO を使った高速化に対応しています。ただし公式は、内蔵GPUは外付けGPUより不具合が出やすいこと（特に古いCPUやメモリが少ない機械）と、CPUで処理するよりメモリを多く使うことを注意しています（[公式の案内](https://docs.immich.app/features/ml-hardware-acceleration)、2026年12月23日確認）。まずCPUのまま動かし、遅くて困るときに試してください。

<!-- AD -->

## Googleフォトからの移行手順

### 1. Google Takeout でエクスポートする

Google の [Takeout](https://takeout.google.com/) から「Googleフォト」を選択してエクスポートします。データ量が多いと、2GB〜50GB単位の複数ファイルに分割され、生成に数時間〜数日かかります。

### 2. メタデータの問題に注意する

**Takeout の最大の落とし穴**がここです。エクスポートされたデータは、写真本体（JPG）と、撮影日時・位置情報を含むメタデータ（JSONファイル）が**分離した状態**で出力されます。

そのまま Immich に取り込むと、**すべての写真の日付が「取り込んだ日」になってしまい、タイムラインが崩壊します**。

これを防ぐには、取り込み前にJSONのメタデータを写真本体に書き戻す必要があります。`google-photos-migrate` や `immich-go` といったツールが、この処理を自動化してくれます。**必ず少量のテストデータで試してから、全件を処理してください。**

### 3. 取り込む

サーバー上に配置したファイルは、公式CLIツールでアップロードできます。CLIは Immich 本体とは別のもので、使う前に **APIキー**（ブラウザ版の Immich のユーザー設定で発行）が要ります。上の手順なら Docker が入っているので、Docker版を使うのが手軽です（[公式のCLIの案内](https://docs.immich.app/features/command-line-interface)、2026年12月23日確認）。

```bash
# 写真を置いたフォルダに移動してから実行する
cd /path/to/takeout/photos
docker run -it -v "$(pwd)":/import:ro \
  -e IMMICH_INSTANCE_URL=http://サーバーのIP:2283/api \
  -e IMMICH_API_KEY=発行したAPIキー \
  ghcr.io/immich-app/immich-cli:latest upload --recursive .
```

最初は、最後に --dry-run を付けて実行すると、アップロードせずに対象のファイルだけを確かめられます。

なお公式は、Google Takeout の取り込みには、有志が保守する [immich-go](https://github.com/simulot/immich-go) をすすめています。

### 4. 並行運用の期間を設ける

**移行が完了した確信が持てるまで、Googleフォト側は消さないでください。** 枚数の突合、日付の整合、動画の再生確認を済ませ、1〜2か月は並行運用することをおすすめします。

## 運用時の注意点

### バックアップは2種類必要

Immich の魅力は自由度の高さですが、裏を返せば「壊れたら自己責任」です。**バックアップ対象は2つある**点に注意してください。

1. **写真データ本体**（`UPLOAD_LOCATION`）— 容量は大きいが、ファイルコピーで済む
2. **データベース**（PostgreSQL）— アルバム構成・顔情報・共有設定がここにある

データベースのバックアップは、ファイルをそのままコピーするのではなく、**ダンプ（中身の書き出し）を取るのが正しい方法**です。Immichの公式の手順では、次のコマンドで取ります。

```bash
mkdir -p /srv/docker/immich/dumps
docker exec -t immich_postgres pg_dump --clean --if-exists \
  --dbname=immich --username=postgres | gzip > /srv/docker/immich/dumps/immich-db.sql.gz
```

データベース名とユーザー名を変えている場合は、`immich` と `postgres` を自分の値に直してください。**ダンプを置いた場所も、外付けHDDへのコピーに含める**ことが大切です。本体のディスクに置いたままでは、ディスクが壊れたときに一緒に失います。

Immichには、**データベースの自動バックアップ**もあります。初期設定では毎日2:00に作られ、新しいものから14個が `UPLOAD_LOCATION/backups` に残ります（管理画面の Database Dump Settings で変えられます）。ただし、次の2点に注意してください。

- 中身はデータベースの情報だけで、**写真や動画は入っていません**
- 写真と同じディスクに保存されるので、ディスクが壊れると一緒に失います。`backups` フォルダも、写真と一緒に別のディスクへコピーしてください

### 写真とデータベースを、毎日まとめてコピーする

データベースのダンプと写真を、毎日まとめて外付けHDDへコピーするスクリプトの例です。公式の案内どおり、**データベースを先に、写真を後に**コピーします（逆にすると、戻したときに、データベースにはあるのにファイルが無い写真が出ることがあります）。いちばん確実なのは、`immich-server` のコンテナを止めてから取る方法です。動いているデータベースのフォルダ（`.env` の `DB_DATA_LOCATION`）はコピーせず、ダンプで守ります。日付ごとにフォルダを分けるので、誤って消した写真も30日以内なら戻せます。

外付けHDDを `/mnt/usb-backup` に自動でマウントする設定は、[NASバックアップの3-2-1ルール実践ガイド](/articles/nas-backup-3-2-1-rule-guide/)の手順を使ってください。そのうえで、次のスクリプトを `/usr/local/bin/backup-immich.sh` として保存します（`sudo nano /usr/local/bin/backup-immich.sh` で作れます）。`PHOTOS` は、上の `.env` で決めた写真の保存先（`UPLOAD_LOCATION`）と同じにします。[自宅サーバー入門](/articles/jitaku-server-nyumon/)の `backup-all.sh` をすでに使っている場合は、二重に登録せず、どちらか片方にしてください。

```bash
#!/bin/bash
# /usr/local/bin/backup-immich.sh
set -euo pipefail
DEST=/mnt/usb-backup
APP=/srv/docker/immich        # composeファイルとダンプを置く場所
PHOTOS=/mnt/photos/immich     # .env の UPLOAD_LOCATION と同じにする
TODAY=$(date +%F)
KEEP=30

mountpoint -q "$DEST" || { echo "backup disk is not mounted"; exit 1; }
[ -n "$(ls -A "$PHOTOS")" ] || { echo "$PHOTOS is empty"; exit 1; }

# 1. データベースを先にダンプする
mkdir -p "$APP/dumps"
docker exec -t immich_postgres pg_dump --clean --if-exists --dbname=immich --username=postgres | gzip > "$APP/dumps/immich-db.sql.gz"

# 2. 設定とダンプ（app）、写真（photos）を、日付ごとのフォルダにコピーする
#    動いているデータベースのフォルダ（postgres）は除く。24＝コピー中に消えたファイルがあった、は失敗にしない
mkdir -p "$DEST/$TODAY"   # rsync は途中のフォルダを作らないので、先に作る
rsync -aH --delete --exclude=/postgres/ --link-dest="$DEST/latest/app" "$APP/" "$DEST/$TODAY/app/" || [ $? -eq 24 ]
rsync -aH --delete --link-dest="$DEST/latest/photos" "$PHOTOS/" "$DEST/$TODAY/photos/" || [ $? -eq 24 ]
ln -sfn "$DEST/$TODAY" "$DEST/latest"

# 3. 古い世代を消す
ls -1d "$DEST"/20??-??-?? | head -n -"$KEEP" | xargs -r rm -rf
echo "backup finished: $DEST/$TODAY"
```

2026年12月23日より前にこのスクリプトを保存した人は、「mkdir -p "$DEST/$TODAY"」の行を足してください。ないと、コピーが始まる前に止まります。

実行できるようにして、**一度手で動かして確かめます**。

```bash
sudo chmod +x /usr/local/bin/backup-immich.sh
sudo /usr/local/bin/backup-immich.sh
ls -lh /mnt/usb-backup/latest/app/dumps/   # ダンプのファイルがあるか
ls /mnt/usb-backup/latest/photos/          # 写真のフォルダ（upload など）があるか
```

`backup finished` と表示されれば成功です。初回は `latest` がないという `--link-dest` の警告が出ますが、問題ありません。

確かめられたら、`sudo crontab -e` で毎日動くように登録します。

```
0 4 * * * /usr/local/bin/backup-immich.sh >> /var/log/backup-immich.log 2>&1
```

crontab に `date +%F` のようなコマンドを直接書く場合は、`%` を `\%` と書かないと動きません。上のようにスクリプトの中に書けば、`%` のままで動きます。

### 戻すときの手順

公式は、管理画面（Administration の Maintenance）から戻す方法を、多くの人に勧めています。コマンドで戻す場合は、まず設定と写真のフォルダを元の場所へ戻し、そのあと、**新しく作り直したImmich**にデータベースを戻します。

```bash
# 1. composeファイル・.env・ダンプを戻す（日付は戻したい日に変える）
sudo mkdir -p /srv/docker/immich /mnt/photos/immich
sudo rsync -aH /mnt/usb-backup/2027-01-10/app/ /srv/docker/immich/

# 2. 写真を戻す
sudo rsync -aH /mnt/usb-backup/2027-01-10/photos/ /mnt/photos/immich/

# 3. データベースを戻す（公式の手順。新しく作ったコンテナに対して行う）
cd /srv/docker/immich
docker compose down
sudo mv postgres postgres.old   # 以前のデータベースのフォルダがある場合だけ（消さずに退避する）
docker compose create
docker start immich_postgres
sleep 10
gunzip --stdout /mnt/usb-backup/2027-01-10/app/dumps/immich-db.sql.gz \
| sed "s/SELECT pg_catalog.set_config('search_path', '', false);/SELECT pg_catalog.set_config('search_path', 'public, pg_catalog', true);/g" \
| docker exec -i immich_postgres psql --dbname=immich --username=postgres --single-transaction --set ON_ERROR_STOP=on
docker compose up -d
```

コマンドで戻すときは、一度も起動していない、まっさらなImmichに戻す必要があります（公式の注意）。一度起動したImmichでは、データベースのフォルダを作り直すよう案内されているので、上では古いフォルダを退避しています。手順はバージョンで変わることがあるので、[公式のバックアップと復元のページ](https://docs.immich.app/administration/backup-and-restore)で、使っている版の手順を確かめてください（2026年12月22日確認）。**設定したら一度、本番とは別のマシン（または使い捨ての仮想マシン）で戻せるかを試しておく**と安心です。同じマシンで試すと、コンテナ名が同じなので本番のImmichとぶつかります。

3-2-1ルール（3つのコピー、2種類の媒体、1つは別の場所）を意識すると安心です。家の外のコピーをポータブルHDDとクラウドのどちらで用意するか、入れ替え間隔でどれだけ失うかは、[NASバックアップの3-2-1ルール実践ガイド](/articles/nas-backup-3-2-1-rule-guide/) で数字を使って整理しています。

**写真とデータベースは、必ず両方を守ってください。** データベースには、写真ファイルの場所や利用者の情報が入っています。公式によると、Immichは写真のフォルダを読み直して元に戻すことはしないため、データベースのバックアップは必須です。データベースを失うと、写真のファイルがディスクに残っていても、アルバム・共有・顔の情報は戻らず、写真の取り込みからやり直しになります。逆に、データベースだけあっても写真は戻りません。

### アップデートは慎重に

Immich は開発が非常に活発で、月単位で機能追加とバグ修正が行われています。その反面、**メジャーバージョンアップで破壊的変更が入ることがあります**。

- 更新前に必ず**リリースノートの「Breaking Changes」を確認**する
- **DBのダンプを取ってから**更新する
- 仮想マシン（VM）で動かしているなら、スナップショットも併用する。ただし戻すと、その後に追加した写真や変更も失われます。前の版に戻すこと（版の引き下げ）は、公式には対応していません
- `latest` タグでの自動更新は避け、**手動でタイミングを選ぶ**

### 家族での利用

Immich はマルチユーザーに対応しており、家族それぞれのアカウントを作成して共有アルバムを運用できます。**「Partner Sharing」機能**を使うと、パートナーの写真を自分のタイムラインに統合して表示できます。Googleフォトの家族共有に近い使い方が可能です。

## コストを比較してみる

Googleフォトの2TBプラン（年払いで年14,500円。月払いは月1,450円。2026年12月23日確認）と、年払いの金額で比較します。

| 項目 | Googleフォト 2TB | Immich（自宅・ミニPC＋4TB HDD×2台） |
|---|---|---|
| 初期費用 | 0円 | 約116,000円前後（ミニPC 51,900円前後＋4TB HDD 29,990円前後×2台＋1台用HDDケース約2,000円×2） |
| 年間費用 | 14,500円 | 電気代 約3,500円（ミニPCとHDD2台の合計13W前後で試算） |
| 3年間の合計 | 43,500円 | 約126,500円 |
| 5年間の合計 | 72,500円 | 約133,500円 |

※価格は2026年11月28日時点のAmazon.co.jpの目安です。購入前にリンク先で最新価格をご確認ください。電気代は `13W × 24h × 365日 ÷ 1000 × 31円 ≒ 3,530円` で試算しています。

**金銭面だけで比べると5年間ではGoogleフォトのほうが安く、新たに機材一式をそろえた場合の損益分岐点はおよそ10〜11年です。** ただしImmich側は、Googleフォトの2倍にあたる4TBを使え、バックアップ用HDDの代金も含んでいます。Immich を選ぶ理由は、**容量を自分で決められること**、**写真を他社に預けないこと**、そして**サービス終了や値上げの影響を受けないこと**にあります。

なお、すでに自宅サーバーを別の用途で動かしているなら、追加でかかるのはHDD代（4TB×2台で6万円前後）、ミニPCに外付けする場合の1台用HDDケース代（約2,000円×2）、電気代の増分（HDD2台で年1,600円前後）で、損益分岐点はおよそ5年に縮まります。

## よくある質問

**Q. NASのDocker機能でも動きますか？**
Container Manager（Synology）や Container Station（QNAP）を備えたモデルなら可能です。ただし、機械学習処理はCPU性能に依存するため、**ARM系CPUのエントリーモデルでは初回処理が非常に遅くなります**。Intel CPU搭載機を推奨します。

**Q. 動画も保存できますか？**
できます。ただし動画は容量を大きく消費し、再生時にトランスコードが必要になる場合はCPU負荷も高くなります。4K動画を大量に扱うなら、ストレージとハードウェアアクセラレーションの両方を検討してください。

**Q. スマホの写真を消しても大丈夫ですか？**
バックアップ完了を確認してからにしてください。Immich アプリには、バックアップ済みの写真を端末から削除する機能がありますが、**「バックアップされた」＝「バックアップのバックアップがある」ではありません**。サーバー側のディスクが壊れれば同時に失われます。端末から消すのは、サーバー側のバックアップ体制が整ってからにしましょう。**iPhone で iCloud 写真を使っている場合、端末で消すと iCloud とほかの Apple 端末からも消えます。** WhatsApp の画像も見えなくなります（[Immich 公式のスマホアプリの説明](https://docs.immich.app/features/mobile-app/)、英語）。消す前の確認画面で、中身を見てください。

**Q. iOSのバックグラウンドバックアップが動きません**
iOS のバックグラウンド実行制限によるもので、Immich 固有の問題ではありません。アプリを定期的に開く運用にするか、Wi-Fi接続時・充電時に自動起動する設定を活用してください。

**Q. Nextcloud の写真機能と何が違いますか？**
Nextcloud は汎用のファイル同期・共有基盤で、写真はその一部です。Immich は**写真・動画に特化**しており、顔認識・被写体検索・地図表示・タイムラインといった体験がGoogleフォトに近い点が最大の違いです。

## まとめ

Immich は、Googleフォトの容量制限や将来の値上げリスクから解放されたい方にとって有力な選択肢です。

- **必要容量は「元データ × 1.2」＋数年分の余裕**で見積もる
- `UPLOAD_LOCATION` は後から変えにくい。**最初に決める**
- **初回インポートは数時間〜数日**。寝る前に始める
- Googleフォトからの移行は、**Takeout のメタデータ分離問題**に必ず対処する
- バックアップは**写真本体とデータベースの2種類**が必要
- アップデート前に**リリースノート確認とDBダンプ**を習慣化する
- 機材を新たにそろえる場合、金銭的な損益分岐点は10年余り。**価値は容量の自由とプライバシー**にある

まずは試験的に一部の写真フォルダから移行し、動作を確認しながら本格運用に移すのがおすすめです。動かす母艦の選び方は [自宅サーバー向けミニPCおすすめ5選](/articles/mini-pc-osusume-2026/) を参考にしてください。

---

*※手順・コマンド・仕様は記事作成時点のものです。Immich は開発が活発なため、導入前に[公式ドキュメント](https://immich.app/docs/)で最新の手順をご確認ください。設定例はそのまま動作することを保証するものではありません。電気代は電力量料金31円/kWhでの試算です。*
