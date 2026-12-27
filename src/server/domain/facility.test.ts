import { describe, test, expect } from "vitest"
import { FacilityRepository } from "../infra/rdb/facilityRepository.ts"
import { FacilityService } from "./facilityService.ts"
import { facility, facility2, facility3 } from "../infra/testdata/facility.ts"
import { BASE } from "../infra/testdata/settings.ts"
import { Db } from "../infra/rdb/db.ts"
import { compare } from "../infra/testdata/util.ts"

Db.test = true;

describe("facilit servicey", () => {
    test("insert", async () => {
        const repo = new FacilityRepository(BASE);
        const service = new FacilityService(repo);
        let res = await service.insert(facility);
        expect(res.ok).toBe(true);
        res = await service.insert(facility2);
        expect(res.ok).toBe(true);
    });

    test("update", async () => {
        const repo = new FacilityRepository(BASE);
        const service = new FacilityService(repo);
        const res = await service.update(facility3);
        expect(res.ok).toBe(true);
    });

    test("read", async () => {
        const repo = new FacilityRepository(BASE);
        const service = new FacilityService(repo);
        let res = await service.get(facility.id);
        compare(facility3, res);
        res = await service.get(facility2.id);
        compare(facility2, res);
    });

    test("list", async () => {
        const repo = new FacilityRepository(BASE);
        const service = new FacilityService(repo);
        let res = await service.getList({name: "たこやき"});
        if(res.length === 1){
            compare(facility3, res[0]);
        }else{
            console.log(`list1: ${res.length}`)
            expect.fail();
        }
        res = await service.getList({name: "病院"});
        if(res.length === 2){
              for (const r of res) {
                if (facility3.id === r.id) {
                    compare(facility3, r);
                } else if (facility2.id === r.id) {
                    compare(facility2, r);
                } else {
                    expect.fail();
                }
            }
        }else{
            console.log(`list2: ${res.length}`)
            expect.fail();
        }
    });

    test("delete", async () => {
        const repo = new FacilityRepository(BASE);
        const service = new FacilityService(repo);
        await service.delete(facility);
        let res = await service.get(facility.id);
        expect(res).toBeUndefined();
        await service.delete(facility2);
        res = await service.get(facility2.id);
        expect(res).toBeUndefined();
    });
});