export function formatSalary(salary: any): string | null {
  if (!salary) return null;
  const currency = salary.currency || "€";
  const period = salary.period || "yearly";
  const periodLabel =
    period === "yearly"
      ? "/an"
      : period === "monthly"
        ? "/mois"
        : period === "daily"
          ? "/jour"
          : "";

  if (salary.exactAmount) {
    return `${salary.exactAmount.toLocaleString()} ${currency}${periodLabel}`;
  }
  if (salary.minAmount && salary.maxAmount) {
    return `${salary.minAmount.toLocaleString()} - ${salary.maxAmount.toLocaleString()} ${currency}${periodLabel}`;
  }
  if (salary.minAmount)
    return `À partir de ${salary.minAmount.toLocaleString()} ${currency}${periodLabel}`;
  if (salary.maxAmount)
    return `Jusqu'à ${salary.maxAmount.toLocaleString()} ${currency}${periodLabel}`;
  return "Salaire à négocier";
}
