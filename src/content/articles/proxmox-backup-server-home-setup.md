---
title: Proxmox Backup Serverの構築手順｜自宅のVMをバックアップ【2026年版】
slug: proxmox-backup-server-home-setup
description: Proxmox VEのVM・LXCを、Proxmox Backup Server（PBS）で自宅にバックアップする手順を解説。標準のvzdumpとの違い、どの機材に入れるか、必要容量の計算、データストア作成からprune・GC・verifyの設定まで、つまずきやすい点も含めてまとめます。
date: 2026-12-05
updated: 2026-12-25
category: guide
type: guide
priceCheckedOn: "2026年11月28日"
tags: [Proxmox, Proxmox Backup Server, バックアップ, homelab, ミニPC]
products:
  - name: Beelink Mini S12 Pro（Intel N100・16GB/512GB）
    price: "¥51,900前後"
    rating: 4.3
    spec: "Intel N100 / 16GB DDR4 / 512GB SSD / 有線LANは1GbE×1の版を確認（別の版もある。第三者レビューによる）"
    pros:
      - メモリ16GBがあり、PBSの公式要件（OS等に4GiB＋データ1TiBあたり1GiB以上）を数TBのデータストアまで満たせる
      - PBS専用機にするとProxmox VE本体とは別の筐体になり、本体の故障と同時に失いにくい
    cons:
      - 内蔵は512GB SSDで、3.5インチHDDをデータストアにするならUSB接続で足す形になる
      - N100の公開仕様上、メモリ増設による伸びしろは小さい
    affiliate:
      amazon: "B0BYYZGWGX"
      rakuten: ""
  - name: 玄人志向 GW3.5AM-SU3PE（1台用）
    price: "¥2,000前後"
    rating: 4.0
    spec: "3.5インチ SATA HDD用（最大32TB）/ USB3.2 Gen1（5Gbps）/ UASP対応 / ツールレス / アクセスLED"
    pros:
      - NAS用HDDをミニPCにつなぎ、PBSのデータストアにする費用を抑えやすい
      - UASP対応で、細かいファイル（チャンク）を多く読み書きするPBSの用途と相性が良い
      - ツールレスでHDDを差し替えやすく、容量を増やすときも手間が少ない
    cons:
      - 1台用で、USB接続のZFSミラーは切断で劣化扱いになることがあるため、このケースではHDD1台をext4かxfsで使うのが無難
      - USB接続のため、ケーブルの抜けや接触不良でデータストアが見えなくなるリスクは内蔵より大きい
    affiliate:
      amazon: "B0DBVB6QXL"
      rakuten: ""
  - name: WD Red Plus 4TB（WD40EFZZ-AJP）
    price: "¥30,000前後"
    rating: 4.3
    spec: "CMR方式 / 5,400rpm / キャッシュ128MB / 4TB / Amazon.co.jp限定パッケージ"
    pros:
      - VM・LXCの実データが1TB前後までなら、17世代を残しても容量に余裕がある
      - CMR方式のNAS向けモデルで、毎日のバックアップとGC・verifyで動き続ける用途に向く
      - 5,400rpmで、7,200rpm級より動作音と発熱を抑えやすい
    cons:
      - 7,200rpm級より読み書きは控えめで、verifyやGCの所要時間は長めになる
      - Amazon.co.jp限定パッケージのため、他店で同じ型番を探しにくい
    affiliate:
      amazon: "B0FY2N485X"
      rakuten: ""
  - name: 東芝 N300 8TB（HDWG780）
    price: "¥52,750前後"
    rating: 4.2
    spec: "CMR方式 / 7,200rpm / 8TB / NAS向け"
    pros:
      - 必要容量（世代と余裕を含めた計算値）が2TBを超える、または保持世代を長く取りたい場合に余裕を持たせられる
      - 7,200rpmで、5,400rpm級よりverifyやGCが速く終わりやすい
      - 今回の価格目安では1TBあたり約6,600円で、4TBのWD Red Plus（約7,500円/TB）より安い
    cons:
      - 5,400rpm級より動作音と発熱は大きめで、寝室近くの設置には向かない
      - 2026年11月28日時点の表示は通常6〜7日以内の発送で、すぐに届かない場合がある
    affiliate:
      amazon: "B0DJCP4KM1"
      rakuten: ""
  - name: WD Elements Desktop 8TB（WDBBKG0080HBK-JESN）
    price: "¥48,300前後"
    rating: 4.0
    spec: "8TB / USB 3.2 Gen 1 / ACアダプター・USBケーブル付属 / NTFS出荷 / メーカー2年保証"
    pros:
      - ケースとHDDを別々に買う手間がなく、届いたらすぐデータストアや退避先にできる
      - 今回の価格目安ではN300 8TB＋1台用ケース（約54,750円）より安い
      - PBSのデータストアを丸ごと別媒体へ退避する「2つ目のコピー」用にも使える
    cons:
      - NTFSで出荷されるため、PBSで使うには最初にext4かxfsで作り直す必要がある（中身は消える）
      - 中のHDDの型番や方式は商品ページで確認できず、24時間回し続ける用途ではNAS向けHDD＋ケースのほうが選びやすい
    affiliate:
      amazon: "B07DY13WHP"
      rakuten: ""
