import { DateTime } from "luxon";

export const APP_TIMEZONE = "Africa/Addis_Ababa";

export function getSundayKey(date: Date = new Date()) {
  return DateTime.fromJSDate(date, { zone: APP_TIMEZONE }).startOf("day").toISODate();
}

export function isSunday(date: Date = new Date()) {
  return DateTime.fromJSDate(date, { zone: APP_TIMEZONE }).weekday === 7;
}
