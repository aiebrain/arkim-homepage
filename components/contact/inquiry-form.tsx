"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { z } from "zod/v4";
import { toast } from "sonner";
import { submitInquiry, type InquiryInput } from "@/services/inquiry";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Send, Loader2 } from "lucide-react";

interface InquiryFormProps {
  courseOptions: { value: string; label: string }[];
  locale: string;
}

export function InquiryForm({ courseOptions, locale }: InquiryFormProps) {
  const t = useTranslations("contact");
  const [inquiryType, setInquiryType] = useState<string>("general");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<InquiryInput>({
    defaultValues: {
      type: "general",
      contact_name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (data: InquiryInput) => {
    setIsSubmitting(true);
    try {
      const result = await submitInquiry({
        ...data,
        type: inquiryType as InquiryInput["type"],
      });

      if (result.success) {
        toast.success(t("success_title"), {
          description: t("success_message"),
        });
        reset();
        setInquiryType("general");
        setIsSubmitted(true);
      } else {
        toast.error(t("error_title"), {
          description: result.error || t("error_message"),
        });
      }
    } catch {
      toast.error(t("error_title"), {
        description: t("error_message"),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 md:p-12 text-center">
        <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Send className="size-7 text-primary" />
        </div>
        <h3 className="font-display text-2xl font-bold text-foreground mb-2">
          {t("success_title")}
        </h3>
        <p className="text-muted-foreground mb-6">{t("success_message")}</p>
        <Button
          variant="outline"
          className="rounded-full"
          onClick={() => setIsSubmitted(false)}
        >
          {locale === "ko" ? "추가 문의하기" : "Submit Another Inquiry"}
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
      <h2 className="font-display text-xl font-bold text-foreground mb-6">
        {t("form_title")}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Inquiry Type */}
        <div className="space-y-2">
          <Label>{t("type_label")} *</Label>
          <Select
            value={inquiryType}
            onValueChange={(val) => {
              if (val) {
                setInquiryType(val);
                setValue("type", val as InquiryInput["type"]);
              }
            }}
          >
            <SelectTrigger className="w-full h-10">
              <SelectValue placeholder={t("type_label")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="corporate">{t("type_corporate")}</SelectItem>
              <SelectItem value="individual">{t("type_individual")}</SelectItem>
              <SelectItem value="consulting">{t("type_consulting")}</SelectItem>
              <SelectItem value="general">{t("type_general")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Conditional: Corporate Fields */}
        {inquiryType === "corporate" && (
          <div className="space-y-4 p-4 rounded-xl bg-muted/50 border border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="company_name">{t("company_name")}</Label>
                <Input
                  id="company_name"
                  placeholder={t("company_name_placeholder")}
                  {...register("company_name")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">{t("position")}</Label>
                <Input
                  id="position"
                  placeholder={t("position_placeholder")}
                  {...register("position")}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>{t("employee_count")}</Label>
                <Select
                  onValueChange={(val) => val && setValue("employee_count", val as string)}
                >
                  <SelectTrigger className="w-full h-10">
                    <SelectValue
                      placeholder={t("employee_count_placeholder")}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1_10">
                      {t("employee_options.1_10")}
                    </SelectItem>
                    <SelectItem value="11_50">
                      {t("employee_options.11_50")}
                    </SelectItem>
                    <SelectItem value="51_200">
                      {t("employee_options.51_200")}
                    </SelectItem>
                    <SelectItem value="201_500">
                      {t("employee_options.201_500")}
                    </SelectItem>
                    <SelectItem value="500_plus">
                      {t("employee_options.500_plus")}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="preferred_date">{t("preferred_date")}</Label>
                <Input
                  id="preferred_date"
                  type="date"
                  {...register("preferred_date")}
                />
              </div>
            </div>
          </div>
        )}

        {/* Conditional: Individual Fields */}
        {inquiryType === "individual" && courseOptions.length > 0 && (
          <div className="space-y-4 p-4 rounded-xl bg-muted/50 border border-border">
            <div className="space-y-2">
              <Label>{t("course_interest")}</Label>
              <Select
                onValueChange={(val) => val && setValue("course_interest", val as string)}
              >
                <SelectTrigger className="w-full h-10">
                  <SelectValue
                    placeholder={t("course_interest_placeholder")}
                  />
                </SelectTrigger>
                <SelectContent>
                  {courseOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {/* Conditional: Consulting Fields */}
        {inquiryType === "consulting" && (
          <div className="space-y-4 p-4 rounded-xl bg-muted/50 border border-border">
            <div className="space-y-2">
              <Label htmlFor="company_name_consulting">
                {t("company_name")}
              </Label>
              <Input
                id="company_name_consulting"
                placeholder={t("company_name_placeholder")}
                {...register("company_name")}
              />
            </div>
            <div className="space-y-2">
              <Label>{t("course_interest")}</Label>
              <Select
                onValueChange={(val) => val && setValue("course_interest", val as string)}
              >
                <SelectTrigger className="w-full h-10">
                  <SelectValue
                    placeholder={
                      locale === "ko"
                        ? "관심 분야를 선택해주세요"
                        : "Select area of interest"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {courseOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {/* Common Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="contact_name">{t("contact_name")} *</Label>
            <Input
              id="contact_name"
              placeholder={t("contact_name_placeholder")}
              aria-invalid={!!errors.contact_name}
              {...register("contact_name", {
                required: locale === "ko" ? "이름을 입력해주세요" : "Name is required",
              })}
            />
            {errors.contact_name && (
              <p className="text-xs text-destructive">
                {errors.contact_name.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">{t("email")} *</Label>
            <Input
              id="email"
              type="email"
              placeholder={t("email_placeholder")}
              aria-invalid={!!errors.email}
              {...register("email", {
                required:
                  locale === "ko"
                    ? "이메일을 입력해주세요"
                    : "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message:
                    locale === "ko"
                      ? "올바른 이메일 주소를 입력해주세요"
                      : "Please enter a valid email",
                },
              })}
            />
            {errors.email && (
              <p className="text-xs text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">{t("phone")}</Label>
          <Input
            id="phone"
            type="tel"
            placeholder={t("phone_placeholder")}
            {...register("phone")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">{t("message")} *</Label>
          <Textarea
            id="message"
            placeholder={t("message_placeholder")}
            className="min-h-32"
            aria-invalid={!!errors.message}
            {...register("message", {
              required:
                locale === "ko"
                  ? "문의 내용을 입력해주세요"
                  : "Message is required",
            })}
          />
          {errors.message && (
            <p className="text-xs text-destructive">
              {errors.message.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full h-11 text-base"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 mr-2 animate-spin" />
              {t("submitting")}
            </>
          ) : (
            <>
              <Send className="size-4 mr-2" />
              {t("submit")}
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
