const priceFormatter = new Intl.NumberFormat("az-AZ", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** 32.9 -> "32,90 ₼" */
export function formatPrice(value: number): string {
  return `${priceFormatter.format(value).replace(".", ",")} ₼`;
}

export function formatCount(value: number): string {
  return new Intl.NumberFormat("az-AZ").format(value);
}
