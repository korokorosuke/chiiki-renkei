import { defineConfig } from "drizzle-kit"

export type DbType = "postgresql" | "sqlite";
const DB_TYPE: DbType = process.env.RECO_DB_TYPE as DbType;

if(!DB_TYPE) {
  throw new Error("DB_TYPE is not set");
}

let key = "";
if(DB_TYPE === "postgresql") {
  key = process.env.RECO_PG_URL ?? "";
}else if(DB_TYPE === "sqlite") {
  key = process.env.RECO_SQLITE_URL ?? "";
}
export const DB_URL = key;

export default defineConfig({
  dialect: DB_TYPE,
  out: "./drizzle",
  schema: "./src/server/db/schema.ts",
  dbCredentials: {
    url: DB_URL// + "test"
  },
});