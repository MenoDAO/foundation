"use client";

import Link from "next/link";
import { useLocale } from "../lib/locale";
import { MENODAO_APP_URL, ROUTES } from "../lib/constants";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { TruthBadge } from "../components/TruthBadge";
import { WhatsAppLink } from "../components/WhatsAppLink";
import { IconArrowUpRight } from "../components/illustrations/HeroIcons";

export default function MenodaoPage() {
  const { t } = useLocale();
  const c = t.menodao;
  const tryAppLink = (
    <a
      href={MENODAO_APP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
    >
      {c.tryAppCta}
      <IconArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
    </a>
  );

  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.h1}
        subhead={c.subhead}
        actions={tryAppLink}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-20">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-3xl font-semibold tracking-tight text-navy md:text-4xl">
                {c.rulesTitle}
              </h2>
              <TruthBadge category="pilot" />
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#D8DCEB]/60">
              <table className="w-full text-left text-sm md:text-base">
                <thead className="bg-card text-navy">
                  <tr>
                    <th className="px-4 py-3 font-semibold">{t.common.componentLabel}</th>
                    <th className="px-4 py-3 font-semibold">{t.common.specificationLabel}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.rules.map((row) => (
                    <tr key={row.component} className="border-t border-[#D8DCEB]/60">
                      <td className="px-4 py-3 font-medium text-navy">{row.component}</td>
                      <td className="px-4 py-3 text-slate">{row.specification}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-[#D8DCEB]/60 bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-20">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight text-navy md:text-4xl">{c.flowTitle}</h2>
          </Reveal>
          <ol className="mt-8 grid gap-5 md:grid-cols-2">
            {c.flow.map((step, i) => (
              <Reveal
                key={step.title}
                delay={i * 80}
                as="li"
                className="h-full rounded-2xl border border-[#D8DCEB]/60 bg-white p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#865009]">
                  {t.common.stepLabel} {i + 1}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-navy md:text-xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-20">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight text-navy md:text-4xl">
              {c.safeguardsTitle}
            </h2>
            <ul className="mt-6 space-y-4">
              {c.safeguards.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-[#D8DCEB]/60 bg-card px-5 py-4 text-base leading-relaxed text-slate"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              {tryAppLink}
              <Link
                href={ROUTES.impact}
                className="inline-flex items-center justify-center rounded-xl border border-navy/25 px-5 py-3 text-sm font-semibold text-navy"
              >
                {c.pilotCta}
              </Link>
              <WhatsAppLink className="text-sm font-semibold text-navy">
                {c.deskCta}
              </WhatsAppLink>
            </div>
            <p className="mt-3 text-xs text-slate">{c.tryAppCaption}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
