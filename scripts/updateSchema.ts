import { readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { TYPE_POSTGRES } from "../src/server/settings.ts";

const PATH_SCHEMA = "../src/server/db/schema.ts";
const PATH_DB = "../src/server/infra/rdb/db.ts";
const COMMON = "activity, answer, appointment, inquiry, facility, referralTo, reply, staff, webAppointment, logDatetime";
const POSTGRES_DB = 'export { Db } from "../postgres/db.ts"';
const POSTGRES_DB2 = `export { ${COMMON} } from "../postgres/data.ts"`
const SQLITE_DB = 'export { Db } from "../sqlite/db.ts"';
const SQLITE_DB2 = `export { ${COMMON} } from "../sqlite/data.ts"`
const SQLITE = "schemaSQLite.ts";
const POSTGRES = "schemaPostgres.ts";
const RE = /schema(.+).ts/i;

try {

  let content = await readFile(join(import.meta.dirname, PATH_SCHEMA), "utf8");
  const type = process.env.RECO_DB_TYPE;
  console.log(type);
  if (type === TYPE_POSTGRES) {
    await writeFile(join(import.meta.dirname, PATH_DB), `${POSTGRES_DB}\n${POSTGRES_DB2}`, "utf8");
    content = content.replace(RE, POSTGRES);
  } else {
    await writeFile(join(import.meta.dirname, PATH_DB), `${SQLITE_DB}\n${SQLITE_DB2}`, "utf8");
    content = content.replace(RE, SQLITE);
  }
  await writeFile(PATH_SCHEMA, content, "utf8");
} catch (err) {
  console.error("エラー:", err);
}