import { defineConfig } from "drizzle-kit"
import { TYPE_POSTGRES, TYPE_SQLITE, type DbType } from "./src/server/settings.ts";

const DB_TYPE: DbType = process.env.RECO_DB_TYPE as DbType;

if(!DB_TYPE) {
  throw new Error("env:RECO_DB_TYPE is not set");
}

let key = "";
let schema = "";
if(DB_TYPE === TYPE_POSTGRES) {
  key = process.env.RECO_PG_URL ?? "";
  schema = "./src/server/db/schemaPostgres.ts";
}else if(DB_TYPE === TYPE_SQLITE) {
  key = process.env.RECO_SQLITE_URL ?? "";
  schema = "./src/server/db/schemaSQLite.ts";
}
if (!key) {
  throw new Error("env:RECO_(PG|SQLITE)_URL is not set");
}
const DB_URL = key;
const DB_SCHEMA = schema;

console.log(`DB: ${DB_TYPE}`);
console.log(`URL: ${DB_URL}`)
console.log(`SCHEMA: ${DB_SCHEMA}`)

export default defineConfig({
  dialect: DB_TYPE,
  out: "./drizzle",
  schema: DB_SCHEMA,
  dbCredentials: {
    url: DB_URL// + "test"
  },
});