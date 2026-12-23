---
title: Dockerで動かす自宅サーバーの人気サービス10選【2026年版】
slug: docker-self-hosting-10
description: 自宅サーバー（homelab）で定番のセルフホストサービス10個を、必要メモリ・ストレージ・難易度と実際の docker compose 設定例つきで解説。導入順序とつまずきやすい点もまとめました。
date: 2026-07-04
updated: 2026-12-23
category: guide
type: guide
tags: [Docker, セルフホスト, Nextcloud, Pi-hole, homelab]
products:
  - name: WD Elements Portable 5TB（WDBU6Y0050BBK-WESN）
    spec: "5TB / USB 3.0（USB 3.2 Gen 1と互換）/ USBバスパワー / メーカー2年保証"
    pros:
      - USBから電源を取るので、ACアダプターを増やさずにつなげる
      - 5TBあり、写真や書類を含むデータディレクトリのコピー先にしやすい
    cons:
      - 出荷時のフォーマットがWindows向けの場合があるため、Linuxで使う前に確認が必要（フォーマットすると中のデータは消える）
    affiliate:
      amazon: "B07X41PWTY"
      rakuten: ""
---

自宅サーバーを立てたら、次は「何を動かすか」です。2026年はほとんどのサービスが **Docker（コンテナ）** で動かせるようになり、設定ファイルを1枚書くだけで導入できます。

ただ、「人気サービス10選」という記事を読んで片っ端から入れると、たいてい失敗します。**メモリが足りなくなる**か、**ポートがぶつかる**か、**バックアップを取っていないデータが飛ぶ**かのどれかです。

この記事では定番サービス10個を、**必要リソース・難易度・導入順序**とセットで紹介します。あわせて、実際に動く `docker compose` の設定例と、よくあるつまずき点も書いておきます。

<!-- AD -->

## まず結論：導入順序とリソース早見表

10個すべてをいきなり入れる必要はありません。効果を実感しやすく、かつ軽いものから順に足していくのが失敗しにくい進め方です。

| # | サービス | 用途 | 目安メモリ | 難易度 | 導入順 |
|---|---|---|---|---|---|
| 1 | Pi-hole / AdGuard Home | 広告・トラッカー遮断 | 128〜512MB | 低 | ①最初 |
| 2 | Uptime Kuma | 死活監視・通知 | 128〜256MB | 低 | ②次 |
| 3 | Vaultwarden | パスワード管理 | 128〜256MB | 低〜中 | ③次 |
| 4 | Tailscale | 外部からの安全な接続 | 64〜128MB | 低 | ④早めに |
| 5 | Nextcloud | ファイル・カレンダー共有 | 2GB〜 | 中 | ⑤慣れたら |
| 6 | Immich | 写真バックアップ | 6GB〜 | 中 | ⑥慣れたら |
| 7 | Jellyfin | 動画・音楽配信 | 2GB〜（＋GPU推奨） | 中 | ⑦慣れたら |
| 8 | Home Assistant | スマート家電の統合 | 1〜2GB | 中〜高 | ⑧興味があれば |
| 9 | Ollama | ローカルLLM実行 | 8GB〜（＋GPU） | 中 | ⑨余力があれば |
| 10 | Paperless-ngx | 書類のスキャン管理 | 1〜2GB | 中 | ⑩必要なら |

**合計メモリの目安**：①〜④だけなら 1GB 未満で足ります。⑤〜⑧まで入れると 8GB では窮屈で、**16GB あると安心**です。⑨の Ollama を本格的に使うならさらに別枠で 8〜16GB を見ておいてください。

> メモリ容量は「同時に動かすサービスの合計」で効いてきます。ミニPCを選ぶ段階で、後から増設できるかどうかを確認しておくと安心です。機材選びは [自宅サーバー向けミニPCおすすめ5選](/articles/mini-pc-osusume-2026/) を参考にしてください。


