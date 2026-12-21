"use client";

import { useLocale } from "../lib/locale";

export function Disclaimer() {
  const { t } = useLocale();
  const { regionLabel, legalTitle, legal, clinicalTitle, clinical, privacyTitle, privacy } =
    t.disclaimers;

  return (
    <section aria-label={regionLabel} className="border-t border-[#D8DCEB]/60 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1fr_1.6fr_1fr] md:px-6">
        <DisclaimerBlock title={legalTitle} body={legal} />
        <DisclaimerBlock title={clinicalTitle} body={clinical} />
        <DisclaimerBlock title={privacyTitle} body={privacy} />
      </div>
    </section>
  );
}

function DisclaimerBlock({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h2 className="text-base font-semibold text-navy">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate">{body}</p>
    </div>
  );
}
