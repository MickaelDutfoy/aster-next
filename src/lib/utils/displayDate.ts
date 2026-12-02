export const displayDate = (date: Date, locale: string): string => {
  return new Intl.DateTimeFormat(locale, { timeZone: 'UTC' }).format(date);
};

// A local calendar day, not the UTC date of an instant.
export const localDateKey = (date = new Date()): string => {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};