<figure class="figure">
<svg viewBox="0 0 720 380" role="img" aria-labelledby="dk-t dk-d" xmlns="http://www.w3.org/2000/svg">
  <title id="dk-t">セルフホストサービスの導入順序と累計メモリの目安</title>
  <desc id="dk-d">土台のOSとDockerから始め、軽量サービス、書類・ファイル系、写真と動画の順に増やしていくと、累計メモリは1GBから16GB程度まで段階的に増える。</desc>
  <g font-family="sans-serif">
    <text x="12" y="18" font-size="13" fill="#4fd1c5">導入順序 — 軽いものから積み上げる</text>
    <g text-anchor="middle">
      <rect x="12" y="32" width="160" height="112" rx="8" fill="#1f2630" stroke="#2a323d"/>
      <text x="92" y="54" font-size="12" fill="#9aa4b2">STEP 1</text>
      <text x="92" y="76" font-size="12.5" fill="#e6e9ee">土台</text>
      <text x="92" y="98" font-size="11" fill="#9aa4b2">OS + Docker</text>
      <text x="92" y="116" font-size="11" fill="#9aa4b2">まだ何も動かさない</text>
      <text x="92" y="136" font-size="11.5" fill="#4fd1c5">累計 約1GB</text>
      <rect x="188" y="32" width="160" height="112" rx="8" fill="#1f2630" stroke="#2a323d"/>
      <text x="268" y="54" font-size="12" fill="#9aa4b2">STEP 2</text>
      <text x="268" y="76" font-size="12.5" fill="#e6e9ee">軽量サービス</text>
      <text x="268" y="98" font-size="11" fill="#9aa4b2">Pi-hole / Uptime Kuma</text>
      <text x="268" y="116" font-size="11" fill="#9aa4b2">Vaultwarden</text>
      <text x="268" y="136" font-size="11.5" fill="#4fd1c5">累計 約2GB</text>
      <rect x="364" y="32" width="160" height="112" rx="8" fill="#1f2630" stroke="#2a323d"/>
      <text x="444" y="54" font-size="12" fill="#9aa4b2">STEP 3</text>
      <text x="444" y="76" font-size="12.5" fill="#e6e9ee">ファイル・書類</text>
      <text x="444" y="98" font-size="11" fill="#9aa4b2">Nextcloud</text>
      <text x="444" y="116" font-size="11" fill="#9aa4b2">Paperless-ngx</text>
      <text x="444" y="136" font-size="11.5" fill="#f6ad55">累計 約6GB</text>
      <rect x="540" y="32" width="168" height="112" rx="8" fill="#1f2630" stroke="#f6ad55" stroke-width="1.5"/>
      <text x="624" y="54" font-size="12" fill="#9aa4b2">STEP 4</text>
      <text x="624" y="76" font-size="12.5" fill="#e6e9ee">写真・動画</text>
      <text x="624" y="98" font-size="11" fill="#9aa4b2">Immich / Jellyfin</text>
      <text x="624" y="116" font-size="11" fill="#9aa4b2">機械学習・変換が重い</text>
      <text x="624" y="136" font-size="11.5" fill="#f6ad55">累計 約16GB</text>
    </g>
    <g stroke="#2a323d" stroke-width="1.5" fill="none">
      <path d="M172 88 L188 88"/><path d="M348 88 L364 88"/><path d="M524 88 L540 88"/>
    </g>
    <text x="12" y="184" font-size="13" fill="#4fd1c5">同じものを、必要メモリの累計で見る</text>
    <g font-size="11.5">
      <text x="112" y="214" text-anchor="end" fill="#9aa4b2">STEP 1 土台</text>
      <rect x="120" y="202" width="35" height="18" rx="3" fill="#4fd1c5" opacity="0.75"/>
      <text x="165" y="215" fill="#e6e9ee">1GB</text>
      <text x="112" y="248" text-anchor="end" fill="#9aa4b2">STEP 2 軽量</text>
      <rect x="120" y="236" width="70" height="18" rx="3" fill="#4fd1c5" opacity="0.75"/>
      <text x="200" y="249" fill="#e6e9ee">2GB</text>
      <text x="112" y="282" text-anchor="end" fill="#9aa4b2">STEP 3 ファイル</text>
      <rect x="120" y="270" width="210" height="18" rx="3" fill="#63b3ed" opacity="0.75"/>
      <text x="340" y="283" fill="#e6e9ee">6GB</text>
      <text x="112" y="316" text-anchor="end" fill="#9aa4b2">STEP 4 写真・動画</text>
      <rect x="120" y="304" width="560" height="18" rx="3" fill="#f6ad55" opacity="0.8"/>
      <text x="128" y="317" fill="#181d24" font-size="11">16GB</text>
    </g>
    <line x1="330" y1="196" x2="330" y2="330" stroke="#f6ad55" stroke-dasharray="4 4" stroke-width="1"/>
    <text x="336" y="344" font-size="11" fill="#f6ad55">ここから先はメモリ8GB機では厳しくなる</text>
    <text x="12" y="366" font-size="10.5" fill="#9aa4b2">※各サービスの公式ドキュメントの推奨値と、一般的な家庭規模（写真3万枚・4K動画あり）を前提にした編集部の積算です。</text>
  </g>
