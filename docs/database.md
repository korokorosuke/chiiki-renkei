# 対応データベース
- PostgreSQL
- SQLite


# データベースの切り替え
## PostgreSQL
  1. 環境変数「RECO_DB_TYPE」に、「postgresql」を設定
  1. 環境変数「RECO_PG_URL」に、「postgresの接続文字列(postgres://user:password@hostname/dbname)」を設定
  1. 以下コマンドを実行
     ```bash
     bun ./scripts/updateSchema.ts
     bun run drizzle generate
     bun run drizzle push
     bun run build
     ```

## SQLite
  1. 環境変数「RECO_DB_TYPE」に、「sqlite」を設定
  1. 環境変数「RECO_SQLITE_URL」に、「ファイルパス(file:dbname.db」を設定
  1. 以下コマンドを実行
     ```bash
     bun ./scripts/updateSchema.ts
     bun run drizzle generate
     bun run drizzle push
     bun run build
     ```


[戻る](doc.html)