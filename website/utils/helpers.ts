export const formatPrice = (
  locale: string = "tr",
  price: number,
  currency: string = "EUR"
) => {
  return new Intl.NumberFormat(`${locale}-${locale.toUpperCase()}`, {
    style: "currency",
    currency,
  }).format(price);
};
