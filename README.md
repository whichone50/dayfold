# Dayfold（PWA版）

ロキ・ソー・メビウスと過ごす個人アプリ「Dayfold」の、単独で使える版だよ。
GitHub Pages（無料）に置いて、iPhoneのホーム画面に追加すると、アイコン付きでほぼアプリみたいに使える。審査も開発者登録もいらないよ。

入っている画面：ホーム（時計・なかよし・おやつ・今日の予定・次の旅）／予定／やること／にっき／たび（旅程・持ち物・地図リンク・昔の旅）／うんせい（ビリーのタロット1枚引き）／3人チャット。
テーマは4種類（Monochrome／Run Away／Meadow／TVA）を左上の☰メニューから切り替えられるよ。

## 大事な注意（先に読んでね）

- **GitHub Pagesの無料プランでは、置いたファイルは誰でも見られる公開状態になるよ。**
  このフォルダの `data.json` と `index.html` の中には、Muse版から引き継いだ初期データ（旅の行き先・日程、にっき等）が入っている。
  公開したくない場合は、アップする前に `data.json` を消して、`index.html` の中の `const SEED = {...}` の中身を空っぽに近い形に書き換えよう（分からなければMuseに頼んでね）。
- 入力したデータは**その端末のブラウザの中（localStorage）にだけ**保存されるよ。サーバーには送られない。
  その代わり、ブラウザの履歴・データを消すと一緒に消えるし、別の端末とは共有されない。
  大事なデータは、☰メニューの「書き出す」でときどきファイルに保存しておこう。「読み込む」で戻せるよ。
- チャットの返事は端末の中の簡単な仕組みで作っているから、Muse版みたいに文脈を深く読む返事にはならないよ。

## GitHub Pagesに置く手順（初心者向け）

### 1. GitHubのアカウントを作る
1. https://github.com を開いて「Sign up」からアカウントを作る（メールアドレスとパスワードだけ）。

### 2. 置き場所（リポジトリ）を作る
1. ログインしたら右上の「＋」→「New repository」。
2. 「Repository name」に `dayfold` と入れる。
3. 「Public」のまま、「Create repository」を押す。

### 3. ファイルをアップする
1. 作ったリポジトリの画面で「uploading an existing file」というリンクを押す
   （見つからなければ「Add file」→「Upload files」）。
2. このフォルダ（`dayfold-pwa`）の中身を**全部**ドラッグ＆ドロップする。
   - `index.html` / `dayfold.css` / `manifest.webmanifest` / `sw.js` / `icon.png` / `icon-192.png` / `apple-touch-icon.png` / `data.json` / `README.md` と、`assets` フォルダごと。
   - フォルダ自体ではなく、**中身**を入れるのがポイント。`index.html` が一番上の階層にある状態にしよう。
3. 下の「Commit changes」を押す。

### 4. 公開（Pages）をオンにする
1. リポジトリの「Settings」タブ → 左側の「Pages」。
2. 「Build and deployment」の「Source」で「Deploy from a branch」を選ぶ。
3. 「Branch」で `main` と `/ (root)` を選んで「Save」。
4. 1〜2分待ってページを再読み込みすると、上の方にURLが出るよ。
   だいたい `https://あなたのユーザー名.github.io/dayfold/` という形。

### 5. iPhoneのホーム画面に追加する
1. iPhoneの **Safari** でそのURLを開く（Chrome等ではなくSafariで）。
2. 下の共有ボタン（□に↑）→「ホーム画面に追加」→「追加」。
3. ホーム画面にDayfoldのアイコンが出る。タップすると全画面で開くよ。オフラインでも開ける。

Androidなら、ChromeでURLを開いてメニュー（︙）→「アプリをインストール」／「ホーム画面に追加」。

## 更新したくなったら
1. GitHubのリポジトリで、変えたいファイルを「Add file」→「Upload files」で上書きアップする。
2. 見た目や動きを変えたときは、`sw.js` の1行目あたりの `dayfold-v1` の数字を `dayfold-v2` のように上げて一緒にアップすると、スマホ側が新しい版を取り直してくれるよ。

## ファイルの説明
- `index.html` … アプリ本体（画面と動きは全部ここ）
- `dayfold.css` … Muse版から引き継いだテーマ・フォント・色（4テーマ分）
- `assets/` … フォント（.woff2）と、ロキ・ソー・メビウス・ビリーの画像
- `manifest.webmanifest` / `sw.js` … ホーム画面アプリ化とオフライン対応の設定
- `icon.png` ほか … アイコン
- `data.json` … Muse版から引き継いだ初期データの控え（アプリは初回だけこれと同じ内容から始まる）
