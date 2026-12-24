export const APP_ID = "CHIIKI-RENKEI";

export const SESSION_KEY = "RECO_SESSION";
export const PRODUCTION_TYPE = "RECO_PRODUCTION";
export const PRODUCTION = "production";
export const DEV = "dev";
export const SECRET_KEY = "RECO_SECRET";

export const ADDRESS_URL = "RECO_ADDRESS_URL";
export const PATIENT_URL = "RECO_PATIENT_URL";

export const DB_TYPE_KEY = "RECO_DB_TYPE";
export const TYPE_POSTGRES = "postgresql";
export const TYPE_SQLITE = "sqlite";
export const DB_PG_URL_KEY = "RECO_PG_URL";
export const DB_SQLITE_URL_KEY = "RECO_SQLITE_URL";
export const DB_KV_URL_KEY = "RECO_KV_URL";

export const LOG_LEVEL = "RECO_LOG_LEVEL";
export type LOG_OPE_TYPE = "warn"|"info"|"debug";

export type DbType = typeof TYPE_POSTGRES | typeof TYPE_SQLITE;