import uiCopy from "../i18n/UI_COPY.json";

export type KiraLocale = "es" | "pt" | "en";

type Dict = typeof uiCopy;

function getByPath(obj: any, path: string): unknown {
  return path.split(".").reduce((acc, key) => (acc && acc[key] != null ? acc[key] : undefined), obj);
}

export function t(locale: KiraLocale, key: string): string {
  const dict = (uiCopy as unknown as Dict)[locale] as any;
  const value = getByPath(dict, key);
  if (typeof value === "string") return value;
  return key;
}

