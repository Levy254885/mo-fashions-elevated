export type CountyDelivery = {
  name: string;
  zone: "Nairobi Metro" | "Major Town" | "Countrywide";
  minDays: number;
  maxDays: number;
  fee: number; // KSh
};

export const counties: CountyDelivery[] = [
  { name: "Nairobi", zone: "Nairobi Metro", minDays: 0, maxDays: 1, fee: 200 },
  { name: "Kiambu", zone: "Nairobi Metro", minDays: 1, maxDays: 2, fee: 250 },
  { name: "Machakos", zone: "Nairobi Metro", minDays: 1, maxDays: 2, fee: 300 },
  { name: "Kajiado", zone: "Nairobi Metro", minDays: 1, maxDays: 2, fee: 300 },
  { name: "Mombasa", zone: "Major Town", minDays: 2, maxDays: 3, fee: 450 },
  { name: "Kisumu", zone: "Major Town", minDays: 2, maxDays: 3, fee: 450 },
  { name: "Nakuru", zone: "Major Town", minDays: 1, maxDays: 3, fee: 400 },
  { name: "Eldoret", zone: "Major Town", minDays: 2, maxDays: 3, fee: 450 },
  { name: "Nyeri", zone: "Major Town", minDays: 2, maxDays: 3, fee: 400 },
  { name: "Meru", zone: "Major Town", minDays: 2, maxDays: 3, fee: 450 },
  { name: "Thika", zone: "Nairobi Metro", minDays: 1, maxDays: 2, fee: 300 },
  { name: "Kakamega", zone: "Countrywide", minDays: 3, maxDays: 5, fee: 500 },
  { name: "Kisii", zone: "Countrywide", minDays: 3, maxDays: 5, fee: 500 },
  { name: "Naivasha", zone: "Major Town", minDays: 1, maxDays: 2, fee: 400 },
  { name: "Malindi", zone: "Countrywide", minDays: 3, maxDays: 5, fee: 550 },
  { name: "Other", zone: "Countrywide", minDays: 3, maxDays: 6, fee: 600 },
];

export const countyNames = counties.map((c) => c.name);

export const getCounty = (name: string): CountyDelivery =>
  counties.find((c) => c.name === name) ?? counties[counties.length - 1];

// Adds business days, skipping Sundays (approximate KE delivery calendar)
export function addBusinessDays(date: Date, days: number): Date {
  const d = new Date(date);
  let added = 0;
  while (added < days) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) added += 1; // skip Sunday
  }
  return d;
}

const fmt = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
});

export function estimateDelivery(county: string, from = new Date()) {
  const c = getCounty(county);
  return {
    ...c,
    from: addBusinessDays(from, c.minDays),
    to: addBusinessDays(from, c.maxDays),
    range: `${fmt.format(addBusinessDays(from, c.minDays))} — ${fmt.format(
      addBusinessDays(from, c.maxDays),
    )}`,
  };
}
