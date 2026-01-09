import dayjsImport, { Dayjs } from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import duration from "dayjs/plugin/duration";
import isBetween from "dayjs/plugin/isBetween";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import localeData from "dayjs/plugin/localeData";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import weekOfYear from "dayjs/plugin/weekOfYear";
import weekday from "dayjs/plugin/weekday";
import isDate from "lodash/isDate";

dayjsImport.extend(utc);
dayjsImport.extend(timezone);
dayjsImport.extend(duration);
dayjsImport.extend(isBetween);
dayjsImport.extend(isSameOrBefore);
dayjsImport.extend(isSameOrAfter);
dayjsImport.extend(customParseFormat);
dayjsImport.extend(weekday);
dayjsImport.extend(weekOfYear);
dayjsImport.extend(localeData);

const defaultFormat = "DD/MM/YYYY HH:mm:ss";

export const dayjs = (
  date?: dayjsImport.ConfigType,
  format?: dayjsImport.OptionType,
  strict?: boolean
) => {
  const instance = dayjsImport(date, format, strict);

  return instance.tz();
};

export const formatDate = (date: Date | string, format?: string): string => {
  if (!isDate(new Date(date))) throw new Error("Invalid date");

  return dayjs(date).format(format ?? defaultFormat);
};

export const formatDayjsDate = (date?: Dayjs, format?: string) => {
  if (!date) return "";
  if (!dayjs(date).isValid()) throw new Error("Invalid date");

  return dayjs(date).format(format ?? defaultFormat);
};