</svg>
<figcaption>導入順序と、そのときの累計メモリの目安。STEP 2 までなら2GB級の格安機でも動きますが、Immich や Jellyfin を足した時点で必要量が一気に跳ね上がります。「あとで写真バックアップもやりたい」なら、最初からメモリ16GBまで載る機種を選んでおくと買い直しになりません。</figcaption>
</figure>

以下の設定例を使うには、先に[Docker公式の手順](https://docs.docker.com/engine/install/)でDockerを入れます。サービスごとにフォルダを作り、中に `compose.yaml` という名前で保存して、そのフォルダで `sudo docker compose up -d` を実行します。

## 1. Pi-hole / AdGuard Home — ネットワーク全体の広告ブロック

### Pi-hole

DNSレベルで広告・トラッカーのドメインを遮断します。家中のスマホ・PC・テレビにまとめて効くのが最大の魅力で、**アプリ内広告やスマートTVの広告にも効く**のがブラウザ拡張との違いです。

**難易度：低／メモリ：128〜512MB**

最初の1個としておすすめする理由は、効果が数分で体感できるからです。導入後にスマホでニュースサイトを開けば、違いがすぐ分かります。

```yaml
services:
  pihole:
    image: pihole/pihole:latest
    container_name: pihole
    ports:
      - "53:53/tcp"
      - "53:53/udp"
      - "8080:80/tcp"      # 管理画面（80が空いていないので8080に逃がす）
    environment:
      TZ: 'Asia/Tokyo'
      FTLCONF_webserver_api_password: 'ここに管理パスワード'
      # Docker の標準（bridge）ネットワークで動かすときに必要
      FTLCONF_dns_listeningMode: 'ALL'
    volumes:
      - ./etc-pihole:/etc/pihole
    restart: unless-stopped
```

導入したら、**ルーターのDHCP設定でDNSサーバーをこのマシンのIPに変更**します。ここを変えないと家中の端末には効きません。

**つまずきポイント**：Ubuntu 系のOSでは `systemd-resolved` のスタブリゾルバが53番ポートを掴んでいて、起動に失敗することがあります。`systemd-resolved` 自体を無効化する方法もよく紹介されますが、`/etc/resolv.conf` が `127.0.0.53` を向いたままだとサーバー自身の名前解決ができなくなり、`apt` やイメージの取得が失敗するといった副作用があります。53番ポートを空けるだけなら、スタブリゾルバだけを止める方法が安全です。

```bash
# スタブリゾルバだけを止める設定ファイルを追加
sudo mkdir -p /etc/systemd/resolved.conf.d
printf '[Resolve]\nDNSStubListener=no\n' | sudo tee /etc/systemd/resolved.conf.d/no-stub.conf

# resolv.conf をスタブ経由でない実ファイルに向け直す
sudo ln -sf /run/systemd/resolve/resolv.conf /etc/resolv.conf

sudo systemctl restart systemd-resolved
```

また、**サーバーのIPは固定にしておくこと**。DHCPでIPが変わると、家中のインターネットが一斉に止まります。

### AdGuard Home — Pi-holeの対抗馬

Pi-hole と同系統の広告ブロックDNSです。**設定がすべてGUIで完結**し、DNS over HTTPS/TLS の設定も標準で持っているため、初心者にはこちらの方が扱いやすいという声が多いサービスです。

**難易度：低／メモリ：128〜512MB**

**どちらを選ぶか**：フィルタの細かい調整やコミュニティの情報量を重視するなら Pi-hole、初期設定のわかりやすさと機能の網羅性を重視するなら AdGuard Home。**両方を同時に動かす必要はありません**（53番ポートを取り合います）。

## 2. Uptime Kuma — 死活監視ダッシュボード

自宅サーバー上のサービスや外部サイトを定期的にチェックし、落ちたら通知してくれます。LINE・Discord・Slack・メールなど通知先が豊富です。

**難易度：低／メモリ：128〜256MB**

```yaml
services:
  uptime-kuma:
    image: louislam/uptime-kuma:2
    container_name: uptime-kuma
    ports:
      - "3001:3001"
    volumes:
      - ./uptime-kuma-data:/app/data
    restart: unless-stopped
```

早い段階で入れておくべき理由は、**自宅サーバーは「落ちたことに気づかない」のが一番困る**からです。写真のバックアップが3週間止まっていた、と後から気づくのが最悪のパターンです。

<!-- AD -->

## 3. Vaultwarden — パスワード管理（Bitwarden互換）

Bitwarden のサーバー側を軽量に再実装したもので、公式クライアント（ブラウザ拡張・スマホアプリ）がそのまま使えます。有料プランの機能が実質無料で使える点も人気の理由です。

**難易度：低〜中／メモリ：128〜256MB**

**重要な注意点が2つ**あります。

1. **HTTPS必須**。ブラウザ拡張やモバイルアプリは、暗号化されていない接続では動作しません。リバースプロキシで証明書を付けるか、Tailscale 経由でアクセスします。
2. **バックアップ必須**。パスワード保管庫のデータを失うと復旧できません。`data/db.sqlite3` を含むデータディレクトリを、コンテナを止めてから、日付ごとの世代を残して別の場所へ定期コピーしてください。

パスワード管理を自宅サーバーに置くのは、**バックアップと可用性を自分で背負う**ということです。運用に自信がないうちは商用サービスのままの方が安全な場合もあります。

## 4. Tailscale — どこからでも安全に接続

厳密にはサービスというより接続基盤です。**ルーターのポート開放をせずに**、外出先から自宅サーバーへ安全に接続できます。

**難易度：低／メモリ：64〜128MB**

自宅サーバーを外部公開する方法はいくつかありますが、ポート開放は設定を1つ間違えるだけで攻撃対象になります。2026年現在、**個人の自宅サーバーではまずTailscaleを選んでおけば間違いありません**。

詳しい設定手順は [Tailscaleで自宅サーバーに外部から安全にアクセスする設定方法](/articles/tailscale-home-server-remote-access-2026/) にまとめています。

## 5. Nextcloud — 自宅版 Google Drive

ファイル・カレンダー・連絡先・オフィス文書を自宅で管理できるクラウドです。月額課金のクラウドストレージを卒業したい人の定番。

**難易度：中／メモリ：2GB〜**

**つまずきポイント**：デフォルト設定のままだとアップロードできるファイルサイズが小さく（数百MB程度）、大きな動画で失敗します。PHPの `upload_max_filesize` と `post_max_size`、リバースプロキシ側の `client_max_body_size` の3か所を揃えて引き上げる必要があります。

また、**データベースは SQLite ではなく PostgreSQL または MariaDB を選んでください**。SQLite でも動きますが、ファイル数が万単位になると目に見えて重くなります。最初に選び直すのは簡単でも、後から移行するのは面倒です。

## 6. Immich — 写真バックアップ（Googleフォト代替）

スマホの写真を自動で自宅にバックアップします。AI による顔認識・被写体検索・アルバム機能を備え、操作感はGoogleフォトにかなり近いところまで来ています。

**難易度：中／メモリ：6GB〜（機械学習を切れば4GBでも動く）**

**リソースを最も食うサービスのひとつ**です。初回の取り込み時に、全写真に対して機械学習の処理（顔認識・被写体タグ付け）が走るため、CPU使用率が数時間〜数日にわたって高止まりします。省電力ミニPCの場合、初回インポートは寝る前に始めるのが現実的です。

構築手順は [Immichで自宅サーバーにGoogleフォト代替を構築する完全ガイド](/articles/immich-selfhosted-google-photos-alternative-guide/) で詳しく解説しています。

## 7. Jellyfin — 自宅の動画・音楽サーバー

手持ちの動画や音楽を Netflix のようなUIで再生できます。Plex と違い**完全無料・広告なし・機能制限なし**です。

**難易度：中／メモリ：2GB〜（トランスコード時はCPU/GPU負荷が高い）**

**性能で効くのはトランスコード**です。再生する端末が対応していない形式の動画は、サーバー側で変換しながら配信することになり、これがCPUを一気に食います。Intel の内蔵GPU（Quick Sync）が使える機種なら、ハードウェアトランスコードを有効にすることでCPU負荷を劇的に下げられます。**ミニPC選びで内蔵GPU世代を見ておく価値があるのはこの用途です。**

Plex との違いは [Jellyfin vs Plex 徹底比較](/articles/jellyfin-vs-plex-comparison/) にまとめました。

## 8. Home Assistant — スマート家電の司令塔

各社バラバラのスマート家電を1つの画面で統合管理し、「誰もいなければエアコンを切る」といった自動化を組めます。

**難易度：中〜高／メモリ：1〜2GB**

**注意点**：Docker版（Home Assistant Container）では、アドオン機能（2026年2月の版から呼び名は「アプリ」）が使えません。アドオンを含むフル機能が欲しい場合は、専用OS版（Home Assistant OS）を仮想マシンとして動かす構成になります。Proxmox 上の VM として立てるのが定番です。「Dockerで入れたのにアドオンのタブが無い」というのは、この違いによるものです。必要な機材と費用の目安、Docker Composeでの始め方は [Home Assistantを自宅サーバーで始める方法](/articles/home-assistant-home-server-guide/) にまとめています。

## 9. Ollama — ローカルでLLMを動かす

手元のマシンで大規模言語モデルを実行します。API課金なしでチャットや要約を回せるため、2026年の homelab で最も注目される用途のひとつです。

**難易度：中／メモリ：8GB〜（GPUがあると実用速度に）**

ただし、**他のサービスとメモリを共有すると簡単に破綻します**。必要スペックの目安は [OllamaでローカルLLMを自宅サーバー化する必要スペック](/articles/ollama-local-llm-home-server-spec/) で整理しています。

## 10. Paperless-ngx — 書類の電子化・全文検索

紙の書類をスキャンして取り込むと、OCRでテキスト化し、全文検索できる状態で保管してくれます。契約書・保証書・領収書の管理に強力です。

**難易度：中／メモリ：1〜2GB**

日本語OCRを使うには、Docker版では言語データの追加と指定の2つが必要です（`PAPERLESS_OCR_LANGUAGES: jpn` と `PAPERLESS_OCR_LANGUAGE: jpn`）。取り込み時のOCR処理はCPUを使うため、大量の書類を一度に投入すると省電力機ではしばらく張り付きます。

<!-- AD -->

## 10個を入れる前に決めておくべき3つのこと

サービス紹介記事にはあまり書かれませんが、後から効いてくるのはここです。

### 1. データの置き場所を1か所にまとめる

各サービスの設定・データを `/srv/docker/<サービス名>/` のように**1本のツリーにまとめておく**と、バックアップの対象がそのディレクトリ1つで済みます（データベースのコピーのしかたは、次の項目を見てください）。バラバラの場所に散らすと、バックアップ対象を把握できなくなります。

### 2. バックアップは最初のサービスと同時に始める

「あとでやる」と決めたバックアップは、たいてい設定されないまま数か月が過ぎます。**Uptime Kuma を入れるのと同じ日に、データディレクトリを外付けHDDへ日付ごとの世代を残してコピーする cron を書いてください**（手順は [自宅サーバー入門](/articles/jitaku-server-nyumon/) にあります）。上書きの同期だけだと、誤って消したファイルが次の実行でコピー先からも消えます。データベースは、ダンプを取るかコンテナを止めてからコピーします。バックアップのない自宅サーバーは、クラウドの代替にはなりません。

コピー先の外付けHDDがまだない場合は、次のようなUSB接続のポータブルHDDが候補になります。置き場所を分ける考え方は [NASバックアップの3-2-1ルール](/articles/nas-backup-3-2-1-rule-guide/) で説明しています。

<!-- PRODUCTS -->

### 3. ポート番号の管理表を作る

サービスが5個を超えると、どのポートが空いているか分からなくなります。テキストファイル1枚で構いません。

| ポート | サービス |
|---|---|
| 53 | Pi-hole (DNS) |
| 3001 | Uptime Kuma |
| 8080 | Pi-hole 管理画面 |
| 8096 | Jellyfin |

## よくある質問

**Q. Docker と Proxmox は両方必要？**
必須ではありません。ミニPC1台にOSを直接入れて Docker だけ使う構成でも十分動きます。Proxmox を挟むメリットは、**環境を丸ごとスナップショットで戻せる**点と、Home Assistant OS のようなVM前提のソフトを同居させられる点です。詳しくは [Proxmox入門](/articles/proxmox-nyumon-minipc/) をご覧ください。

**Q. コンテナは自動で更新される？**
されません。放置するとセキュリティ更新が当たらないままになります。月1回 `sudo docker compose pull && sudo docker compose up -d` を実行する運用を決めておきましょう。自動更新ツールとして知られた Watchtower（containrrr）は、2025年12月に開発が終了しています。自動更新には**破壊的変更で壊れるリスク**もあるため、重要なサービスは手動更新をおすすめします。

**Q. 全部入れたら電気代はどれくらい上がる？**
アイドル10W級のミニPCで①〜⑧を常用した場合、負荷が上がって平均15W前後になることが多く、31円/kWh 換算で月あたりおよそ 335円です（15W × 24h × 30日 ÷ 1000 × 31円）。Ollama をGPUで常時使うと桁が変わるため、必要なときだけ起動する運用が現実的です。

## まとめ

- 10個を一度に入れず、**Pi-hole → Uptime Kuma → Vaultwarden → Tailscale** の軽い4つから始める
- メモリは①〜④なら1GB未満、Nextcloud・Immich・Jellyfin まで広げるなら **16GB が安心**
- データディレクトリを1か所に集約し、**バックアップを最初の日から動かす**
- 自動更新は便利だが万能ではない。重要なサービスは手動更新を前提に

自宅サーバー自体がこれからの方は、先に [自宅サーバーとは？初心者向け完全ガイド](/articles/jitaku-server-nyumon/) で全体像をつかんでおくとスムーズです。

---

*※各サービスの仕様・推奨要件は、記事作成時点の公式ドキュメントを参照しています。バージョンにより変更される場合があるため、導入前に公式情報をご確認ください。設定例はそのまま動作することを保証するものではありません。*