chart:
  title: "保持世代数ごとの保存容量の目安（VM・LXCの実データ200GBの場合）"
  rows:
    - label: "vzdump 3世代"
      value: 420
      display: "約420GB"
      highlight: false
    - label: "PBS 3世代"
      value: 148
      display: "約148GB"
      highlight: false
    - label: "vzdump 7世代"
      value: 980
      display: "約980GB"
      highlight: false
    - label: "PBS 7世代"
      value: 160
      display: "約160GB"
      highlight: false
    - label: "vzdump 17世代"
      value: 2380
      display: "約2,380GB"
      highlight: false
    - label: "PBS 17世代"
      value: 188
      display: "約188GB"
      highlight: true
  caption: "vzdumpは世代ごとに丸ごと保存するため、残す世代数に比例して容量が増えます。PBSは変わったチャンクだけを足していくので、17世代（日次7・週次4・月次6）残しても3世代のvzdumpより小さく収まる計算です。世代を長く残したい人ほど、PBSに切り替える効果が大きくなります。"
  note: "※仮定に基づく試算。実データ200GB、圧縮後0.7倍、1日の変更量2%（圧縮後2.8GB）として、vzdumpは「140GB×世代数」、PBSは「140GB＋2.8GB×世代数」で計算。余裕係数は掛けていない。実際の値はデータの種類と書き換え方で大きく変わる。"
---

Proxmox VE の標準バックアップ（vzdump）は、VMやLXCを丸ごと1つのファイルに固めて保存します。シンプルで確実ですが、毎回フルサイズのファイルができるため、世代を残すほど保存先の容量を食います。「7日分は欲しいが、NASの空きが足りない」という壁に当たったら、次に検討するのが **Proxmox Backup Server（PBS）** です。

この記事では、PBSを自宅に構築する手順を、標準のvzdumpとの違い、どの機材に入れるか、必要容量の見積もりとあわせて解説します。Proxmox VE本体のインストールや最初のVM作成は [Proxmox入門｜ミニPC1台で始める自宅仮想化](/articles/proxmox-nyumon-minipc/) を、NASを含めたバックアップ全体の方針は [NASバックアップの3-2-1ルール実践ガイド](/articles/nas-backup-3-2-1-rule-guide/) を前提にしています。

