---
title: "TrueNAS・Unraid・Proxmox比較2026｜自宅サーバーOSの選び方完全ガイド"
slug: truenas-unraid-proxmox-comparison-2026
description: "TrueNAS・Unraid・Proxmox VEの違いを費用・用途・必要スペックで比較。NAS用途かVM/コンテナ用途かで選び方が変わる理由を具体的な数字で解説する。"
date: 2026-10-19
updated: 2026-12-24
category: guide
type: comparison
priceCheckedOn: "2026年11月28日"
tags: [TrueNAS, Unraid, Proxmox, 自宅サーバー, NAS]
products:
  - name: TrueNAS Community Edition（旧CORE/SCALE）
    price: "¥0（無料）"
    spec: "ZFSでディスクをまとめるNAS用のOS。公式の最低要件はx86_64のCPU・メモリ8GB・起動用SSD 20GB・保存用に同じ容量のディスク2台"
    pros:
      - ZFSのスナップショットやチェックサムで、ファイルを守る仕組みが最初から入っている
      - ライセンス料がかからない
      - 既存のRAIDZに、ディスクを1本ずつ足して広げられる（24.10以降。公式ドキュメント）
    cons:
      - 公式の最低要件で、保存用に同じ容量のディスク2台と、別に起動用SSDが要る
      - RAIDZ1からRAIDZ2のように、作ったあとで守りの強さを変える方法は公式の手順に見当たらない
      - 仮想マシンの中で大事なデータを扱うなら、HBAごと渡す方法しか公式に勧められていない
  - name: Unraid
    price: "$49〜$249（Starter/Unleashed/Lifetime。1ドル150円の仮の換算で約7,400〜37,400円）"
    spec: "容量の違うHDDを混ぜて使える独自のアレイ。USBメモリ（4GB以上）から起動し、ライセンスはそのUSBに結び付く"
    pros:
      - 容量の違うHDDを、あとから1本ずつ足せる（パリティ用のディスクより大きくないこと）
      - 延長費用を払わなくても、その時点の版は使い続けられる（公式FAQ）
      - 起動用のUSBが壊れても、ライセンスを買い直す必要はない（公式FAQ）
    cons:
      - ライセンス料がかかる。StarterとUnleashedは、2年目以降の更新に年$36
      - パリティで守るアレイにディスクを足すと、そのディスクは消去される
      - Starterはディスク6台まで
  - name: Proxmox VE
    price: "¥0（有料の保守契約は任意。いちばん安いCommunityで1CPUソケット年€120）"
    spec: "仮想マシン（KVM）とLXCコンテナを動かすOS。ZFSも扱える。CPUの仮想化支援（Intel VT/AMD-V）が必要"
    pros:
      - 仮想マシンとコンテナを、ひとつの管理画面で動かせる
      - 保守契約なしでも、無料のリポジトリで更新を受けられる
      - 公式の最低要件はメモリ1GB（評価用）で、手持ちのミニPCでも試しやすい
    cons:
      - 無料のリポジトリは、公式には本番向けではないとされている
      - ファイル共有だけが目的なら、NAS用のOSより設定することが多い
      - NASの仮想マシンにディスクを渡すには、VT-d/AMD-Viと、HBAを挿す場所が要る
chart:
  title: "5年使ったときのライセンス費用（更新を受け続ける場合）"
  rows:
    - label: "TrueNAS Community Edition"
      value: 0
      display: "0円"
      highlight: true
    - label: "Proxmox VE（保守契約なし）"
      value: 0
      display: "0円"
      highlight: true
    - label: "Unraid Starter（＋延長4年）"
      value: 28950
      display: "約2.9万円（$193）"
    - label: "Unraid Lifetime"
      value: 37350
      display: "約3.7万円（$249）"
    - label: "Unraid Unleashed（＋延長4年）"
      value: 37950
      display: "約3.8万円（$253）"
  caption: "Unraidは、StarterとUnleashedに1年分の更新が入っていて、2年目からの更新は年$36の延長費用です。5年間更新を受け続けると、UnleashedはLifetimeより$4高くなります。延長を払わなければ、Starterは$49のままです。"
  note: "※Unraidの価格はaccount.unraid.net、延長費用はUnraidの公式FAQ（2026年12月24日確認）。円は1ドル150円の仮の換算。TrueNASとProxmox VEの0円は、ライセンス料の話で、ハードウェアと電気代は含まない"
