"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { contactSchema, type ContactFormData } from "@/lib/contact-schema";

export function InquiryForm() {
  const t = useTranslations("contact.form");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="border border-border p-6" style={{ borderWidth: "0.5px" }}>
        <p className="text-sm text-foreground">{t("success")}</p>
      </div>
    );
  }

  const inputClass =
    "w-full border border-border bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-muted outline-none focus:border-foreground transition-colors";
  const inputStyle = { borderWidth: "0.5px" };
  const labelClass = "block text-sm text-foreground mb-1";
  const errorClass = "text-sm text-muted mt-1";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div>
        <label className={labelClass}>{t("name")}</label>
        <input {...register("name")} placeholder={t("namePlaceholder")} className={inputClass} style={inputStyle} />
        {errors.name && <p className={errorClass}>{t("name")} *</p>}
      </div>

      <div>
        <label className={labelClass}>{t("company")}</label>
        <input {...register("company")} placeholder={t("companyPlaceholder")} className={inputClass} style={inputStyle} />
        {errors.company && <p className={errorClass}>{t("company")} *</p>}
      </div>

      <div>
        <label className={labelClass}>{t("email")}</label>
        <input {...register("email")} type="email" placeholder={t("emailPlaceholder")} className={inputClass} style={inputStyle} />
        {errors.email && <p className={errorClass}>{t("email")} *</p>}
      </div>

      <div>
        <label className={labelClass}>{t("phoneLine")}</label>
        <input {...register("phone")} placeholder={t("phonePlaceholder")} className={inputClass} style={inputStyle} />
      </div>

      <div>
        <label className={labelClass}>{t("service")}</label>
        <select {...register("service")} className={inputClass} style={inputStyle} defaultValue="">
          <option value="" disabled>{t("servicePlaceholder")}</option>
          <option value="new_site">{t("serviceOptions.new_site")}</option>
          <option value="redesign">{t("serviceOptions.redesign")}</option>
          <option value="cms">{t("serviceOptions.cms")}</option>
          <option value="other">{t("serviceOptions.other")}</option>
        </select>
        {errors.service && <p className={errorClass}>{t("service")} *</p>}
      </div>

      <div>
        <label className={labelClass}>{t("budget")}</label>
        <select {...register("budget")} className={inputClass} style={inputStyle} defaultValue="">
          <option value="" disabled>{t("budgetPlaceholder")}</option>
          <option value="under_200">{t("budgetOptions.under_200")}</option>
          <option value="200_400">{t("budgetOptions.200_400")}</option>
          <option value="over_400">{t("budgetOptions.over_400")}</option>
          <option value="unsure">{t("budgetOptions.unsure")}</option>
        </select>
        {errors.budget && <p className={errorClass}>{t("budget")} *</p>}
      </div>

      <div>
        <label className={labelClass}>{t("message")}</label>
        <textarea {...register("message")} rows={4} placeholder={t("messagePlaceholder")} className={inputClass} style={inputStyle} />
      </div>

      {status === "error" && (
        <p className="text-sm text-muted">{t("error")}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-accent text-accent-foreground px-5 py-2 text-sm font-medium disabled:opacity-50 transition-opacity hover:opacity-80"
      >
        {status === "sending" ? t("sending") : t("submit")}
      </button>
    </form>
  );
}
