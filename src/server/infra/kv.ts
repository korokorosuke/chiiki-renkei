import { type Kv as DenoKv, openKv } from "@deno/kv"
import type { Database } from "./database.ts"
import { PRODUCTION_TYPE, DEV, DB_KV_URL_KEY } from "../settings.ts"


export class Kv implements Database{
    private kv?: DenoKv

    static test = false

    async open(): Promise<DenoKv> {
        if(Kv.test){
            return this.openTest();
        }

        const path = Deno.env.get(DB_KV_URL_KEY)
        const dev = Deno.env.get(PRODUCTION_TYPE)
        if(dev === DEV){
          return this.openDev(path);
        }

        if(path && path !== ""){
          this.kv = await openKv(path);
        }else{
          this.kv = await openKv();
        }
        return this.kv;
    }

    async openDev(path: string|undefined): Promise<DenoKv> {
      if(path && path !== ""){
        this.kv = await openKv("zdev_" + path);
      }else{
        this.kv = await openKv("zdev_reco.db");
      }
      return this.kv;
    }

    async openTest(): Promise<DenoKv> {
        this.kv = await openKv("test.db");
        return this.kv;
    }

    async openMemory(): Promise<DenoKv> {
        this.kv = await openKv(":memory:");
        return this.kv;
    }

    close(): void {
        this.kv?.close();
    }

    get(): DenoKv| undefined {
        return this.kv;
    }
}