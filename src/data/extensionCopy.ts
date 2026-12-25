import type { Locale } from "../content";
import type { RegistryEntry } from "./registry";

export function getExtensionTitle(entry: RegistryEntry, locale: Locale): string {
  return locale === "zh" ? entry.name["zh-CN"] || entry.name.en : entry.name.en;
}

export function getExtensionSummary(entry: RegistryEntry, locale: Locale): string {
  return locale === "zh"
    ? entry.description["zh-CN"] || entry.description.en
    : entry.description.en;
}
