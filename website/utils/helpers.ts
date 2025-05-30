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

export const getPageBySlug = async (slug: string) => {
  try {
    // DOCKER
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_DOCKER}/page/slug/${slug}`
    );

    // DEV
    // const res = await fetch(
    //   `${process.env.NEXT_PUBLIC_BASE_URL_DOCKER}/page/slug/${slug}`
    // );

    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("Failed to fetch page data:", err);
    return null;
  }
};

export const getAllPages = async () => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/page/all`);

    if (!res.ok) return null;
    const result = await res.json();
    return result?.data?.map((page: any) => ({ slug: page.slug }));
  } catch (err) {
    console.error("Failed to fetch page data:", err);
    return null;
  }
};

export const getErrorMessage = (error: any) => {
  const msg = error.data?.message || error.message;
  return Array.isArray(msg) ? msg.join(", ") : msg || "Unknown error";
};
