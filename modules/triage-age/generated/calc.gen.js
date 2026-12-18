// GENERATED FILE — DO NOT EDIT.  Plain-JS twin of calc.gen.ts (browser use).
const num = (x) => (typeof x === "number" ? x : Number(x));
const reqn = (gd, p) => { const v = gd.get(p); if (typeof v !== "number") throw new Error("calc: missing guideline '" + p + "'"); return v; };
const safeDiv = (a, b) => { if (b === 0) throw new Error("calc: divide by zero"); return a / b; };
const monthsBetween = (fromISO, toISO) => {
  const f = new Date(fromISO), t = new Date(toISO);
  if (Number.isNaN(f.getTime()) || Number.isNaN(t.getTime())) throw new Error("calc: bad date");
  let m = (t.getUTCFullYear() - f.getUTCFullYear()) * 12 + (t.getUTCMonth() - f.getUTCMonth());
  if (t.getUTCDate() < f.getUTCDate()) m -= 1;
  return m;
};
const daysBetween = (fromISO, toISO) => {
  const f = new Date(fromISO), t = new Date(toISO);
  if (Number.isNaN(f.getTime()) || Number.isNaN(t.getTime())) throw new Error("calc: bad date");
  const fDay = Date.UTC(f.getUTCFullYear(), f.getUTCMonth(), f.getUTCDate());
  const tDay = Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate());
  return Math.floor((tDay - fDay) / 86400000);
};
export function derive(i, gd) {
  const c_days_days_min = num(i.value);
  const c_days_days_max = num(i.value);
  const c_days_months_min = Math.floor(safeDiv(num(i.value), 31));
  const c_days_months_max = Math.floor(safeDiv(num(i.value), 28));
  const c_weeks_days_min = (num(i.value) * 7);
  const c_weeks_days_max = (c_weeks_days_min + 6);
  const c_weeks_months_min = Math.floor(safeDiv(c_weeks_days_min, 31));
  const c_weeks_months_max = Math.floor(safeDiv(c_weeks_days_max, 28));
  const c_months_months_min = num(i.value);
  const c_months_months_max = num(i.value);
  const c_months_days_min = (num(i.value) * 28);
  const c_months_days_max = (((num(i.value) + 1) * 31) - 1);
  const c_years_months_min = (num(i.value) * 12);
  const c_years_months_max = (c_years_months_min + 11);
  const c_years_days_min = (num(i.value) * 365);
  const c_years_days_max = (((num(i.value) + 1) * 366) - 1);
  return {
    days_days_min: c_days_days_min,
    days_days_max: c_days_days_max,
    days_months_min: c_days_months_min,
    days_months_max: c_days_months_max,
    weeks_days_min: c_weeks_days_min,
    weeks_days_max: c_weeks_days_max,
    weeks_months_min: c_weeks_months_min,
    weeks_months_max: c_weeks_months_max,
    months_months_min: c_months_months_min,
    months_months_max: c_months_months_max,
    months_days_min: c_months_days_min,
    months_days_max: c_months_days_max,
    years_months_min: c_years_months_min,
    years_months_max: c_years_months_max,
    years_days_min: c_years_days_min,
    years_days_max: c_years_days_max,
  };
}
