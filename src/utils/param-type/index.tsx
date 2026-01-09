import type { QueryParamConfig, StringParam } from "use-query-params";
import { decodeDelimitedArray, encodeDelimitedArray } from "use-query-params";
import { formatTextInput } from "../util";

export const CommaArrayParam = {
  encode: (array: string[] | null | undefined) => {
    if (array?.length === 0) return encodeDelimitedArray(undefined, ",");

    return encodeDelimitedArray(array, ",");
  },
  decode: (arrayStr: string | (string | null)[] | null | undefined) =>
    decodeDelimitedArray(arrayStr, ","),
};
export const CommaArrayParamWithDefault = (
  defaultValue: string[] | string
) => ({
  encode: (array: string[] | null | undefined) => {
    if (array?.length === 0) return encodeDelimitedArray(undefined, ",");

    return encodeDelimitedArray(array, ",");
  },

  decode: (arrayStr: string | (string | null)[] | null | undefined) =>
    decodeDelimitedArray(arrayStr, ","),
  default: defaultValue,
});

export function ValidatedNumberParamWithDefault(
  validator: (value: number) => boolean,
  defaultValue: number
): QueryParamConfig<number | null | undefined, number> {
  return {
    decode: (value): number => {
      const number = Number(value);

      return validator(number) ? number : defaultValue;
    },
    encode: (value) => value?.toString(),
    default: defaultValue,
  };
}

export function ValidatedStringParamWithDefault(
  validator: (value: string) => false | string,
  defaultValue: string | null | undefined
): typeof StringParam {
  return {
    decode: (value) => {
      if (Array.isArray(value) || !value) return defaultValue;
      const result = validator(value);

      return result !== false ? result : defaultValue;
    },
    encode: (value) => value,
    default: defaultValue,
  };
}

export const PageParam = ValidatedNumberParamWithDefault(
  (value) =>
    Number.isInteger(value) && Number.isSafeInteger(value) && value >= 0,
  0
);

const pageSizes = [10, 20, 50, 100];

export const SizeParam = ValidatedNumberParamWithDefault(
  (value) => Number.isInteger(value) && value > 0 && pageSizes.includes(value),
  10
);

export function SearchParamWithValidation(
  validator: (value: string) => boolean
) {
  return ValidatedStringParamWithDefault((value) => {
    const formatted = formatTextInput(value);
    const allowSearch = validator(formatted);

    if (!allowSearch) return false;

    return formatted;
  }, undefined);
}

export const SearchParam = ValidatedStringParamWithDefault((value) => {
  const formatted = formatTextInput(value);

  return formatted;
}, undefined);

export const defaultParams = {
  page: PageParam,
  size: SizeParam,
  sort: CommaArrayParam,
  q: SearchParam,
};

export interface TableParams {
  page: number;
  size: number;
  sort?: string[] | null;
  q?: string;
}

export default {};
