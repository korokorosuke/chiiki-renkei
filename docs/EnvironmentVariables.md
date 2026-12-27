# 環境変数
- RECO_SESSION: セッションキー (32byteのランダム値をbase64でエンコードした文字列)
- RECO_SECRET: シークレット (32byteのランダム値をbase64でエンコードした文字列)
- RECO_PRODUCTION: 本番環境かどうか (production/dev)
- RECO_LOG_LEVEL: ログレベル (debug/info/warn/error、指定以上のものを出力※info推奨)
- RECO_DB_TYPE: データベースの種類 (postgresql/sqlite)

### データベースがpostgresqlの場合
- RECO_PG_URL: データベースの接続文字列 (postgres://user:password@hostname/dbname)

### データベースがSQLiteの場合
- RECO_SQLITE_URL: データベースのファイルパス (file:dbname.db)

### 外部連携をする場合
- RECO_ADDRESS_URL: 住所取得用URL
- RECO_PATIENT_URL: 患者情報取得用URL


[戻る](doc.html)