---

## 結論：持っている物とやりたいことで決まる

3つとも、自作のNASやミニPCに入れて自宅サーバーにするOSです。違いは「何を中心に作られているか」です。

- **TrueNAS**：ファイルを守ってしまっておくためのOS。ZFSでディスクをまとめます
- **Unraid**：容量のばらばらなHDDを寄せ集めて、少しずつ増やせるOS。有料です
- **Proxmox VE**：仮想マシンやコンテナを動かすためのOS。NASは「中で動かすものの1つ」です

いま持っている物で、答えは次のように変わります。

| 持っている物・やりたいこと | 選ぶOS | 条件 |
|---|---|---|
| 3.5インチHDDが入るPCと、**同じ容量のHDDが2台以上** | **TrueNAS** | 公式の最低要件はメモリ8GB・起動用SSD 20GB。起動用は保存用とは別に要る |
| 3.5インチHDDが入るPCと、**容量のばらばらなHDDが2台以上**あり、捨てずに使いたい | **Unraid** | いちばん大きいHDDをパリティ用に回す（2台だと、使えるのは小さいほう1台分）。足すHDDは消去されるので、中身は先に移す |
| **ミニPC**で、仮想マシンやDockerを動かしたい | **Proxmox VE** | CPUの仮想化支援が必要。データはNASなど別の機器に置く |
| HDDが**1台だけ** | どれも急がない | 1台では、壊れたときの備えが作れない。まず2台目を買うか、市販のNASを検討 |
| NASと仮想マシンを**1台で両方** | Proxmox VE＋中にTrueNAS | HBA（拡張カード）を挿せるPCに限る。HBA を挿せないミニPCでは、この方法はとれない |

