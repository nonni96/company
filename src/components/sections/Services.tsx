import { useTranslations } from "next-intl";

const SERVICE_KEYS = ["web", "seo", "bilingual", "cms", "fast", "hosting"] as const;

export function Services() {
  const t = useTranslations("services");

  return (
    <section id="services" className="border-t border-border scroll-mt-14" style={{ borderWidth: "0.5px" }}>
      <div className="mx-auto max-w-5xl px-6 py-20">
        <span className="text-sm text-muted">{t("label")}</span>
        <h2 className="mt-2 text-2xl font-medium tracking-tight text-foreground md:text-3xl">
          {t("heading")}
        </h2>
        <div className="mt-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3" style={{ gap: "0.5px" }}>
          {SERVICE_KEYS.map((key) => (
            <div key={key} className="bg-background p-6">
              <h3 className="text-base font-medium text-foreground">
                {t(`items.${key}.title`)}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {t(`items.${key}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
