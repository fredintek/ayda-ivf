import "@ant-design/v5-patch-for-react-19";
import "./globals.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;
import type { Metadata } from "next";
import { Lato } from "next/font/google";
import AppWrapper from "@/components/appwrapper/AppWrapper";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { routing } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

const latoFont = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: "400",
});
//   title: {
//     default: "Ayda IVF",
//     template: "%s - Ayda IVF",
//   },
//   description:
//     "Discover compassionate and cutting-edge fertility solutions at [Company Name], a trusted IVF clinic dedicated to helping individuals and couples build families. With personalized care, advanced reproductive technologies, and a proven success rate, we offer IVF, ICSI, egg freezing, and donor programs in a supportive and discreet environment. Your journey to parenthood starts here.",
//   icons: {
//     icon: "https://www.aydaivf.com/favicon.ico",
//   },
//   keywords: ["ivf", "home", "anasayfa", "ayda", "kktc", "tupbebek"],
//   authors: [
//     {
//       name: "Near East Technology Team",
//       url: "https://neareasttechnology.com/",
//     },
//   ],
//   creator: "Near East Technology",
//   metadataBase: new URL("https://www.aydaivf.com"),
//   openGraph: {
//     title: "Ayda IVF | Fullstack Web Developer",
//     description:
//       "Discover compassionate and cutting-edge fertility solutions at [Company Name], a trusted IVF clinic dedicated to helping individuals and couples build families. With personalized care, advanced reproductive technologies, and a proven success rate, we offer IVF, ICSI, egg freezing, and donor programs in a supportive and discreet environment. Your journey to parenthood starts here.",

//     url: "https://www.aydaivf.com",
//     siteName: "Ayda IVF",
//     images: [
//       {
//         url: "/images/og-ayda.png",
//         width: 1200,
//         height: 630,
//         alt: "Ayda IVF mages",
//       },
//     ],
//     type: "website",
//   },
// };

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
    keywords: ["ivf", "home", "anasayfa", "ayda", "kktc", "tupbebek"],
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
      <body suppressHydrationWarning className={`${latoFont.variable}`}>
        <NextIntlClientProvider>
          <AppWrapper>{children}</AppWrapper>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
