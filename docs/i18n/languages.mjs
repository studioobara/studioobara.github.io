// 11 languages supported by every Studio Obara app.
// code   : value for <html lang> and hreflang (BCP 47)
// prefix : URL path prefix ("" = default Japanese site at the domain root)
// name   : native name shown in the language switcher
// og     : Open Graph locale
export const ORIGIN = "https://studioobara.pages.dev";

export const LANGS = [
  { code: "ja", prefix: "", name: "日本語", og: "ja_JP" },
  { code: "en", prefix: "en", name: "English", og: "en_US" },
  { code: "ko", prefix: "ko", name: "한국어", og: "ko_KR" },
  { code: "zh-Hans", prefix: "zh-hans", name: "简体中文", og: "zh_CN" },
  { code: "zh-Hant", prefix: "zh-hant", name: "繁體中文", og: "zh_TW" },
  { code: "fr", prefix: "fr", name: "Français", og: "fr_FR" },
  { code: "de", prefix: "de", name: "Deutsch", og: "de_DE" },
  { code: "it", prefix: "it", name: "Italiano", og: "it_IT" },
  { code: "es", prefix: "es", name: "Español", og: "es_ES" },
  { code: "pt-BR", prefix: "pt-br", name: "Português (Brasil)", og: "pt_BR" },
  { code: "pl", prefix: "pl", name: "Polski", og: "pl_PL" },
];
