import en from "../../public/_locales/en/messages.json";

type Message = { message: string; placeholders?: Record<string, { content: string }> };

// Outside the extension (e.g. `npm run dev`), fall back to the English
// messages so the UI shows real text instead of message keys.
const fallback = (key: string, substitutions: string[]): string => {
  const entry = (en as Record<string, Message>)[key];
  if (!entry) return key;
  return entry.message.replace(/\$(\w+)\$/g, (_, name: string) => {
    const content = entry.placeholders?.[name.toLowerCase()]?.content ?? "";
    return content.replace(/\$(\d)/g, (_m, n: string) => substitutions[Number(n) - 1] ?? "");
  });
};

export const t = (key: string, substitutions?: string | string[]): string => {
  if (typeof chrome !== "undefined" && chrome.i18n) {
    return chrome.i18n.getMessage(key, substitutions);
  }
  const subs = substitutions === undefined ? [] : [substitutions].flat();
  return fallback(key, subs);
};
