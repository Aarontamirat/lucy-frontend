"use client";

import { useMemo, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver } from "react-hook-form";
import { z } from "zod";
import { LoaderCircle, Send } from "lucide-react";
import type { FormConfiguration } from "@/types/cms";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type FormValues = Record<string, string>;

function schemaFor(form: FormConfiguration) {
  return z.object(
    Object.fromEntries(
      form.fields.map((field) => {
        let value = z.string().trim().max(2000);
        if (field.type === "email")
          value = value.email("Enter a valid email address.");
        if (field.required) value = value.min(1, `${field.label} is required.`);
        return [field.name, value];
      }),
    ),
  );
}

export function CmsForm({ form }: { form: FormConfiguration }) {
  const [submitted, setSubmitted] = useState(false);
  const schema = useMemo(() => schemaFor(form), [form]);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema) as Resolver<FormValues>,
    defaultValues: Object.fromEntries(
      form.fields.map((field) => [field.name, ""]),
    ),
  });
  const request = useMutation({
    mutationFn: async (values: FormValues) => {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formSlug: form.slug, values }),
      });
      if (!response.ok) throw new Error("Unable to submit the form.");
    },
    onSuccess: () => {
      setSubmitted(true);
      reset();
    },
  });

  if (submitted)
    return (
      <div
        role="status"
        className="rounded-2xl border border-(--success-border) bg-(--success-soft) p-6 text-sm leading-7 text-(--success-ink)">
        {form.successMessage}
      </div>
    );

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => request.mutate(values))}
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
      <div className="max-w-xl">
        <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
          {form.title}
        </h2>
        {form.description ? (
          <p className="mt-2 text-sm leading-6 text-[var(--ink-muted)]">
            {form.description}
          </p>
        ) : null}
      </div>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        {form.fields.map((field) => (
          <label
            key={field.name}
            className={`block ${field.type === "textarea" ? "sm:col-span-2" : ""}`}>
            <span className="mb-2 block text-sm font-semibold text-[var(--ink)]">
              {field.label}
              {field.required ? (
                <span aria-hidden="true" className="ml-1 text-[var(--danger)]">
                  *
                </span>
              ) : null}
            </span>
            {field.type === "textarea" ? (
              <Textarea
                placeholder={field.placeholder}
                aria-invalid={Boolean(errors[field.name])}
                aria-describedby={
                  errors[field.name] ? `${field.name}-error` : undefined
                }
                {...register(field.name)}
              />
            ) : field.type === "select" ? (
              <select
                className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-sm text-[var(--ink)] outline-none transition focus:border-[var(--action)] focus:ring-4 focus:ring-[var(--focus-ring-soft)]"
                defaultValue=""
                aria-invalid={Boolean(errors[field.name])}
                aria-describedby={
                  errors[field.name] ? `${field.name}-error` : undefined
                }
                {...register(field.name)}>
                <option value="" disabled>
                  {field.placeholder}
                </option>
                {field.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <Input
                type={field.type}
                placeholder={field.placeholder}
                aria-invalid={Boolean(errors[field.name])}
                aria-describedby={
                  errors[field.name] ? `${field.name}-error` : undefined
                }
                {...register(field.name)}
              />
            )}
            {field.helpText ? (
              <span className="mt-1.5 block text-xs text-[var(--ink-muted)]">
                {field.helpText}
              </span>
            ) : null}
            {errors[field.name]?.message ? (
              <span
                id={`${field.name}-error`}
                role="alert"
                className="mt-1.5 block text-xs font-medium text-[var(--danger)]">
                {errors[field.name]?.message}
              </span>
            ) : null}
          </label>
        ))}
      </div>
      {request.isError ? (
        <p
          role="alert"
          className="mt-5 text-sm font-medium text-[var(--danger)]">
          We could not send your request. Please try again or contact your
          nearest branch.
        </p>
      ) : null}
      {form.privacyNote ? (
        <p className="mt-5 max-w-2xl text-xs leading-5 text-[var(--ink-muted)]">
          {form.privacyNote}
        </p>
      ) : null}
      <Button
        type="submit"
        size="lg"
        className="mt-6"
        disabled={request.isPending}>
        {request.isPending ? (
          <LoaderCircle className="size-4 animate-spin" />
        ) : (
          <Send className="size-4" />
        )}
        {form.submitLabel}
      </Button>
    </form>
  );
}
