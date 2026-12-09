import { type Kv as DenoKv, openKv } from "@deno/kv"
import type { Database } from "./database.ts"
import { DEV } from "../settings.ts"


export class Kv implements Database{
    private kv?: DenoKv

    static test = false

    async open(): Promise<DenoKv> {
        if(Kv.test){
            return this.openTest();
        }

        const path = process.env.RECO_KV_URL;
        const dev = process.env.RECO_PRODUCTION_TYPE;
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