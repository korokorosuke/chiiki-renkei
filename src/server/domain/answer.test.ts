import { describe, test, expect } from "vitest"
import { AnswerRepository } from "../infra/rdb/answerRepository.ts"
import { AnswerPasswordRepository } from "../infra/rdb/answerPasswordRepository.ts"
import { AnswerService } from "./answerService.ts"
import { AppointmentRepository } from "../infra/rdb/appointmentRepository.ts"
import { answer, answer2, answer3, answer4 } from "../infra/testdata/answer.ts"
import { appointment, appointment6 } from "../infra/testdata/appointment.ts"
import { BASE } from "../infra/testdata/settings.ts"
import { Db } from "../infra/rdb/db.ts"
import { compare } from "../infra/testdata/util.ts"
import { PatientRepository } from "../infra/rdb/patientRepository.ts"
import { QuestionnaireRepository } from "../infra/rdb/questionnaireRepository.ts"

Db.test = true;

describe("answer service", () => {
    test("prepare", async()=>{
        const repo = new AppointmentRepository(BASE);
        let res = await repo.insert(appointment);
        expect(res).toBe(true);
        res = await repo.insert(appointment6);
        expect(res).toBe(true);
        const repoPat = new PatientRepository(BASE);
        const repoQ = new QuestionnaireRepository(BASE);
        await repoPat.insert(appointment.patient);
        await repoPat.insert(appointment6.patient);
        await repoQ.insert(answer.questionnaire);
        await repoQ.insert(answer2.questionnaire);
    });

    test("insert", async()=>{
        const repo = new AnswerRepository(BASE);
        const service = new AnswerService(repo, new AnswerPasswordRepository(BASE));
        answer.id = "";
        answer2.id = "";
        answer4.id = "";
        let res = await service.insert(answer);
        expect(res.ok).toBe(true);
        const list = await service.getList(answer.appointmentId);
        if(!list[0].id){
            expect.fail("id is not set");
        }
        answer3.id = list[0].id;
        res = await service.insert(answer2);
        expect(res.ok).toBe(true);
        for(const a of list){
            if(a.id !== answer3.id){
                answer2.id = a.id;
            }
        }
        res = await service.insert(answer4);
        expect(res.ok).toBe(true);
        for(const a of list){
            if(a.id !== answer3.id && a.id !== answer2.id){
                answer4.id = a.id;
            }
        }
    });

    test("update", async () => {
        const repo = new AnswerRepository(BASE);
        const service = new AnswerService(repo, new AnswerPasswordRepository(BASE));
        const res = await service.update(answer3);
        expect(res.ok).toBe(true);
    });

    test("read", async () => {
        const repo = new AnswerRepository(BASE);
        const service = new AnswerService(repo, new AnswerPasswordRepository(BASE));
        let res = await service.get(answer.id);
        compare(answer3, res);
        res = await service.get(answer2.id);
        compare(answer2, res);
    });

    test("list", async () => {
        const repo = new AnswerRepository(BASE);
        const service = new AnswerService(repo, new AnswerPasswordRepository(BASE));
        const res = await service.getList(answer.appointmentId);
        expect(res.length).toBe(2);
    });

    test("delete", async () => {
        const repo = new AnswerRepository(BASE);
        const service = new AnswerService(repo, new AnswerPasswordRepository(BASE));
        await service.delete(answer);
        let res = await service.get(answer.id);
        expect(res).toBeUndefined();
        await service.delete(answer2);
        res = await service.get(answer2.id);
        expect(res).toBeUndefined();
        await service.delete(answer4);
        res = await service.get(answer4.id);
        expect(res).toBeUndefined();
        let list = await service.getListByPatient(appointment.patient.id);
        expect(list.length).toBe(0);
        list = await service.getListByPatient(appointment6.patient.id);
        expect(list.length).toBe(0);
    });

    test("cleanUp", async()=>{
        const apprepo = new AppointmentRepository(BASE);
        await apprepo.delete(appointment);
        await apprepo.delete(appointment6);
        const repoPat = new PatientRepository(BASE);
        const repoQ = new QuestionnaireRepository(BASE);
        await repoPat.delete(appointment.patient);
        await repoPat.delete(appointment6.patient);
        await repoQ.delete(answer.questionnaire);
        await repoQ.delete(answer2.questionnaire);
    });
});