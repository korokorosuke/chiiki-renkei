import { describe, test, expect } from "vitest"
import { AppointmentRepository } from "../infra/rdb/appointmentRepository.ts"
import { AnswerRepository } from "../infra/rdb/answerRepository.ts"
import { AnswerPasswordRepository } from "../infra/rdb/answerPasswordRepository.ts"
import { AnswerService } from "../domain/answerService.ts"
import { AnswerRegistration } from "./answerRegistration.ts"
import { QuestionnaireService } from "../domain/questionnaireService.ts"
import { QuestionnaireRepository } from "../infra/rdb/questionnaireRepository.ts"
import { questionnaire3, questionnaire4, questionnaire5 } from "../infra/testdata/questionnaire.ts"
import { appointment, appointment6 } from "../infra/testdata/appointment.ts"
import { PatientRepository } from "../infra/rdb/patientRepository.ts"
import { BASE } from "../infra/testdata/settings.ts"
import { Db } from "../infra/rdb/db.ts"

Db.test = true;

describe("answer registration", () => {
    test("prepare", async () => {
        const apprepo = new AppointmentRepository(BASE);
        let res = await apprepo.insert(appointment);
        expect(res).toBe(true);
        res = await apprepo.insert(appointment6);
        expect(res).toBe(true);
        const qrepo = new QuestionnaireRepository(BASE);
        res = await qrepo.insert(questionnaire3);
        expect(res).toBe(true);
        res = await qrepo.insert(questionnaire4);
        expect(res).toBe(true);
        res = await qrepo.insert(questionnaire5);
        expect(res).toBe(true);
        const repoPat = new PatientRepository(BASE);
        await repoPat.insert(appointment.patient);
        await repoPat.insert(appointment6.patient);
    });

    test("insert", async()=>{
        const repo = new AnswerRepository(BASE);
        const service = new AnswerService(repo,
            new AnswerPasswordRepository(BASE));
        const reg = new AnswerRegistration(service,
                new QuestionnaireService(new QuestionnaireRepository(BASE)));
        const res = await reg.insert(appointment);
        expect(res.ok).toBe(true);

        const list = await service.getList(appointment.id);
        if(list.length !== 2){
            expect.fail("no data");
        }
        for(const ans of list){
            if(ans.questionnaire.id !== questionnaire3.id &&
                    ans.questionnaire.id !== questionnaire4.id){
                expect.fail();
            }else{
                expect(appointment.date).toBe(ans.appointmentDate);
            }
        }
        list[0].inputDate = "2024-06-07T12:00:00Z";
        await repo.update(list[0]);
    });

    test("update", async () => {
        const repo = new AnswerRepository(BASE);
        const service = new AnswerService(repo,
            new AnswerPasswordRepository(BASE));
        const reg = new AnswerRegistration(service,
                new QuestionnaireService(new QuestionnaireRepository(BASE)));
        appointment.department = {id: "02", name: "内科"};
        const apprepo = new AppointmentRepository(BASE);
        await apprepo.update(appointment);
        const res = await reg.update(appointment);
        expect(res.ok).toBe(true);

        const list = await service.getList(appointment.id);
        if(list.length !== 2){
            expect.fail("wrong data length");
        }
        for(const ans of list){
            if(!ans.inputDate){
                if(ans.questionnaire.id !== questionnaire5.id){
                    expect.fail("wrong questionnaire");
                }
            }
        }
    });

    test("delete", async () => {
        const qrepo = new QuestionnaireRepository(BASE);
        const qservice = new QuestionnaireService(qrepo);
        const repo = new AnswerRepository(BASE);
        const service = new AnswerService(repo,
            new AnswerPasswordRepository(BASE));
        const reg = new AnswerRegistration(service, qservice);
        await reg.delete(appointment);
        const list = await service.getList(appointment.id);
        for(const ans of list){
            await repo.delete(ans);
        }
        const qlist = await qservice.getList();
        for(const q of qlist){
            await qrepo.delete(q);
        }
    });

    test("cleanUp", async () => {
        const apprepo = new AppointmentRepository(BASE);
        await apprepo.delete(appointment);
        await apprepo.delete(appointment6);
        const repoPat = new PatientRepository(BASE);
        await repoPat.delete(appointment.patient);
        await repoPat.delete(appointment6.patient);
    });
});