import { describe, test, expect } from "vitest"
import { AppointmentRepository } from "../infra/rdb/appointmentRepository.ts"
import { ReplyRepository } from "../infra/rdb/replyRepository.ts"
import { ReplyService, ReplyListService } from "./replyService.ts"
import { referral, referral2, referral3, reply, reply2, reply3, reply4 } from
    "../infra/testdata/reply.ts"
import { patient } from "../infra/testdata/patient.ts"
import { BASE } from "../infra/testdata/settings.ts"
import { Db } from "../infra/rdb/db.ts"
import { insert as insertFac, del as delFac } from "../infra/testdata/facility.ts"
import { insert as insertPat, del as delPat } from "../infra/testdata/patient.ts"
import { insert as insertDept, del as delDept } from "../infra/testdata/dept.ts"
import { insert as insertDr, del as delDr } from "../infra/testdata/dr.ts"
import { insert as insertUser, del as delUser } from "../infra/testdata/user.ts"
import { insert as insertCls, del as delCls } from "../infra/testdata/classification.ts"
import { FacilityRepository } from "../infra/rdb/facilityRepository.ts"
import { PatientRepository } from "../infra/rdb/patientRepository.ts"
import { DepartmentRepository } from "../infra/rdb/departmentRepository.ts"
import { DrRepository } from "../infra/rdb/drRepository.ts"
import { UserRepository } from "../infra/rdb/userRepository.ts"
import { ClassificationRepository } from "../infra/rdb/classificationRepository.ts"
import { compare } from "../infra/testdata/util.ts"

Db.test = true;

describe("reply service", () => {
    test("prepare", async () => {
        const repoFac = new FacilityRepository(BASE);
        const repoPat = new PatientRepository(BASE);
        const repoDept = new DepartmentRepository(BASE);
        const repoDr = new DrRepository(BASE);
        const repoUser = new UserRepository(BASE);
        const repoCls = new ClassificationRepository(BASE);
        await insertFac(repoFac);
        await insertPat(repoPat);
        await insertDept(repoDept);
        await insertDr(repoDr);
        await insertUser(repoUser);
        await insertCls(repoCls);
    });

    test("insert", async () => {
        const repo = new AppointmentRepository(BASE);
        let res1 = await repo.insert(referral);
        expect(res1).toBe(true);
        res1 = await repo.insert(referral2);
        expect(res1).toBe(true);
        res1 = await repo.insert(referral3);
        expect(res1).toBe(true);
        const rerepo = new ReplyRepository(BASE);
        const service = new ReplyService(rerepo);
        let res = await service.insert(reply);
        expect(res.ok).toBe(true);
        if(res.ok && res.data){
          reply.id = res.data;
        }else{
          expect.fail();
        }
        res = await service.insert(reply2);
        expect(res.ok).toBe(true);
        if(res.ok && res.data){
          reply2.id = res.data;
        }else{
          expect.fail();
        }
        res = await service.insert(reply3);
        expect(res.ok).toBe(true);
        if(res.ok && res.data){
          reply3.id = res.data;
          reply4.id = res.data;
        }else{
          expect.fail();
        }
    });

    test("update", async () => {
        const repo = new ReplyRepository(BASE);
        const service = new ReplyService(repo);
        const res = await service.update(reply4);
        expect(res.ok).toBe(true);
    });

    test("read", async () => {
        const rerepo = new ReplyRepository(BASE);
        const service = new ReplyListService(rerepo);
        let res = await service.get(reply.id);
        if(res && res.replies && res.replies.length > 0){
            compare(reply, res.replies[0]);
        }else{
            expect.fail();
        }
        res = await service.get(reply2.id);
        if(res && res.replies && res.replies.length > 0){
            compare(reply2, res.replies[0]);
        }else{
            expect.fail();
        }
        res = await service.get(reply4.id);
        if(res && res.replies && res.replies.length > 0){
            compare(reply4, res.replies[0]);
        }else{
            expect.fail();
        }
    });

    test("list", async () => {
        const rerepo = new ReplyRepository(BASE);
        const service = new ReplyListService(rerepo);
        let res = await service.getListByDate("2024-06-07", "2024-06-15");
        if(res.length === 3){
            for(const ref of res){
                let exist = false;
                for(const rep of ref.replies){
                    if(rep.id === reply.id){
                        compare(reply, rep);
                    }else if(rep.id === reply2.id){
                        compare(reply2, rep);
                    }else if(rep.id === reply4.id){
                        compare(reply4, rep);
                    }else{
                        expect.fail();
                    }
                    exist = true;
                }
                if(!exist){
                  expect(ref.id).toBe(referral3.id);
                }
            }
        }else{
            for(const rep of res){
                console.log(rep);
            }
            console.log(`list1: ${res.length}`)
            expect.fail();
        }
        res = await service.getListByDate("2024-06-08", "2024-06-14");
        if(res.length === 2){
            for(const ref of res){
                let exist = false;
                for(const rep of ref.replies){
                    if(rep.id === reply2.id){
                        compare(reply2, rep);
                    }
                    exist = true;
                }
                if(!exist){
                  expect(ref.id).toBe(referral3.id);
                }
            }
        }else{
            for(const rep of res){
                console.log(rep);
            }
            console.log(`list2: ${res.length}`)
            expect.fail();
        }
    });

    test("patient", async () => {
        const rerepo = new ReplyRepository(BASE);
        const service = new ReplyListService(rerepo);
        const res = await service.getListByPatient(patient.id);
        if(res.length === 2){
            for(const ref of res){
                let exist = false;
                for(const rep of ref.replies){
                    if(rep.id === reply.id){
                        compare(reply, rep);
                    }else if(rep.id === reply4.id){
                        compare(reply4, rep);
                    }else{
                        expect.fail();
                    }
                    exist = true;
                }
                if(!exist){
                    expect(ref.id).toBe(referral3.id);
                }
            }
        }else{
            for(const rep of res){
                console.log(rep);
            }
            console.log(`list1: ${res.length}`)
            expect.fail();
        }
    });

    test("delete", async () => {
        const repo = new AppointmentRepository(BASE);
        await repo.delete(referral);
        let res = await repo.read(referral.id);
        expect(res).toBeUndefined();
        await repo.delete(referral3);
        res = await repo.read(referral3.id);
        expect(res).toBeUndefined();
        await repo.delete(referral2);
        res = await repo.read(referral2.id);
        expect(res).toBeUndefined();
        const rerepo = new ReplyRepository(BASE);
        const service = new ReplyService(rerepo);
        await service.delete(reply);
        let res2 = await rerepo.read(reply.id);
        expect(res2).toBeUndefined();
        await service.delete(reply2);
        res2 = await rerepo.read(reply2.id);
        expect(res2).toBeUndefined();
        await service.delete(reply4);
        res2 = await rerepo.read(reply4.id);
        expect(res2).toBeUndefined();
    });

    test("cleanUp", async () => {
        const repoFac = new FacilityRepository(BASE);
        const repoPat = new PatientRepository(BASE);
        const repoDept = new DepartmentRepository(BASE);
        const repoDr = new DrRepository(BASE);
        const repoUser = new UserRepository(BASE);
        const repoCls = new ClassificationRepository(BASE);
        await delFac(repoFac);
        await delPat(repoPat);
        await delDept(repoDept);
        await delDr(repoDr);
        await delUser(repoUser);
        await delCls(repoCls);
    });
});