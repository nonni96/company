import { setRequestLocale, getTranslations } from "next-intl/server";
import { generatePageMetadata } from "@/lib/metadata";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "work" });

  return generatePageMetadata({
    title: t("title"),
    description: t("description"),
    locale,
    path: locale === "is" ? "/verk" : "/en/verk",
    ogLocale: locale === "is" ? "is_IS" : "en_US",
  });
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "work" });

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-6 pt-32 pb-20">
        <h1 className="text-3xl font-medium tracking-tight text-foreground md:text-4xl">
          {t("heading")}
        </h1>
        <p className="mt-4 max-w-md text-base text-muted">
          {t("text")}
        </p>
        <a
          href={locale === "is" ? "/#contact" : "/en#contact"}
          className="mt-8 inline-block bg-accent text-accent-foreground px-5 py-2 text-sm font-medium"
        >
          {t("cta")}
        </a>
      </main>
      <Footer />
    </>
  );
}
