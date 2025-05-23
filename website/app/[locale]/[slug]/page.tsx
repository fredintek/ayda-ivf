import PageLayout from "@/components/pages/PageLayout";
import { getPageBySlug } from "@/utils/helpers";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

type Props = {
  params: {
    slug: string;
    locale: string;
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params)?.locale;
  const slug = (await params)?.slug;
  const t = await getTranslations({ locale });
  const page = await getPageBySlug(slug);

  if (!page) return {};

  return {
    title: page.title[locale] || t("DEFAULT_META_TITLE"),
  };
}

export default async function Page({ params }: Props) {
  const slug = (await params)?.slug;
  const page = await getPageBySlug(slug);
  if (!page) notFound();
  return (
    <>
      <PageLayout pageData={page} />
    </>
  );
}
