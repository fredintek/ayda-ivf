import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import CommunicationClient from "./Communication";

type Props = {
  params: {
    locale: string;
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale;
  const t = await getTranslations({ locale });

  return {
    title: t("COMMUNICATION") || t("DEFAULT_META_TITLE"),
  };
}

export default async function Page() {
  return <CommunicationClient />;
}
