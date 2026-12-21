"use client";

import Link from "next/link";
import { useLocale } from "./lib/locale";
import { useHomeContent } from "./lib/use-home-content";
import { useFoundationSite } from "./lib/foundation-site";
import { ROUTES } from "./lib/constants";
import { TruthBadge } from "./components/TruthBadge";
import { Reveal } from "./components/Reveal";
import { FounderLetter } from "./components/FounderLetter";
import { HomeHero } from "./components/HomeHero";
import { MediaRibbon } from "./components/MediaRibbon";
import { IconArrowUpRight } from "./components/illustrations/HeroIcons";
import { AnimatedStat } from "./components/AnimatedStat";
import {
  IconAccess,
  IconBarrier,
  IconClinic,
  IconDisease,
  IconPool,
  IconSchool,
} from "./components/illustrations/Icons";

const challengeIcons = [IconDisease, IconBarrier, IconAccess];
const pillarIcons = [IconSchool, IconClinic, IconPool];


export default function HomePage() {
  const { t } = useLocale();
  const c = useHomeContent();
  const site = useFoundationSite();
  const impactLabel = t.nav.items.find(({ href }) => href === ROUTES.impact)?.label;

  const impactValues = [
    site?.impact.registeredMembers,
    site?.impact.peopleReached,
    site?.impact.peopleScreened,
    site?.impact.treatmentsDone,
    site?.impact.totalReferrals,
    site?.impact.campsConducted,
  ];

  return (
    <>
      <HomeHero />

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-20">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
            <h2 className="max-w-md text-balance text-3xl font-semibold tracking-tight text-navy md:text-4xl">
              {c.challengeTitle}
            </h2>
            <div className="divide-y divide-line border-y border-line">
              {c.challengeCards.map((card, i) => {
                const Icon = challengeIcons[i];
                return (
                  <article key={card.title} className="flex items-start gap-4 py-5">
                    <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-surface">
                      <Icon />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-navy">{card.title}</h3>
                      <p className="mt-1.5 max-w-prose text-base leading-relaxed text-slate">{card.body}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-20">
          <h2 className="text-3xl font-semibold tracking-tight text-navy md:text-4xl">{c.pillarsTitle}</h2>
          <p className="mt-3 max-w-prose text-base leading-relaxed text-slate">{t.work.intro}</p>
          <div className="mt-8 grid gap-y-6 md:grid-cols-3 md:gap-x-8">
            {c.pillars.map((pillar, i) => {
              const Icon = pillarIcons[i];
              return (
                <article key={pillar.title} className="flex flex-col items-start border-t border-line pt-5">
                  <span aria-hidden className="grid h-10 w-10 place-items-center rounded-lg bg-white">
                    <Icon />
                  </span>
                  <h3 className="mt-3 text-xl font-semibold leading-snug text-navy">{pillar.title}</h3>
                  <p className="mt-2 flex-1 text-base leading-relaxed text-slate">{pillar.body}</p>
                  <Link href={pillar.href}
                    className="mt-4 inline-flex min-h-11 items-center rounded text-sm font-semibold text-navy underline decoration-line underline-offset-4 hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
                    {pillar.cta}
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-navy py-12 text-white md:py-20" aria-labelledby="foundation-impact-title">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="foundation-impact-title" className="text-3xl font-semibold tracking-tight md:text-4xl">{impactLabel}</h2>
            <Link href={ROUTES.impact} className="rounded text-sm font-semibold text-gold-light underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              {t.impact.eyebrow}
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-6 lg:grid-cols-3">
            {t.impact.strip.map((stat, index) => (
              <div key={stat.label} className="border-t border-white/15 pt-6">
                <p className="text-4xl font-semibold tabular-nums text-gold-light md:text-5xl">
                  <AnimatedStat value={impactValues[index]} />
                </p>
                <p className="mt-1 text-sm font-medium text-white">{stat.label}</p>
                <p className="mt-1 text-sm text-white/85">{stat.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MediaRibbon />
      <FounderLetter />

      <section id="get-involved" className="scroll-mt-24 border-t border-line bg-card">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:px-6 md:py-20">
          <Reveal>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy md:text-4xl">
              {c.involvedTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate">
              {c.involvedBody}
            </p>
            <Link
              href={ROUTES.involved}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              {c.involvedCta}
              <IconArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <article className="relative h-full overflow-hidden rounded-2xl border border-line bg-white p-6">
              <div className="relative">
                <TruthBadge category="protocol" />
                <h3 className="mt-4 text-lg font-semibold text-navy md:text-xl">
                  {c.schoolTeaserTitle}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate">
                  {c.schoolTeaserBody}
                </p>
                <Link
                  href={`${ROUTES.involved}#pathway-schools`}
                  className="mt-5 inline-flex text-sm font-semibold text-clinical hover:text-navy"
                >
                  {c.schoolTeaserCta} →
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
