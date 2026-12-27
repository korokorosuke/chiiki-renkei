import { describe, test, expect } from "vitest"
import { ReferralToRepository } from "../infra/rdb/referraltoRepository.ts"
import { ReferralToService } from "./referraltoService.ts"
import { toReferralTo } from "../lib/types.ts"
import { appointment, appointment2, appointment3, appointment4 } from "../infra/testdata/appointment.ts"
import { insert as insertFac, del as delFac } from "../infra/testdata/facility.ts"
import { insert as insertPat, del as delPat } from "../infra/testdata/patient.ts"
import { insert as insertDept, del as delDept } from "../infra/testdata/dept.ts"
import { insert as insertDr, del as delDr } from "../infra/testdata/dr.ts"
import { insert as insertUser, del as delUser } from "../infra/testdata/user.ts"
import { BASE } from "../infra/testdata/settings.ts"
import { Db } from "../infra/rdb/db.ts"
import { FacilityRepository } from "../infra/rdb/facilityRepository.ts"
import { PatientRepository } from "../infra/rdb/patientRepository.ts"
import { DepartmentRepository } from "../infra/rdb/departmentRepository.ts"
import { DrRepository } from "../infra/rdb/drRepository.ts"
import { UserRepository } from "../infra/rdb/userRepository.ts"
import { compare } from "../infra/testdata/util.ts"

const referralto = toReferralTo(appointment);
const referralto2 = toReferralTo(appointment2);
const referralto3 = toReferralTo(appointment3);
const referralto4 = toReferralTo(appointment4);

Db.test = true;

describe("referralto service", () => {
    test("prepare", async () => {
        const repoFac = new FacilityRepository(BASE);
        const repoPat = new PatientRepository(BASE);
        const repoDept = new DepartmentRepository(BASE);
        const repoDr = new DrRepository(BASE);
        const repoUser = new UserRepository(BASE);
        await insertFac(repoFac);
        await insertPat(repoPat);
        await insertDept(repoDept);
        await insertDr(repoDr);
        await insertUser(repoUser);
    });

    test("insert", async () => {
        const repo = new ReferralToRepository(BASE);
        const service = new ReferralToService(repo);
        referralto.id = "";
        referralto2.id = "";
        let res = await service.insert(referralto);
        expect(res.ok).toBe(true);
        let list = await service.getListByDate("2024-06-01", "");
        if(!list[0].id){
            expect.fail("id is not set");
        }
        referralto3.id = list[0].id;
        res = await service.insert(referralto2);
        expect(res.ok).toBe(true);
        list = await service.getListByDate("2024-06-01", "");
        for(const r of list){
            if(r.id !== referralto3.id){
                referralto4.id = r.id;
                break;
            }
        }
    });

    test("update", async () => {
        const repo = new ReferralToRepository(BASE);
        const service = new ReferralToService(repo);
        let res = await service.update(referralto3);
        expect(res.ok).toBe(true);
        res = await service.update(referralto4);
        expect(res.ok).toBe(true);
    });

    test("read", async () => {
        const repo = new ReferralToRepository(BASE);
        const service = new ReferralToService(repo);
        let res = await service.get(referralto3.id);
        compare(referralto3, res);
        res = await service.get(referralto4.id);
        compare(referralto4, res);
    });

    test("list", async () => {
        const repo = new ReferralToRepository(BASE);
        const service = new ReferralToService(repo);
        let res = await service.getListByDate("2024-06-07", "2024-06-07");
        if(res.length === 1){
            compare(referralto3, res[0]);
        }else{
            console.log(res[0]);
            console.log(res[1]);
            console.log(`list1: ${res.length}`)
            expect.fail();
        }
        res = await service.getListByDate("2024-06-01", "");
        if(res.length === 2){
            for (const r of res) {
                if (referralto3.id === r.id) {
                    compare(referralto3, r);
                } else if (referralto4.id === r.id) {
                    compare(referralto4, r);
                } else {
                    expect.fail();
                }
            }
        }else{
            console.log(`list2: ${res.length}`)
            expect.fail();
        }
    });

    test("patient", async () => {
        const repo = new ReferralToRepository(BASE);
        const service = new ReferralToService(repo);
        const res = await service.getListByPatient(referralto3.patient.id);
        if(res.length === 1){
            compare(referralto3, res[0]);
        }else{
            console.log(`list1: ${res.length}`)
            expect.fail();
        }
    });

    test("delete", async () => {
        const repo = new ReferralToRepository(BASE);
        const service = new ReferralToService(repo);
        await service.delete(referralto3);
        let res = await service.get(referralto3.id);
        expect(res).toBeUndefined();
        await service.delete(referralto2);
        res = await service.get(referralto2.id);
        expect(res).toBeUndefined();
    });

    test("cleanUp", async () => {
        const repoFac = new FacilityRepository(BASE);
        const repoPat = new PatientRepository(BASE);
        const repoDept = new DepartmentRepository(BASE);
        const repoDr = new DrRepository(BASE);
        const repoUser = new UserRepository(BASE);
        await delFac(repoFac);
        await delPat(repoPat);
        await delDept(repoDept);
        await delDr(repoDr);
        await delUser(repoUser);
    });
});