> **対象バージョン**：本記事は、2025年8月にリリースされた **PBS 4系（Debian 13 "trixie" ベース）** と Proxmox VE 9系を前提にしています。PBS 3系（Debian 12 "bookworm" ベース）は2026年8月にサポートが終了しているため（[公式FAQの表](https://pbs.proxmox.com/docs/faq.html)）、新規構築では4系を選んでください。既存の3系環境向けに、リポジトリ設定だけ3系の書式も併記しています。メニュー名は英語表記を基本とし、日本語表示では訳語が異なる場合があります。

## vzdumpとPBSの違い

どちらも Proxmox VE の「データセンター → バックアップ」からジョブを組む点は同じです。違うのは、保存先にどう書き込むかです。

| 項目 | vzdump（ローカル・NFS・SMBに保存） | Proxmox Backup Server |
|---|---|---|
| 保存の単位 | VM・LXCごとに1つのファイル（.vma.zst や .tar.zst） | 小さなチャンクに分けて保存し、目次（インデックス）で束ねる |
| 重複排除 | なし。世代ごとにフルサイズ | あり。同じチャンクはデータストア全体で1回だけ保存 |
| 2回目以降の転送 | 毎回フル | 変わったチャンクだけを送る（増分） |
| 稼働中VMの読み取り | 毎回ディスク全体を読む | 変更ブロックの記録（dirty bitmap）が有効な間は、変わった部分だけを読む |
| 整合性の確認 | 定期検査の仕組みはなく、手動での検査や復元テストが必要 | verify でチャンクのチェックサムを定期的に検査できる |
| 世代の削除 | 古いファイルを消せば即座に空く | prune で目次を消し、ガベージコレクション（GC）で不要チャンクを消して初めて空く |
| 暗号化 | 保存先の仕組みに依存 | クライアント側（Proxmox VE側）で暗号化してから送れる |
| ファイル単位の復元 | 原則としてVM全体を戻す | 管理画面の「File Restore」から、特定のファイルだけ取り出せる |
| 追加の機材 | 不要（既存のNASで済む） | PBSを動かす機械とデータストア用のディスク |

### 重複排除と増分の仕組み

PBSはVMのディスクを固定長（4MiB）のチャンクに、LXCのファイルを可変長のチャンクに分け、それぞれのハッシュ値をファイル名にして保存します。昨日と今日でほとんど変わらないVMなら、今日のバックアップで新たに保存されるのは変わったチャンクだけで、残りは昨日のチャンクを指し示すだけです。同じテンプレートから作った複数のVMのように、中身が似ているもの同士でもチャンクは共有されます。

稼働中のVMでは、QEMUが前回のバックアップ以降に書き換わったブロックを記録しているため、読み取り自体も変更部分だけで済みます。ただし、この記録はVMをいったん停止して起動し直したときや、ホストを再起動したときに消えるため、その直後のバックアップはディスク全体を読み直します。送るのが変わったチャンクだけである点は変わりませんが、時間はかかります。

### prune・GC・verify の関係

PBSの容量管理は3段階に分かれています。

- **prune**：残す世代のルール（keep-daily 7 など）に当てはまらないバックアップの目次を削除する
- **GC（ガベージコレクション）**：どの目次からも参照されなくなったチャンクを実際に削除する。安全のため、最後に使われてから24時間5分以上たったチャンクだけが対象になる
- **verify**：保存済みのチャンクを読み直し、チェックサムが合うか確かめる

pruneしただけでは容量は空きません。「古い世代を消したのにディスクが減らない」というのはこの仕組みによるものです。prune直後のGCでは不要チャンクが「削除待ち（Pending removals）」になり、24時間5分以上の猶予を過ぎたあとのGCで実際に削除されます。毎日GCを走らせる設定なら、空くまで1〜2日ほどかかります。

## PBSをどこに入れるか：構成別の長所と短所

PBSは x86-64（amd64）向けのOSで、専用機に入れるのが基本です。自宅で現実的な選択肢は次の3つです。

| 構成 | 長所 | 短所 | 向いている人 |
|---|---|---|---|
| A 専用ミニPC＋データ用HDD | Proxmox VE本体と別の筐体で、本体が壊れてもバックアップが残る。省電力で24時間動かしやすい | 機材費がかかる。HDDはUSB接続になることが多い | VMを3台以上動かしていて、本体の故障に備えたい人 |
| B 既存NAS上のVM | 追加の機材費がほぼない。NASのディスクと冗長化をそのまま使える | NASにVM機能とx86 CPUが必要（ARM系CPUの入門NASでは動かない）。NASが壊れるとPBSも止まる | VM機能付きのNASをすでに持っている人 |
| C Proxmox VEと同じ機械（VMやLXC、またはホストに直接） | 機材費が最小。設定を試すには手軽 | 同じ機械が壊れると、VMとバックアップを両方失う。PBS自体のバックアップが循環する | お試し、または外部への同期を必ず組む人 |

構成Cは、重複排除と世代管理の恩恵は受けられますが、**Proxmox VEのSSDやマザーボードが壊れたときに守れない**という、バックアップとして最も大事な役割を果たせません。Cで運用するなら、少なくともデータストアは本体とは別のディスクに置き、後述の同期や外付けHDDへの退避で家の中にもう1つコピーを作ってください。

NASの共有フォルダをNFSでマウントしてデータストアにすることも設定上は可能ですが、PBSは大量の小さなチャンクを読み書きするため遅くなりがちで、公式ドキュメントも高速なローカルストレージを推奨しています。

<!-- AD -->

## 必要容量の見積もり

PBSの容量は「最初のフル1回分」と「世代ごとの変更分」の合計で考えます。

```
必要容量 ≒（実データ × 圧縮率 ＋ 1日の変更量 × 圧縮率 × 保持世代数）× 余裕係数
```

週次・月次の世代は、前の世代との差が1日分より大きくなりえます。その分を見込んで、余裕係数は1.5を目安にします。以下はすべて仮定の値です（圧縮後0.7倍、1日の変更量は実データの2%、保持は日次7・週次4・月次6の最大17世代）。

| 実データの合計 | 最初のフル（×0.7） | 1日の変更（2%×0.7） | PBS 17世代（係数前） | PBS（×1.5） | vzdump 17世代 |
|---|---|---|---|---|---|
| 200GB | 140GB | 2.8GB | 140＋2.8×17≒188GB | 約280GB | 140×17＝2,380GB |
| 1TB（1,000GB） | 700GB | 14GB | 700＋14×17＝938GB | 約1,410GB | 700×17＝11,900GB |

「実データ」は仮想ディスクの割り当てサイズではなく、実際に使っている量です。未使用でゼロのままの領域は、ほとんど容量を使いません。ただし、ゲスト内で削除したファイルの領域は、仮想ディスクの「Discard」を有効にしてゲストでTRIM（fstrim など）を実行しないと、古いデータが残って容量に数えられることがあります。

<!-- FIGURE -->

この計算から、実データ1TB程度までなら4TBのHDD（OS上は約3.6TB）で、17世代を残しても倍以上の余裕があることが分かります。逆に、次のようなデータは圧縮や重複排除の効果が出にくいため、必要容量を大きめに見積もる必要があります。

- ゲストOSの中でディスク全体を暗号化しているVM（同じVMの世代間では重複排除が効くが、圧縮や空き領域の省略、ほかのVMとの共有は効きにくい）
- 大きなデータベースファイルを頻繁に書き換えるVM
- 動画の録画やダウンロードの一時領域など、毎日大量に入れ替わるデータ

## 機材の選び方

構成Aで組む場合、PBS専用機に求める性能は高くありません。公式ドキュメントの目安は、OSやキャッシュなどに4GiB、データストア1TiBあたりさらに1GiB以上のメモリです。メモリ16GBのN100機なら、数TBのデータストアまで余裕を持って扱えます。

データストアの置き場所は、上の容量計算の結果で決めます。

- **必要容量が300GB程度まで**：ミニPCの内蔵SSD（512GB）だけで始められます。ただしOSと同じディスクに置くことになり、データストアが埋まるとOSの動作にも影響するため、容量の監視が前提です。
- **300GB超〜2TB程度**：WD Red Plus 4TBを1台用のHDDケースでつなぐ構成が、費用と余裕のバランスを取りやすい選択です。
- **2TBを超える、または世代を長く残したい**：東芝 N300 8TBか、ケース一体型のWD Elements Desktop 8TBを選びます。

| 構成A の組み合わせ | 計算 | 機材費の目安 |
|---|---|---|
| 内蔵SSDのみ | Mini S12 Pro | 51,900円 |
| 4TB HDD＋ケース | 51,900＋2,000＋30,000 | 83,900円 |
| 8TB HDD＋ケース | 51,900＋2,000＋52,750 | 106,650円 |
| ケース一体型 8TB | 51,900＋48,300 | 100,200円 |

HDDだけのデータストアは、verifyやGCで大量のチャンクを読むため時間がかかります。気になる場合は、verifyの頻度を週1回程度に抑えると負荷が分散します。USB接続のHDDケースを選ぶときの帯域や電源の注意点は [複数台用の外付けHDDケースはNAS代わりになる？](/articles/usb-hdd-enclosure-multi-bay-nas-alternative/)、HDDの回転数や方式の違いは [NAS用HDDおすすめ比較2026](/articles/nas-hdd-comparison-wd-red-ironwolf/) を参照してください。

※価格は2026年11月28日時点のAmazon.co.jpの目安です。購入前にリンク先で最新価格をご確認ください。

<!-- PRODUCTS -->

PBS専用機以外のミニPCも検討したい場合は [自宅サーバー向けミニPCおすすめ5選](/articles/mini-pc-osusume-2026/) で比較しています。

## 構築手順

### 1. PBSをインストールする

Proxmox公式サイトから「Proxmox Backup Server」のISOイメージをダウンロードし、Rufus や balenaEtcher でUSBメモリに書き込みます（Rufusでは「DDモード」を選びます。USBメモリの中身は消えます）。インストーラーの流れはProxmox VEとほぼ同じで、インストール先ディスク、タイムゾーン（Asia/Tokyo）、rootパスワード、固定IPアドレスを設定します。作業中は、ミニPCに画面とキーボードをつなぎます。

インストール先には内蔵SSDを選び、データ用のHDDはこの時点では触らないでおくと、後でデータストアとして扱いやすくなります。完了後、別のPCのブラウザから `https://（設定したIP）:8007` にアクセスします。Proxmox VEの8006番ではなく **8007番** である点に注意してください。ユーザー名 `root`、レルムは「Linux PAM」でログインします。

### 2. no-subscription リポジトリに切り替える

PBSもProxmox VEと同じく、初期状態では有料サブスクリプション向けのリポジトリを参照しているため、`apt update` でエラーになります。管理画面の「Administration → Repositories」で enterprise を無効化し、「Add」から「No-Subscription」を追加するのが簡単です。コマンドで行う場合は次のとおりです。

**PBS 4系（Debian 13 trixie）**：

```bash
# エンタープライズリポジトリを無効化
echo "Enabled: no" >> /etc/apt/sources.list.d/pbs-enterprise.sources

# 無料版リポジトリを追加
cat > /etc/apt/sources.list.d/proxmox.sources <<'SRC'
Types: deb
URIs: http://download.proxmox.com/debian/pbs
Suites: trixie
Components: pbs-no-subscription
Signed-By: /usr/share/keyrings/proxmox-archive-keyring.gpg
SRC

apt update && apt full-upgrade -y
```

**PBS 3系（Debian 12 bookworm。サポート終了済み・既存環境向け）**：

```bash
sed -i 's/^deb/#deb/' /etc/apt/sources.list.d/pbs-enterprise.list
echo "deb http://download.proxmox.com/debian/pbs bookworm pbs-no-subscription" \
  > /etc/apt/sources.list.d/pbs-no-subscription.list
apt update && apt full-upgrade -y
```

Proxmox VE用の `pve` ではなく、URLが `debian/pbs`、コンポーネントが `pbs-no-subscription` になる点を取り違えないでください。

### 3. データストアを作る（ext4/xfs か ZFS か）

データストアは、チャンクとバックアップの目次を置く場所です。ファイルシステムは次の基準で選びます。

| ディスク構成 | おすすめ | 理由 |
|---|---|---|
| HDD 1台（USB接続を含む） | ext4 または xfs | 構成が単純で、メモリ消費も少ない |
| HDD 2台以上を内蔵できる | ZFS（ミラー） | 1台壊れても止まらず、チェックサムで壊れたデータを自動修復できる |

USB接続のHDD 1台でZFSを使うと、壊れたデータを検出はできても修復はできず、メモリも多く使います。ミニPC＋HDDケース1台の構成なら、ext4かxfsで十分です。

管理画面では「Administration → Storage / Disks → Directory → Create: Directory」でディスクとファイルシステムを選び、「Add as Datastore」にチェックを入れると、フォーマットとデータストア登録が一度に済みます。CLIで行う場合は次のとおりです。

```bash
# 使えるディスクを確認する。型番と容量を見て、消してよい未使用のディスクか確かめる
proxmox-backup-manager disk list

# 次の A・B・C は、どれか1つだけ。行頭の # を外し、sdX を上で確認した名前に置き換える

# A) HDD 1台を xfs でフォーマットして store1 にする（中身はすべて消える）
# proxmox-backup-manager disk fs create store1 --disk sdX --filesystem xfs --add-datastore true

# B) 内蔵HDD 2台で ZFS ミラーにする（2台とも中身はすべて消える）
# proxmox-backup-manager disk zpool create zpool1 --devices sdX,sdY --raidlevel mirror --add-datastore true

# C) すでにマウント済みのフォルダをデータストアにする
# proxmox-backup-manager datastore create store2 /mnt/datastore/store2

# 登録を確認する
proxmox-backup-manager datastore list
```

この後の手順は A の store1 の例です。B は zpool1、C は store2 に読み替えてください。

### 4. Proxmox VE用のユーザーを作る

Proxmox VEからの接続に `root@pam` を使うこともできますが、バックアップ専用のユーザーを作るほうが安全です。「Configuration → Access Control」で `backup@pbs` のようなユーザーを作り、データストアの「Permissions」で `DatastoreBackup` ロールを付けます。このロールでできるのは自分のバックアップの作成と復元までで、削除はできません。Proxmox VE側が乗っ取られても、この権限ではPBS上の世代を消せません。CLIでの権限付与は次のとおりです。

```bash
proxmox-backup-manager acl update /datastore/store1 DatastoreBackup --auth-id backup@pbs
```

### 5. Proxmox VE側にストレージとして追加する

まずPBSの管理画面の「Dashboard」で「Show Fingerprint」を押し、表示されたフィンガープリントをコピーします。CLIなら `proxmox-backup-manager cert info` の「Fingerprint」の行です。

次にProxmox VEの「データセンター → ストレージ → 追加 → Proxmox Backup Server」を開き、次の項目を入力します。

- **ID**：Proxmox VE上での名前（例：pbs-store1）
- **サーバー**：PBSのIPアドレス
- **ユーザー名**：`backup@pbs`
- **パスワード**：手順4で設定したもの
- **データストア**：`store1`
- **フィンガープリント**：コピーした値

PBSは自己署名証明書を使うため、フィンガープリントを入れないと接続を拒否されます。「暗号化」タブで鍵を自動生成すると、Proxmox VE側で暗号化してから送るようになります。この鍵を失うとバックアップは二度と復元できないため、生成時に表示される鍵をダウンロードし、Proxmox VEとPBSの両方とは別の場所（パスワード管理ツールや印刷した紙など）に保管してください。

### 6. バックアップジョブを作る

「データセンター → バックアップ → 追加」で、ストレージに追加したPBSを選びます。モードは「スナップショット」、スケジュールは深夜にします。PBSあてのバックアップは、Proxmox VE側でチャンクごとにZstandardで圧縮してから送るため、vzdumpのような圧縮方式の選択はありません。

保持（Retention）は**PBS側のprune jobに一本化し、Proxmox VEのジョブ側は「すべて保持」にします**。手順4の DatastoreBackup ロールには世代を削除する権限がないため、ジョブ側で保持数を設定するとpruneがエラーになります。

### 7. prune・GC・verify のスケジュールを組む

PBSの管理画面でデータストアを選び、「Prune & GC Jobs」タブと「Verify Jobs」タブ（バージョンによりタブ名の表記が異なります）で設定します。順番が重要で、**バックアップ → prune → GC** の順に走るよう時刻をずらします。

| ジョブ | 設定する場所 | スケジュール例 | 主な設定 |
|---|---|---|---|
| バックアップ | Proxmox VE のデータセンター | 毎日 02:00 | モード：スナップショット |
| prune | PBS の Prune & GC Jobs | 毎日 03:30 | keep-daily 7 / keep-weekly 4 / keep-monthly 6 |
| GC | PBS の Prune & GC Jobs | 毎日 04:00 | prune の後に走らせる |
| verify | PBS の Verify Jobs | 毎週土曜 05:00 | 検証済みはスキップし、30日たったら再検証 |

保持ルールの組み合わせでどの世代が残るかは、公式ドキュメントにある「Prune Simulator」で事前に確かめられます。データストアのオプションにある「Verify New Snapshots」を有効にすると、バックアップ直後に毎回検証されますが、HDDのデータストアでは負荷が大きいため、週1回のverify jobで足りる場合が多いでしょう。

### 8. 復元を試す

Proxmox VEで追加したPBSのストレージを選ぶと、バックアップの一覧が表示されます。VM全体を戻す「復元」のほかに、「File Restore」でバックアップの中のファイルを開いて、必要なものだけダウンロードできます。**一度はテスト用のVMを別のIDに復元し、起動するところまで確認**してください。試しに復元したVMを、元のVMが動いたままそのまま起動すると、IPアドレスやMACアドレスが重なったり、本番の共有先に書きこんだりすることがあります。復元するときは別のMACアドレスにし（[qmrestore の unique](https://pve.proxmox.com/pve-docs/qmrestore.1.html)、英語）、ネットワークを切ってから起動してください。

## つまずきポイント

- **フィンガープリントの入力漏れ**：Proxmox VE側でストレージを追加しても接続エラーになる場合、まずここを疑います。PBSの証明書を作り直すと値が変わり、再入力が必要です。
- **容量が空かない**：pruneだけでは空きません。GCのスケジュールが入っているか、prune後に日をあけてGCが2回以上走ったかを確認します。
- **USB HDDのデータストアが見えなくなる**：ケーブルの抜けや電源の不安定で、マウントが外れることがあります。PBSの通知（メール）を設定し、ジョブの失敗に気づけるようにしておきます。
- **停電でデータストアが壊れる**：24時間動かすPBSには、[自宅サーバーのUPS（無停電電源）おすすめと選び方](/articles/homelab-ups-osusume-2026/) で紹介しているような自動シャットダウン連携も検討してください。

## PBSを使わなくていい人

PBSは強力ですが、機材と管理の手間が1つ増えます。次のような場合は、vzdumpで十分なことが多いです。

- **VMやLXCが1〜2台で、実データが小さい**：たとえば実データ50GB・圧縮後35GBなら、vzdumpで7世代残しても約245GBです。既存のNASに収まるなら、PBSを足す理由は薄くなります。
- **世代は3つあれば足りる**：前述のグラフのとおり、世代が少ないほどPBSとの差は縮みます。
- **VMの中身を作り直せる**：Docker compose のファイルとデータフォルダさえNASにあれば復旧できる構成なら、VM丸ごとの世代管理は不要です。
- **Proxmox VEを使っていない**：TrueNASやUnraidなど別のOSを使っている場合の選択肢は [TrueNAS・Unraid・Proxmox比較2026](/articles/truenas-unraid-proxmox-comparison-2026/) で整理しています。

## 3-2-1ルールとの関係

PBSを入れても、それだけではVMのデータのコピーは「本体＋PBS」の2つです。3-2-1ルールを満たすには、さらに別の場所へのコピーが必要です。PBSには次の仕組みがあります。

- **同期ジョブ（Sync Job）**：別のPBSのデータストアからバックアップを取り込みます。受け取る側から取りに行くpull型が基本で、PBS 3.3以降はpush型にも対応しています。実家などに2台目のPBSを置き、[Tailscale](/articles/tailscale-home-server-remote-access-2026/) などでつなげば、家の外のコピーになります。重複排除された状態のまま転送されるため、2回目以降の通信量は変更分だけです。同期では「元で消えたものを削除する（remove vanished）」設定を入れないでおくと、元側で消した分が家の外のコピーからも消える事故を防げます。
- **リムーバブルデータストア**：PBS 3.3以降では、USBディスクを取り外し可能なデータストアとして扱い、同期ジョブでコピーできます。外付けHDDに退避して持ち出す運用に使えます。

外付けHDDとクラウドの組み合わせ方、入れ替え間隔の考え方は、[NASバックアップの3-2-1ルール実践ガイド](/articles/nas-backup-3-2-1-rule-guide/) で詳しく解説しています。

<!-- AD -->

## よくある質問

**Q. PBSは無料で使えますか？**
no-subscription リポジトリでも使えます。ただし公式は、十分に検証されていない更新が入ることがあるため、本番の利用は勧めていません。安定版（enterprise）は有料サブスクリプションが要ります。ログイン時のサブスクリプションの案内は表示されますが、動作には影響しません。

**Q. 今あるvzdumpのバックアップファイルをPBSに移せますか？**
移行の手間を考えると、PBSで新しくバックアップを取り直し、古いvzdumpのファイルは保持したい期間が過ぎるまでそのまま残しておく運用がわかりやすいです。PBSへの切り替え直後は、両方の保存先に一時的にバックアップが並ぶ前提で容量を見ておきます。

**Q. Raspberry PiでPBSを動かせますか？**
公式に提供されているのは x86-64（amd64）向けのみです。ARM向けの非公式ビルドもありますが、バックアップという失敗できない用途では、公式に対応した x86-64 の機械を使うのが無難です。

**Q. PBSのデータストアのディスクは、RAIDを組むべきですか？**
組めるなら安心ですが、必須ではありません。ただし、1台のディスクが壊れると、PBSにためた過去の世代はすべて失われます。今のVMはProxmox VE側に残りますが、昔の状態に戻す必要があるなら、同期や退避で PBS のコピーを持ってください。それより、同期ジョブや外付けHDDで「PBSのコピー」を別に持つほうが、3-2-1の観点では効果が大きいです。

## まとめ

- PBSは重複排除と増分で、世代を多く残しても容量が増えにくい。容量は prune の後のGCで初めて空く
- 置き場所は、Proxmox VE本体とは別の機械（ミニPC＋HDDなど）が基本
- 必要容量は「（実データ×0.7＋1日の変更×0.7×世代数）×1.5」を目安に見積もる
- 暗号化鍵はProxmox VEとPBSの両方とは別の場所に保管し、復元テストを一度は行う

PBSに移すVMをこれから作る方は、[Proxmox入門｜ミニPC1台で始める自宅仮想化](/articles/proxmox-nyumon-minipc/) もあわせてご覧ください。

---

*※本記事中の価格は2026年11月28日時点のAmazon.co.jpでの実売価格の目安、仕様は各商品ページ・メーカー公開情報に基づくもので、変動する可能性があります。必要容量・保存容量のグラフ・機材費は、圧縮率や変更量などを仮定した編集部の単純計算による試算であり、実測値ではありません。手順・コマンド・メニュー名は記事作成時点のPBS 4系／3系とProxmox VE 9系を想定したもので、バージョンや表示言語により異なる場合があります。実行前に [Proxmox Backup Server 公式ドキュメント](https://pbs.proxmox.com/docs/) もあわせてご確認ください。ディスクのフォーマットを伴う操作は、対象ディスクを必ず確認のうえ自己責任で実施してください。*
