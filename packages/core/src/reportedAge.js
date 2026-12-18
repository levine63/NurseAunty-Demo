// Reported age stays evidence, never a fabricated birth date or point estimate.
// Numeric bounds are produced by the closed calculation grammar in
// modules/triage-age/ir/calculations.json. This adapter only validates, enumerates
// possible completed ages and compares the unchanged evaluator's entire output.
export function reportedAgeRange(report, derive, gd) {
  const limits = { days: 43800, weeks: 6240, months: 1440, years: 120 };
  if (!report || !Object.hasOwn(limits, report.unit) ||
      !Number.isInteger(report.value) || report.value < 0 || report.value > limits[report.unit] ||
      !["completed", "estimate"].includes(report.precision)) return { status: "invalid", range: null };
  if (report.precision !== "completed") return { status: "uncertain", range: null };
  const bounds = derive({ value: report.value }, gd);
  const range = {
    monthsMin: bounds[report.unit + "_months_min"], monthsMax: bounds[report.unit + "_months_max"],
    daysMin: bounds[report.unit + "_days_min"], daysMax: bounds[report.unit + "_days_max"],
  };
  if (Object.values(range).some((n) => !Number.isInteger(n) || n < 0) ||
      range.monthsMax < range.monthsMin || range.daysMax < range.daysMin) return { status: "invalid", range: null };
  return { status: "bounded", range };
}

// No representative age escapes this function. Even matching winning rules are
// insufficient if another predicate or matched rule differs. A disagreement uses
// the existing missing-age path; it does not introduce a worst-case clinical rule.
export function evaluateReportedAge(range, inputs, evaluate, gd) {
  if (!range) return null;
  let result = null, signature = null;
  for (let months = range.monthsMin; months <= range.monthsMax; months++) {
    for (let days = range.daysMin; days <= range.daysMax; days++) {
      const candidate = evaluate({ ...inputs, age_mo: months, age_days_completed: days, key_data_missing: false }, gd);
      const current = JSON.stringify(candidate);
      if (signature !== null && signature !== current) return null;
      signature = current; result = candidate;
    }
  }
  return result;
}

// Compare the whole interval with a consumer's existing cutoff; never take its
// midpoint. null means the current product/health-worker fallback must remain.
export function reportedAgeBelow(range, cutoff) {
  if (!range || !Number.isFinite(cutoff)) return null;
  if (range.monthsMax < cutoff) return true;
  if (range.monthsMin >= cutoff) return false;
  return null;
}
