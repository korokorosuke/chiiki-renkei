import { log } from "../../db/schemaSQLite.ts"

export const activity = {
  dateString: (record) => record.date,
  toDateString: (record) => record.toDate,
  updatedAtString: (record) => record.updatedAt,
};

export const answer = {
  inputDateString: (record) => record.inputDate,
};

export const appointment = {
  updatedAtString: (record) => record.updatedAt,
};

export const facility = {
  createdAtString: (record) => record.createdAt,
  updatedAtString: (record) => record.updatedAt,
};

export const inquiry = {
  datetimeString: (record) => record.datetime,
};

export const referralTo = {
  updatedAtString: (record) => record.updatedAt,
};

export const reply = {
  updatedAtString: (record) => record.updatedAt,
};

export const staff = {
  updatedAtString: (record) => record.updatedAt,
};

export const webAppointment = {
  createdAtString: (record) => record.createdAt,
  updatedAtString: (record) => record.updatedAt,
};

export const logDatetime = log.datetime;