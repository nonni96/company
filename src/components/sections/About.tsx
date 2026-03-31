import { useTranslations } from "next-intl";

export function About() {
  const t = useTranslations("about");

  const stats = [
    { value: t("stat1Value"), label: t("stat1Label") },
    { value: t("stat2Value"), label: t("stat2Label") },
    { value: t("stat3Value"), label: t("stat3Label") },
  ];

  return (
    <section id="about" className="border-t border-border scroll-mt-14" style={{ borderWidth: "0.5px" }}>
      <div className="mx-auto max-w-5xl px-6 py-20">
        <span className="text-sm text-muted">{t("label")}</span>
        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-foreground md:text-3xl">
              {t("heading")}
            </h2>
            <p className="mt-4 text-base text-muted leading-relaxed">
              {t("text")}
            </p>
          </div>
          <div className="flex flex-col justify-center gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="border border-border px-5 py-4"
                style={{ borderWidth: "0.5px" }}
              >
                <span className="text-lg font-medium text-foreground">{stat.value}</span>
                <p className="text-sm text-muted mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
