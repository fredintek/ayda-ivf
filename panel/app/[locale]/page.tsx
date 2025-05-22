"use client";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";

export default async function Page() {
  const locale = useLocale();
  const router = useRouter();
  return router.replace(`/${locale}/dashboard/analytics`);
}
