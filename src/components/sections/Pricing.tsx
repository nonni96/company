import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";

const PLANS = [
  { key: "landing", buildFee: "150.000 kr.", monthlyFee: "6.000 kr.", featured: false },
  { key: "presence", buildFee: "380.000 kr.", monthlyFee: "10.000 kr.", featured: true },
  { key: "premium", buildFee: "550.000 kr.", monthlyFee: "12.000 kr.", featured: false },
] as const;

export function Pricing() {
  const t = useTranslations("pricing");

  return (
    <section id="pricing" className="border-t border-border scroll-mt-14" style={{ borderWidth: "0.5px" }}>
      <div className="mx-auto max-w-5xl px-6 py-20">
        <span className="text-sm text-muted">{t("label")}</span>
        <h2 className="mt-2 text-2xl font-medium tracking-tight text-foreground md:text-3xl">
          {t("heading")}
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3 md:grid-rows-[repeat(6,auto)] md:[grid-template-rows:repeat(6,auto)]">
          {PLANS.map((plan) => {
            const features = t.raw(`plans.${plan.key}.features`) as string[];
            return (
              <div
                key={plan.key}
                className={cn(
                  "border border-border p-6 grid md:grid-rows-subgrid md:row-span-6 gap-0 transition-colors hover:border-foreground",
                  plan.featured && "border-foreground"
                )}
                style={{ borderWidth: plan.featured ? "1px" : "0.5px" }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-foreground">
                    {t(`plans.${plan.key}.name`)}
                  </h3>
                  {plan.featured && (
                    <span className="bg-accent text-accent-foreground px-2 py-0.5 text-xs font-medium">
                      {t("featured")}
                    </span>
                  )}
                </div>

                <p className="mt-1 text-sm text-muted">
                  {t(`plans.${plan.key}.description`)}
                </p>

                <div className="mt-6">
                  <span className="text-2xl font-medium text-foreground">{plan.monthlyFee}</span>
                  <span className="text-sm text-muted"> / {t("monthly")}</span>
                </div>

                <p className="mt-1 text-sm text-muted">
                  {t("buildFee")}: {plan.buildFee}
                </p>

                <ul className="mt-6 flex flex-col gap-2">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-muted">
                      <span className="text-foreground mt-0.5">—</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-6 block text-center px-5 py-2 text-sm font-medium self-end transition-opacity hover:opacity-80",
                    plan.featured
                      ? "bg-accent text-accent-foreground"
                      : "border border-border text-foreground hover:border-foreground"
                  )}
                  style={plan.featured ? undefined : { borderWidth: "0.5px" }}
                >
                  {t("cta")}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
