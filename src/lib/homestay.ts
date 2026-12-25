export const nightlyRate = 3500;
export const cottages = Array.from({ length: 8 }, (_, index) =>
  "CHP Cottage " + String(index + 1).padStart(2, "0")
);
export const interests = ["Trekking and Trails", "Holiday Camp Activities", "Sightseeing", "Stargazing"];
export const meals = ["Vegetarian", "Non-vegetarian"];

export function todayInIndia() {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).formatToParts(new Date());
  const date = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return [date.year, date.month, date.day].join("-");
}

function dayNumber(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const date = new Date(value + "T00:00:00Z");
  if (!Number.isFinite(date.getTime()) || !date.toISOString().startsWith(value)) return NaN;
  return date.getTime() / 86400000;
}

export function stayNights(checkIn: string, checkOut: string) {
  const nights = dayNumber(checkOut) - dayNumber(checkIn);
  return nights > 0 ? nights : 0;
}

export function rupees(amount: number) {
  return "₹" + amount.toLocaleString("en-IN");
}
