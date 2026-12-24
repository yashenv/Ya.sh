const format = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options });

const day = format({ day: "numeric", month: "short", year: "numeric" });
const month = format({ month: "short", year: "numeric" });

export const formatDay = (iso: string) => day.format(new Date(iso));
export const formatMonth = (iso: string) => month.format(new Date(iso));

export const formatRange = (start: string, end: string | null) =>
  `${formatMonth(start)} to ${end ? formatMonth(end) : "now"}`;
