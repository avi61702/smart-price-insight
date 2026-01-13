export function calculateFairRent(city, areaSqFt) {
  const cityMultiplier = { london: 2.2, manchester: 1.6, birmingham: 1.4, default: 1.3 };
  const rate = 2.5;
  const m = cityMultiplier[city.toLowerCase()] || cityMultiplier.default;
  return Math.round(areaSqFt * rate * m);
}

export function getVerdict(rent, fair) {
  if (rent < fair * 0.9) return "Underpriced";
  if (rent > fair * 1.1) return "Overpriced";
  return "Fairly Priced";
}