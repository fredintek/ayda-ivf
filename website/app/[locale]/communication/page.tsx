import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import CommunicationClient from "./Communication";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return {
    title: t("COMMUNICATION") || t("DEFAULT_META_TITLE"),
  };
}

export default async function Page() {
  return <CommunicationClient />;
}
