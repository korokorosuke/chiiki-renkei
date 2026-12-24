import { sql } from "drizzle-orm"
import { log } from "../../db/schemaPostgres.ts"

export const activity = {
  dateString: (record, { sql }) => sql<string>`to_char(${record.date}, 'YYYY-MM-DD"T"HH24:MI')`,
  toDateString: (record, { sql }) => sql<string>`to_char(${record.toDate}, 'YYYY-MM-DD"T"HH24:MI')`,
  updatedAtString: (record, { sql }) => sql<string>`to_char(${record.updatedAt}, 'YYYY-MM-DD"T"HH24:MI:SS')`,
};

export const answer = {
  inputDateString: (record, { sql }) => sql<string>`to_char(${record.inputDate}, 'YYYY-MM-DD"T"HH24:MI:SS')`,
};

export const appointment = {
  updatedAtString: (record, { sql }) => sql<string>`to_char(${record.updatedAt}, 'YYYY-MM-DD"T"HH24:MI:SS')`,
};

export const facility = {
  createdAtString: (record, { sql }) => sql<string>`to_char(${record.createdAt}, 'YYYY-MM-DD"T"HH24:MI:SS')`,
  updatedAtString: (record, { sql }) => sql<string>`to_char(${record.updatedAt}, 'YYYY-MM-DD"T"HH24:MI:SS')`,
};

export const inquiry = {
  datetimeString: (record, { sql }) => sql<string>`to_char(${record.datetime}, 'YYYY-MM-DD"T"HH24:MI')`,
};

export const referralTo = {
  updatedAtString: (record, { sql }) => sql<string>`to_char(${record.updatedAt}, 'YYYY-MM-DD"T"HH24:MI:SS')`,
};

export const reply = {
  updatedAtString: (record, { sql }) => sql<string>`to_char(${record.updatedAt}, 'YYYY-MM-DD"T"HH24:MI:SS')`,
};

export const staff = {
  updatedAtString: (record, { sql }) => sql<string>`to_char(${record.updatedAt}, 'YYYY-MM-DD"T"HH24:MI:SS')`,
};

export const webAppointment = {
  createdAtString: (record, { sql }) => sql<string>`to_char(${record.createdAt}, 'YYYY-MM-DD"T"HH24:MI:SS')`,
  updatedAtString: (record, { sql }) => sql<string>`to_char(${record.updatedAt}, 'YYYY-MM-DD"T"HH24:MI:SS')`,
};

export const logDatetime = sql<string>`to_char(${log.datetime}, 'YYYY-MM-DD"T"HH24:MI:SS')`;