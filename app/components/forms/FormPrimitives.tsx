"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Turnstile } from "./Turnstile";
import { useLocale } from "../../lib/locale";

export function Field({
  id,
  label,
  required,
  optional,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  children: ReactNode;
}) {
  const { t } = useLocale();

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-navy">
        {label}
        {required ? (
          <span className="text-clinical"> *</span>
        ) : optional ? (
          <span className="font-normal text-slate"> ({t.common.optional})</span>
        ) : null}
      </label>
      {children}
    </div>
  );
}

export const fieldClass =
  "min-h-11 min-w-0 w-full rounded-lg border border-[#8490ad] bg-white px-3 py-2.5 text-base text-ink outline-none ring-navy/20 placeholder:text-slate focus:border-clinical focus:ring-2";

export function ConsentBox({
  id,
  name = id,
  label,
  required,
}: {
  name?: string;
  id: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label className="flex gap-3 rounded-2xl border border-[#D8DCEB]/60 bg-card px-4 py-3 text-sm leading-relaxed text-slate">
      <input
        id={id}
        name={name}
        type="checkbox"
        required={required}
        className="mt-1 h-4 w-4 shrink-0 accent-navy"
      />
      <span>
        {label}
        {required ? <span className="text-clinical"> *</span> : null}
      </span>
    </label>
  );
}

export function FormStatus({
  status,
}: {
  status: "idle" | "success" | "error";
}) {
  const { t } = useLocale();

  if (status === "success") {
    return (
      <p className="rounded-xl border border-clinical/20 bg-clinical/10 px-4 py-3 text-sm text-navy" role="status">
        {t.common.submitSuccess}
      </p>
    );
  }
  if (status === "error") {
    return (
      <p className="rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-ink" role="alert">
        {t.common.submitError}
      </p>
    );
  }
  return null;
}

export function useFormSubmit(formId: string) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const verification = <Turnstile key={attempt} action={formId} onToken={setToken} />;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token || status === "submitting") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("formId", formId);
    data.set("cf-turnstile-response", token);

    setStatus("submitting");
    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        body: data,
      });
      if (!res.ok) throw new Error("submit failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      setToken("");
      setAttempt(n => n + 1);
    }
  }

  return { status, onSubmit, verification, verified: Boolean(token) };
}

export function SubmitButton({
  label,
  verified,
  pending,
}: {
  label: string;
  verified: boolean;
  pending: boolean;
}) {
  const { t } = useLocale();

  return (
    <>
    <div hidden aria-hidden="true">
      <input type="text" name="website_url" tabIndex={-1} autoComplete="off" />
    </div>
    <button
      type="submit"
      disabled={pending || !verified}
      className="inline-flex items-center justify-center rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
    >
      {pending ? t.common.submitting : label}
    </button>
    </>
  );
}
