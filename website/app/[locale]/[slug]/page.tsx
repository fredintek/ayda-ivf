import PageLayout from "@/components/pages/PageLayout";
import { getPageBySlug } from "@/utils/helpers";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale });
  const page = await getPageBySlug(slug);

  if (!page) return {};

  return {
    title: page.title[locale] || t("DEFAULT_META_TITLE"),
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);
  if (!page) notFound();
  return (
    <>
      <PageLayout pageData={page} />
    </>
  );
}
