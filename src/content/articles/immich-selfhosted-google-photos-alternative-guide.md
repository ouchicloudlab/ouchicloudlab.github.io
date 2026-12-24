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
    spec: "CMR方式 / 3.5インチ SATA / 4TB / NAS向け"
    pros:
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

**Google フォトの2TB（月1,450円）と比べると、機材を一式買う場合、5年ではImmichのほうが高くつきます**（元が取れるのは約8.4年後。その間にHDDを買いかえると、もっとのびます。容量は、Immich側が4TB、Google フォトが2TBで、そろっていません）。すでに自宅サーバーがあってHDDを足すだけなら、約4年です。お金より、写真を手元に置けることと容量を自分で選べることが、Immichにする理由になります。始める前に、メモリ6GB以上の機械と、写真とデータベースの2つのバックアップを用意してください。

設定の手順は版で変わるので、この記事では公式の手順へのリンクにしています（Immich v4.0.1、2026年12月24日確認）。当サイトで動かして測った値ではありません。

## いくらかかるか：Google フォトと5年で比べる

| | Google フォト 2TB | Immich（ミニPC＋4TB HDD×2台を新しく買う） |
|---|---|---|
| 最初の費用 | 0円 | 約115,880円（ミニPC 51,900円＋HDD 29,990円×2台＋HDDケース約2,000円×2） |
| 1年の費用 | 17,400円（月1,450円×12） | 電気代 約3,530円（13W前後） |
| 3年の合計 | 52,200円 | 約126,471円 |
| 5年の合計 | 87,000円 | 約133,531円 |

:::details 計算式を見る
- Google フォト：[Google One の公式のプランと料金](https://one.google.com/about/plans?hl=ja&gl=JP)の2TB（Google AI Plus）、月1,450円（2026年12月24日確認。年払いの額は公式の本文で確かめていないので、月払いで計算）
- 電気代：13W × 24時間 × 365日 ÷ 1,000 × 31円 ≒ 3,530円（13Wは、ミニPCの第三者の実測6〜9Wと、HDD 2台のアイドル3.1W×2＝6.2Wの合計の目安。3.1Wは、同じ WD Red Plus 4TB の別の型番 WD40EFPX の公式の値で、値段を書いた WD40EFZZ の値ではない）
- 元が取れる年：115,880 ÷（17,400 − 3,530）≒ 8.4年
- すでに自宅サーバーがある場合：HDDとケース 63,980円 ÷（17,400 − 1,684）≒ 4.1年（HDD 2台の電気代 6.2W × 271.56 ≒ 1,684円）
:::

価格は2026年11月28日の目安です。機材の値段や年数を変えて比べるなら、[5年間の総額](/sogaku/)で計算できます。Google フォトの無料の15GBは、Gmail・ドライブと合わせた容量です。

## 何が要るか：公式の要件と、容量の見積もり

Immich の公式の要件は、メモリ最低6GB・推奨8GB、CPUは最低2コア・推奨4コアです（4GBでも、機械学習を切れば動きます。[Immich の動作要件](https://docs.immich.app/install/requirements/)、英語）。Linux が推奨で、仮想で動かすなら完全な仮想マシン（VM）にします。LXC の中の Docker は勧められていません。NAS で動かすなら、メモリが6GB以上ある機種が目安です（NAS のメモリは[データ表のNAS](/data/#cat-nas)にあります）。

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

保存先のHDDは、2台目を控え用にします。4TB・8TBのHDDの公式の値は[データ表のHDD](/data/#cat-hdd)にあります。

## 始める前に知っておくこと（手順は公式へ）

- **入れ方**：公式の [Docker Compose の手順](https://docs.immich.app/install/docker-compose/)（英語）のとおりに進めます。データベースはネットワーク共有に置かず、ローカルのSSDに置きます。`.env` のデータベースのパスワードは、英数字の長い物に変えます。
- **スマホのバックアップ**：iPhone は「App のバックグラウンド更新」を有効にし、ときどきアプリを開きます。裏でいつ動くかはアプリからは決められません（[公式の説明](https://docs.immich.app/features/mobile-backup/)、英語）。
- **スマホの写真を消す機能（Free Up Space）に注意**：iPhone で iCloud 写真を使っている場合、端末で消すと iCloud とほかの Apple 端末からも消えます。WhatsApp の画像も見えなくなります（[公式の説明](https://docs.immich.app/features/mobile-app/)、英語）。消す前の確認画面で中身を見てください。
- **最初の取り込みは重い**：写真が多いと、顔認識などに数時間〜数日かかることがあります。公式は、ジョブの同時実行を1にする、顔認識を軽いモデルにする、などの方法を案内しています（[公式のFAQ](https://docs.immich.app/FAQ/)、英語）。
- **Google フォトから移す**：Google Takeout で書き出し、公式が案内する [immich-go](https://github.com/simulot/immich-go)（英語）で取り込みます。撮影日時がずれる写真が出ることがあるので、少しの量で試してから全部を入れます。Google 側の写真は、しばらく消さずに残します。
- **更新**：`.env` は `IMMICH_VERSION=v4` が初期値です。サーバーより先にスマホのアプリを更新します。前の版に戻すことはできません（[公式の更新の案内](https://docs.immich.app/install/upgrading/)、英語）。

## バックアップ：写真とデータベースの2つ

Immich を入れた時点では、写真はまだ1か所にしかありません。公式の推奨は、`UPLOAD_LOCATION` のフォルダー全体を、別のディスクにコピーすることです（元データとして必須なのは `library`・`upload`・`profile`。サムネイルなどは作り直せます。[公式のバックアップと復元](https://docs.immich.app/administration/backup-and-restore/)、英語）。

- データベース（アルバム・顔の情報・共有の設定）は、毎日2時に自動で書き出され、新しい物から14個が `UPLOAD_LOCATION/backups` に残ります。**この中に写真は入っていません**。
- 自動の書き出しは写真と同じディスクにあるので、ディスクがこわれると一緒に失います。`backups` も一緒に別のディスクへコピーします。
- Immich は、写真のフォルダーを読み直してアルバムなどを戻しません。データベースの控えがないと、写真は残ってもアルバムや顔の情報は戻りません。
- 戻せるかを一度試しておきます。公式の手順の中には、データを全部消すコマンドの行もあるので、読みながら進めてください。
- 2026年12月23日より前に、この記事にあったバックアップのスクリプトを保存した人は、「mkdir -p "$DEST/$TODAY"」の行を足してください。ないと、コピーが始まる前に止まります。

<!-- PRODUCTS -->

※HDD・ミニPCの価格は2026年11月28日に確認した目安で、変わります。
