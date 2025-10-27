// A simple currency formatter
export function formatCurrency(
    amount,
    currency = "USD",
    locale = "en-US"
  ) {
    const formatter = new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0, // No cents for luxury goods
    });
    return formatter.format(amount);
  }