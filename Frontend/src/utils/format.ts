export function formatINR(amount: number, suffix?: string): string {
  const formatted = new Intl.NumberFormat('en-IN').format(amount);
  return suffix ? `₹ ${formatted} ${suffix}` : `₹ ${formatted}`;
}

export function extractCityName(locationFull: string): string {
  return locationFull.split(',')[0]?.trim() || 'Bhubaneshwar';
}
