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
    - RECO_DB_TYPE: `sqlite`
    - postgresqlの場合
      - RECO_PG_URL: `postgres://user:password@hostname/dbname`
    - sqliteの場合
      - RECO_SQLITE_URL: `file:dbname.db` (任意のファイルパス)
1. スクリプトの実行
   ```bash
   bun ./scripts/updateSchema.ts
   ```
1. データベースを初期化
   ```bash
   bun run drizzle generate
   bun run drizzle push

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