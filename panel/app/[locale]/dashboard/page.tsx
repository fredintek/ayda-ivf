import { redirect } from "@/i18n/navigation";
import { useLocale } from "next-intl";

export default function LocaleRedirect() {
  const locale = useLocale(); // If params is a promise, it will be resolved here
  console.log("page -> locale", locale);
  redirect({ href: `/dashboard/home`, locale });
}