**最初にプールやアレイを作る前に、使うHDDの中身を全部別の場所へ写してください。** Unraid は、新しく足すデータ用のディスクを0で埋めてからフォーマットし、フォーマットでそのディスクの中身はすべて消えます（[Unraid の公式](https://docs.unraid.net/unraid-os/using-unraid-to/manage-storage/array/adding-disks-to-array/)、英語）。パリティ用に回すディスクにも、残したいデータを入れたままにしないでください。TrueNAS の[プールを作る手順](https://www.truenas.com/docs/scale/25.04/scaletutorials/storage/createpoolwizard/)（英語）にも、ディスクの中身を残したまま作る方法は書かれていません。使うディスクの中身はなくなるものとして準備します。

迷ったら、5つの質問に答える [診断](/shindan/) でも、どの機材から始めるかを決められます。そもそもミニPCとNASのどちらを買うか迷っている場合は、先に [ミニPCとNASのどっちを買うか](/articles/mini-pc-vs-nas-docchi/) をご覧ください。

なお、TrueNASにはかつてFreeBSDベースの「CORE」とLinuxベースの「SCALE」がありましたが、25.04からは「TrueNAS Community Edition」の名前で、Linuxベースの版を出しています。古い解説でCORE/SCALEと書かれているものは、読み替えてください。

<!-- AD -->

## いくらかかるか：ライセンス料はUnraidだけ

TrueNASとProxmox VEは、ライセンス料なしで入れて使えます。Unraidは、[公式の購入ページ](https://account.unraid.net/buy)（英語）で次の3種類です（2026年12月24日確認）。30日の無料体験があります。

| プラン | 価格 | つなげるディスク | 含まれる更新 |
|---|---|---|---|
| Starter | $49 | 6台まで | 1年 |
| Unleashed | $109 | 無制限 | 1年 |
| Lifetime | $249 | 無制限 | ずっと |

StarterとUnleashedで2年目以降も新しい版を受け取るには、[公式FAQ](https://docs.unraid.net/unraid-os/troubleshooting/licensing-faq/)（英語）にある**年$36の延長費用**を払います。払うかどうかは任意で、払わなくてもライセンスは残り、その時点の版を使い続けられます。ただし、使っている版のサポートが終わると、安全のための修正も届かなくなります。

更新を受け続けた場合の費用を、年数ごとに計算しました。円は1ドル150円の**仮の換算**です。

```
費用 = ライセンス価格 ＋ 36ドル ×（使う年数 − 1）
```

| プラン | 3年 | 5年 |
|---|---|---|
| Starter（延長しない） | $49（約7,400円） | $49（約7,400円） |
| Starter（延長する） | $121（約18,200円） | $193（約29,000円） |
| Unleashed（延長する） | $181（約27,200円） | $253（約38,000円） |
| Lifetime | $249（約37,400円） | $249（約37,400円） |

<!-- FIGURE -->

計算すると、**Unleashedで5年以上更新を受け続けるなら、最初からLifetimeのほうが安く**なります（5年で$253と$249）。Starterの場合は、6年で$229、7年で$265になり、7年目でLifetimeを超えます。つまり、**Unleashedなら5年以上、Starterなら7年以上更新を受け続けるならLifetimeが安く**なります。ディスクが6台までで、更新を受けるのが6年以内ならStarter、7台以上つなぐ予定があり5年以上使うならLifetime、が計算上の選び方です。

Proxmox VEには、有料の保守契約があります。[公式の価格表](https://www.proxmox.com/en/products/proxmox-virtual-environment/pricing)（英語）では、いちばん安いCommunityで1CPUソケットあたり年€120です。契約がなくても、[公式の無料リポジトリ](https://pve.proxmox.com/wiki/Package_Repositories)（英語）から更新を受けられます。ただし公式は、無料のリポジトリを**本番のサーバーには勧めておらず、試験用・本番以外の用途向け**としています。家族の写真を預けるなど止められない使い方なら、この点を知ったうえで選んでください。

### OSより、HDDと電気代のほうが大きい

どのOSでも、データを置くHDDは別に買います。2026年11月28日時点の目安では、NAS向けの [WD Red Plus 4TB](amazon:B0FY2N485X) が29,990円前後、[Seagate IronWolf 4TB](amazon:B0D8KTQBYS) が34,980円前後です。2台で約6〜7万円になり、Unraidのライセンス料より大きくなります。

電気代も、OSではなくディスクの台数で増えます。WD Red Plus 4TBのアイドル時の電力はメーカー公表の2.9W（[機材のデータ表](/data/)）で、電力単価31円/kWhで計算すると1台あたり年約790円です。3台なら年約2,360円、5年で約1.2万円になります。本体やUPSまで入れた5年の費用は、[5年間の総額](/sogaku/) で計算できます。

## 必要なメモリと機材

各OSの公式の要件です（2026年12月24日確認）。

| 項目 | TrueNAS | Unraid | Proxmox VE |
|---|---|---|---|
| メモリ | 最低8GB。ディスク8台まで8GB、それより多いと1台ごとに1GB足す | 公式の最低値は確認できなかった | OSに2GB＋動かす仮想マシンの分。ZFSを使うなら、使う容量1TBごとに約1GB |
| 起動用 | 20GB以上のSSD（保存用とは別） | 有名メーカーのUSBメモリ 4GB以上 | 指定なし（速いSSDが推奨） |
| 保存用ディスク | 同じ容量のものを2台以上 | パリティ用は、いちばん大きいディスクと同じかそれ以上 | 評価用なら1台から |
| CPU | x86_64 | 64ビットのx86 | Intel VT/AMD-Vが必要 |

出典：[TrueNASのハードウェアガイド](https://www.truenas.com/docs/scale/gettingstarted/tnhardwareguide/)、[Unraidのはじめ方](https://unraid.net/getting-started)、[Proxmox VEの要件](https://www.proxmox.com/en/proxmox-virtual-environment/requirements)（いずれも英語）。

メモリの計算例です。ミニPCにProxmox VEを入れ、ZFSで2TBを使い、Docker用の仮想マシンに4GBを渡すなら、2GB＋2GB＋4GB＝**8GB**が要る計算になります。16GBのミニPCなら、残りの8GBをほかの仮想マシンやコンテナに回せます。TrueNASで4TBを4台つなぐ場合は、8台以下なので公式の目安は**8GB**です。

ECCメモリについて、TrueNASのガイドは「強く勧める人が多い」としつつ、ECCなしで毎日動いているシステムも多いと書いています。必須ではありません。どのメモリでも、使い始める前にテストすることが勧められています。

## ディスクの足し方の違い

あとからディスクを足すときの動きが、3つのOSでいちばん違う点です。

**Unraid**：1本ずつ足せます。ただし、足すディスクはパリティ用のディスクと同じか、それより小さいことが条件です。大きいディスクを足したいときは、先にパリティ用を大きいものに替えます。そして、[公式の手順](https://docs.unraid.net/unraid-os/using-unraid-to/manage-storage/array/adding-disks-to-array/)（英語）のとおり、パリティで守っているアレイにディスクを足すと、**Unraidはそのディスクを0で埋めて消去します**。中にデータの入ったHDDを足す場合は、先に中身を別の場所へ移してください。

**TrueNAS・Proxmox VE（ZFS）**：TrueNASは24.10から、既存のRAIDZにディスクを1本ずつ足せるようになりました（[公式の説明](https://www.truenas.com/docs/scale/25.10/scaletutorials/storage/managepoolsscale/)、英語）。ただし、足す前に書いたデータは元のパリティの比率のままで、表示される容量は実際より小さく出ることがあります。守りの強さ（何台まで壊れてよいか）は変わりません。

容量の違うHDDを3台持っている場合で比べると、違いがはっきりします。

| 手持ちのHDD | Unraid（パリティ1台） | ZFSのRAIDZ1 |
|---|---|---|
| 4TB×3台 | 8TB | 約8TB |
| 8TB＋4TB＋2TB | 6TB（8TBをパリティに） | 約4TB（いちばん小さい2TBに合わせる） |

※ZFSの値は、管理に使う分を引く前の目安です。

同じ容量のHDDをそろえるならTrueNAS、ばらばらなHDDを使い切りたいならUnraid、という分かれ目はここから来ています。何TBのHDDを買うかは、「5年後の使用量 ＝ いまの量 ＋ 1年で増える量 × 5」が3.2TBまでなら4TB、6.4TBまでなら8TBが目安です。2台のミラー（使えるのは1台分）で組む場合、5年後が3.2TBまでなら4TB×2台、6.4TBまでなら8TB×2台が目安です。6.4TBを超えるなら12TB以上か台数を増やします。3台以上の RAIDZ1 や Unraid は、上の表のように使える容量が変わります。計算の考え方は [4TBと8TBのどっちを買うか](/articles/nas-hdd-4tb-8tb-docchi/) で説明しています。

<!-- PRODUCTS -->

HDDの機種ごとの違いは [NAS用HDDの比較（WD Red・IronWolf）](/articles/nas-hdd-comparison-wd-red-ironwolf/) にまとめています。

<!-- AD -->

<h2 id="proxmox">Proxmox VEを選ぶ人へ</h2>

Proxmox VEが向くのは、**ミニPC1台で、仮想マシンやコンテナをいくつも動かしたい人**です。ファイルを共有したいだけなら、TrueNASか市販のNASのほうが早く使い始められます。

### 選ぶ前に確かめること

- **CPUの仮想化支援**：Intel VTかAMD-Vが必要です。BIOSで無効になっていると仮想マシンが動かないので、最初に確認します
- **メモリ**：OSに2GB、ZFSを使うなら使う容量1TBごとに約1GB、そこに仮想マシンの分を足します（上の計算例）。Intel N100・N150 のミニPCは、Intelの公式の仕様でメモリが最大16GBなので、あとから増やせません（機種ごとの上限は [ミニPCの比較のメモリとSSDの節](/articles/mini-pc-osusume-2026/)）
- **仮想マシンかコンテナ（LXC）か**：Proxmox VEのコンテナ（LXC）は、ホストのLinuxのカーネルを使うので、中で動かせるのはLinuxだけです（[公式ドキュメント](https://pve.proxmox.com/pve-docs/chapter-pct.html)、英語）。WindowsやHome Assistant OSのように、OSごと動かす物は仮想マシンにします
- **Docker**：Proxmox VEの[公式ドキュメント](https://pve.proxmox.com/pve-docs/chapter-pct.html)（英語）は、隔離を重視するなら、アプリのコンテナは仮想マシンの中で動かすのを勧めています。Proxmox上で直接アプリのコンテナを動かす機能は、2026年12月24日の時点で技術プレビューです
- **データの置き場所**：ミニPCの多くは、3.5インチHDDを本体に入れられません。写真などの大事なデータは、NASなど別の機器に置き、Proxmox VEからはバックアップ先として使うのが分かりやすい構成です

### 入れたあとに済ませること

インストールの手順は、[Proxmox VEの公式ドキュメント](https://pve.proxmox.com/pve-docs/)（英語）に沿って進めてください。入れたあと、次の4つは最初に済ませておくと困りません。

1. **更新の取り先を決める**：保守契約がないなら、enterpriseのリポジトリを止めて、無料のno-subscriptionリポジトリを足します。書き方は版で違うので、公式の「Package Repositories」を見てください。無料のリポジトリは、公式には本番向けではありません
2. **バックアップの保存先を足す**：最初はミニPCの中のディスクにしか保存先がなく、本体が壊れると一緒に失われます。NASや外付けディスクを足してください。世代を長く残すなら [Proxmox Backup Serverの構築](/articles/proxmox-backup-server-home-setup/) があります
3. **定期バックアップを組み、一度は戻してみる**：取れていても、戻せなければ意味がありません
4. **停電のあとに自動で起動させる**：BIOSで電源が戻ったら起動する設定にし、仮想マシンにも「起動時に開始」を入れます

### Proxmox VEの中でTrueNASを動かすなら

1台でNASと仮想マシンを両方やりたい場合、Proxmox VEの中にTrueNASを仮想マシンとして入れる方法があります。ただしTrueNASは、[公式のブログ](https://www.truenas.com/blog/yes-you-can-virtualize-freenas/)（英語）で、大事なデータを置くなら**ディスクをまとめる HBA（拡張カード）を丸ごと VM に渡す方法だけ**を勧めています。ディスクを1台ずつ割り当てる方法や仮想ディスクは避けてください。HBAを渡すにはCPUとマザーボードのVT-d/AMD-Viが必要で、HBAを挿すPCIeの差し込み口も要ります。差し込み口のないミニPCでは、この方法はとれません。

ミニPCの機種選びは [自宅サーバー向けミニPCおすすめ比較](/articles/mini-pc-osusume-2026/) を、新品より安く始めたい場合は [中古法人ミニPCの選び方](/articles/used-business-mini-pc-home-server-guide/) をご覧ください。

## つまずきポイント

- **データの入ったHDDをUnraidのアレイに足す**：パリティで守っているアレイに足したディスクは消去されます。先に中身を移してください
- **ZFSで作ったあとに守りの強さを変えようとする**：RAIDZは1本ずつ足して広げられますが、RAIDZ1をRAIDZ2にするような変更は、公式の手順には見当たりません。最初に何台まで壊れてよいかを決めてから作ります
- **Unraidの起動用USBの控えを取らない**：USBが壊れてもライセンスは買い直さずに済み、新しいUSBへ移せます（公式FAQ）。ただし自動で移せるのは12か月に1回です。設定の控えは取っておいてください
- **ProxmoxでHBAを渡せない**：BIOSでVT-d/AMD-Viが無効になっていることがあります。まずここを確かめます
- **RAIDやパリティをバックアップの代わりにする**：どれも、ディスクの故障に備えるものです。間違えて消したファイルや、落雷・盗難からは守れません。別の場所に控えを置く方法は [NASバックアップの3-2-1ルール](/articles/nas-backup-3-2-1-rule-guide/) にまとめています

## どれも選ばなくてよいケース

- **市販のNASで足りている人**：SynologyやQNAPのNASは、メーカーのサポートがあります。乗り換える理由がなければ、そのまま使うほうが手間は少なくなります。比べたい場合は [家庭用NASの比較](/articles/home-nas-comparison-2026-synology-qnap-diy/) をご覧ください
- **ファイル共有だけしたい人がProxmox VEを選ぶ**：仮想マシンを使わないなら、設定の手間に見合いません。Dockerのアプリだけを動かすなら、Proxmox VEを入れずに、ふつうのLinuxにDockerを入れる形でも足ります
- **故障したときに自分で戻す自信がない人**：まずは大事でないデータで試し、ディスクを1本外して戻す練習をしてから、本番のデータを入れてください

## FAQ

**Q. TrueNASとUnraid、初めてならどちらがよいですか？**
A. 手持ちのHDDで決めてください。容量のばらばらなHDDを使いたいならUnraid、同じ容量のHDDを2台以上そろえられるならTrueNASです。お金をかけたくないならTrueNASです。

**Q. Proxmoxの上でTrueNASやUnraidを仮想化して動かせる？**
A. 技術的には可能ですが、大事なデータを置くなら、TrueNAS は**ディスクをまとめる HBA（拡張カード）を丸ごと VM に渡す方法だけ**を勧めています。ディスクを1台ずつ割り当てる方法や仮想ディスクは避けてください。BIOS の設定（VT-d/AMD-Vi）と HBA の用意が要ります。

**Q. ZFSでないとデータは守れませんか？**
A. そうとは限りません。Unraidのパリティも、ディスク1台の故障に備えられます。どちらを選んでも、別の場所への控え（バックアップ）を持つことのほうが大事です。

**Q. Unraidの延長費用を払わないとどうなりますか？**
A. 公式FAQでは、ライセンスは残り、その時点の版を使い続けられます。新しい機能の更新や大きな版の更新は受け取れません。使っている版のサポートが終わると、安全のための修正も届かなくなります。

**Q. ミニPCにTrueNASを入れられますか？**
A. 入れられますが、公式の最低要件では、起動用のSSDとは別に、保存用に同じ容量のディスクが2台要ります。3.5インチHDDが入らない機種が多いので、ディスクのつなぎ方を先に決めてください。

## まとめ

- **同じ容量のHDDを2台以上**用意できて、ファイルを守るのが目的なら**TrueNAS**（無料。メモリ8GB以上）
- **容量のばらばらなHDD**を使い切りたいなら**Unraid**（$49〜$249。Unleashed なら5年以上、Starter なら7年以上更新するなら Lifetime が安い）。足すディスクは消去される
- **ミニPC**で仮想マシンやDockerを動かしたいなら**Proxmox VE**（無料。OSに2GB＋仮想マシンの分）
- 1台でNASも兼ねるなら、TrueNASにはHBAを丸ごと渡す。HBA を挿せないミニPCでは、この方法はとれない
- ライセンス料より、HDDの代金と電気代のほうが大きい

---

※Unraidの価格は2026年12月24日に [account.unraid.net](https://account.unraid.net/buy) で確認した米ドル価格で、円は1ドル150円の仮の換算です。HDDの価格は2026年11月28日時点のAmazon.co.jpの目安です。メモリや機材の要件は各公式ドキュメント（2026年12月24日確認）の記載で、費用と電気代は編集部による計算です。当サイトで測った値ではありません。導入前に、各公式サイトで最新の情報をご確認ください。
