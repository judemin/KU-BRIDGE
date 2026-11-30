export const LANGUAGES = [
  ["en", "English", "영어"],
  ["zh", "简体中文", "중국어 Chinese 中文"],
  ["ja", "日本語", "일본어 Japanese"],
  ["ko", "한국어", "Korean"],
  ["vi", "Tiếng Việt", "베트남어 Vietnamese"],
  ["mn", "Монгол", "몽골어 Mongolian"],
  ["uz", "O‘zbekcha", "우즈베크어 Uzbek"],
  ["ne", "नेपाली", "네팔어 Nepali Nepal"],
  ["my", "မြန်မာ", "미얀마어 Burmese Myanmar"],
  ["bn", "বাংলা", "벵골어 방글라데시 Bengali Bangla Bangladesh"],
];
export const LOCALES = LANGUAGES.map(([code]) => code);
export const validLocale = (value) => LOCALES.includes(value);
export function searchLanguages(query) {
  const normalize = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase().trim();
  const term = normalize(query);
  return LANGUAGES.filter((entry) => normalize(entry.join(" ")).includes(term));
}
