import type { Database } from "../database.ts"
import { drizzle } from "drizzle-orm/libsql"
import { createClient, type Client } from "@libsql/client"
import { relations } from "../../db/relations.ts"

export class Db implements Database{
  static test = false
  private client: Client|undefined

  open(options?: object) {
    let filename = process.env.RECO_SQLITE_URL;
    if(!filename){
      return Promise.reject(new Error("DB_URL is not set"));
    }
    if(Db.test){
      filename = "file:test.db";
    }
    if (!filename.startsWith("file:")) {
      filename = `file:${filename}`;
    }
    this.client = createClient({ url: filename });
    return Promise.resolve(drizzle({...options, client: this.client, relations }));
  }

  close(): void {
    this.client?.close();
  }

  get(){
    return this.open();
  }
}