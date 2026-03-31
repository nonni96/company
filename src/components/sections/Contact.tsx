import { useTranslations } from "next-intl";
import { InquiryForm } from "@/components/forms/InquiryForm";

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="border-t border-border scroll-mt-14" style={{ borderWidth: "0.5px" }}>
      <div className="mx-auto max-w-5xl px-6 py-20">
        <span className="text-sm text-muted">{t("label")}</span>
        <h2 className="mt-2 text-2xl font-medium tracking-tight text-foreground md:text-3xl">
          {t("heading")}
        </h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-base text-muted leading-relaxed">
              {t("text")}
            </p>
            <div className="mt-8 flex flex-col gap-4">
              <div>
                <span className="text-sm text-muted">{t("email")}</span>
                <p className="text-sm text-foreground">hello@[domain].is</p>
              </div>
              <div>
                <span className="text-sm text-muted">{t("location")}</span>
                <p className="text-sm text-foreground">{t("locationValue")}</p>
              </div>
            </div>
          </div>
          <InquiryForm />
        </div>
      </div>
    </section>
  );
}
