import { useTranslations } from "next-intl";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="mx-auto max-w-5xl px-6 pt-40 pb-32 min-h-[80vh] flex flex-col justify-center">
      <h1 className="max-w-2xl text-4xl font-medium tracking-tight text-foreground md:text-5xl">
        {t("heading")}
      </h1>
      <p className="mt-4 max-w-lg text-base text-muted">
        {t("subtitle")}
      </p>
      <div className="mt-8 flex gap-3">
        <a
          href="#contact"
          className="bg-accent text-accent-foreground px-5 py-2 text-sm font-medium transition-opacity hover:opacity-80"
        >
          {t("cta")}
        </a>
        <a
          href="#pricing"
          className="border border-border px-5 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground"
          style={{ borderWidth: "0.5px" }}
        >
          {t("pricing")}
        </a>
      </div>
    </section>
  );
}
