import { GAPP_PUBLISH_DELAY_DAYS, GAPP_START_DATE } from "./consts";

/**
 * Get all integers from `from` to `to` inclusive
 */
export const range = (from: number, to: number) =>
  Array.from({
    length: to - from + 1,
  }).map((_, i) => i + from);

export const formatISODate = (date: Date) => {
  // using .toLocaleDateString("sv") will output the date formatted
  // as ISO 8601. thank you sweden
  return date.toLocaleDateString("sv");
};

export const formatReadableDate = (date: Date) =>
  date.toLocaleDateString("en-UK", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const startOfDate = (date: Date) => new Date(formatISODate(date));

export const canDisplayPost = (date: Date) =>
  date >= GAPP_START_DATE &&
  (+new Date() - +date) / (24 * 60 * 60 * 1000) > GAPP_PUBLISH_DELAY_DAYS;

export const rot13 = (text: string) => {
  const UPPER_A_CHAR_CODE = "A".charCodeAt(0);
  const UPPER_Z_CHAR_CODE = "Z".charCodeAt(0);
  const LOWER_A_CHAR_CODE = "a".charCodeAt(0);
  const LOWER_Z_CHAR_CODE = "z".charCodeAt(0);

  let result = "";
  for (const c of text) {
    const charCode = c.charCodeAt(0);
    if (UPPER_A_CHAR_CODE <= charCode && charCode <= UPPER_Z_CHAR_CODE) {
      result += String.fromCharCode(
        ((charCode - UPPER_A_CHAR_CODE + 13) % 26) + UPPER_A_CHAR_CODE,
      );
    } else if (LOWER_A_CHAR_CODE <= charCode && charCode <= LOWER_Z_CHAR_CODE) {
      result += String.fromCharCode(
        ((charCode - LOWER_A_CHAR_CODE + 13) % 26) + LOWER_A_CHAR_CODE,
      );
    } else {
      result += c;
    }
  }

  return result;
};
