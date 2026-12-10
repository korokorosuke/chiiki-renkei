# Getting Started
1. [Bun](https://bun.com/get)をインストール
1. ソースのダウンロード(gitがインストールされていない場合は、[こちら](https://git-scm.com/install/windows)よりダウンロード)
   ```bash
   git clone https://github.com/korokorosuke/chiiki-renkei.git
   ```
1. モジュールのダウンロード
   ```bash
   bun install
   ```
1. 環境変数を設定
    - RECO_SESSION: セッションキー (windowsは、createsecret.batで設定)
    - RECO_SECRET: シークレット (windowsは、createsecret.batで設定)
    - RECO_PRODUCTION: `production`
    - RECO_LOG_LEVEL: `info`
    - postgresqlの場合
      - RECO_DB_TYPE: `postgresql`
      - RECO_PG_URL: `postgres://user:password@hostname/dbname`
    - Deno KVの場合
      - RECO_KV_URL: `reco.db` (任意のファイルパス)
1. データベースを初期化
   ```bash
   echo -postgresqlの場合---
   bun run drizzle generate
   bun run drizzle push
   echo -------------------

   ./scripts/createdata.bat
   ```
1. アプリケーションのビルド
   ```bash
   bun run build
   ```
1. アプリケーションの実行
   ```bash
   bun run start
   ```


[戻る](doc.html)