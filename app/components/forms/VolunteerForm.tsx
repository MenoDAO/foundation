"use client";

import { useState } from "react";
import { WhatsAppLink } from "../WhatsAppLink";
import { useLocale } from "../../lib/locale";
import {
  ConsentBox,
  Field,
  FormStatus,
  SubmitButton,
  fieldClass,
  useFormSubmit,
} from "./FormPrimitives";

const optionalLicense = new Set(["chv", "student"]);

export function VolunteerForm() {
  const { t } = useLocale();
  const { status, onSubmit, verification, verified } = useFormSubmit("form-volunteer-intake");
  const [cadre, setCadre] = useState("");
  const f = t.forms.volunteer;
  const licenseRequired = cadre !== "" && !optionalLicense.has(cadre);

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <Field id="volunteer-fullName" label={f.name} required>
        <input id="volunteer-fullName" name="fullName" required className={fieldClass} />
      </Field>
      <Field id="volunteer-cadre" label={f.cadre} required>
        <select
          id="volunteer-cadre"
          name="cadre"
          required
          className={fieldClass}
          value={cadre}
          onChange={(e) => setCadre(e.target.value)}
        >
          <option value="" disabled>
            {t.common.selectCadre}
          </option>
          {t.forms.options.cadres.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </Field>
      <Field
        id="volunteer-license"
        label={f.license}
        required={licenseRequired}
        optional={!licenseRequired}
      >
        <input
          id="volunteer-license"
          name="license"
          required={licenseRequired}
          className={fieldClass}
        />
      </Field>
      <div className="grid gap-4 md:grid-cols-2">
        <Field id="volunteer-whatsapp" label={f.whatsapp} required>
          <input id="volunteer-whatsapp" name="whatsapp" type="tel" required className={fieldClass} />
        </Field>
        <Field id="volunteer-email" label={f.email} required>
          <input id="volunteer-email" name="email" type="email" required className={fieldClass} />
        </Field>
      </div>
      <Field id="volunteer-location" label={f.location} required>
        <input id="volunteer-location" name="location" required className={fieldClass} />
      </Field>
      <Field id="volunteer-availability" label={f.availability} required>
        <select id="volunteer-availability" name="availability" required className={fieldClass} defaultValue="">
          <option value="" disabled>
            {t.common.selectAvailability}
          </option>
          {t.forms.options.availability.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </Field>
      <label className="flex items-center gap-3 text-sm text-slate">
        <input type="checkbox" name="mentorship" className="accent-navy" />
        {f.mentorship}
      </label>
      <ConsentBox id="volunteer-dpa" name="dpa" label={t.common.dpaConsent} required />
      {verification}
      <FormStatus status={status === "submitting" ? "idle" : status} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SubmitButton verified={verified} label={t.involved.volunteerSubmit} pending={status === "submitting"} />
        <WhatsAppLink className="text-sm font-medium text-navy">
          {t.involved.whatsappVolunteer}
        </WhatsAppLink>
      </div>
    </form>
  );
}
