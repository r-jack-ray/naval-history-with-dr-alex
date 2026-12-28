export const britishEnglishLocale = "en-GB" as const;

export const compareTopicTitles = new Intl.Collator(britishEnglishLocale, {
  numeric: true,
  sensitivity: "base",
}).compare;
