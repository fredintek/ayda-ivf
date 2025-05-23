import "@ant-design/v5-patch-for-react-19";
import "./globals.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;
import { Lato } from "next/font/google";
import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import AppWrapper from "@/components/appWrapper/AppWrapper";

const latoFont = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "100", "300", "700", "900"],
});

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = (await params).locale;
  const t = await getTranslations({ locale });

  return {
    title: {
      default: t("DEFAULT_META_TITLE"),
      template: `%s | ${t("DEFAULT_META_TITLE")}`,
    },
    description: t("META_DESCRIPTION"),
    keywords: ["ivf", "home", "anasayfa", "ayda", "kktc", "tupbebek", "cms"],
    authors: [
      {
        name: "Near East Technology Team",
        url: "https://neareasttechnology.com/",
      },
    ],
    creator: "Near East Technology",
    metadataBase: new URL("https://www.aydaivf.com"),
    openGraph: {
      title: t("DEFAULT_META_TITLE"),
      description: t("META_DESCRIPTION"),
      url: "https://www.aydaivf.com",
      siteName: t("DEFAULT_META_TITLE"),
      images: [
        {
          url: "/og-ayda.png",
          width: 1200,
          height: 630,
          alt: "Ayda IVF Image",
        },
      ],
      type: "website",
    },
    icons: {
      icon: "/favicon.ico",
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html suppressHydrationWarning lang={locale}>
      <body
        suppressHydrationWarning
        className={`${latoFont.className} ${latoFont.variable}`}
      >
        <NextIntlClientProvider>
          <AppWrapper>{children}</AppWrapper>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

// static pages
// 1. Analytics
// 2. Users
// 3. Home Page
