"use client";

import Link from "next/link";
import { ROUTES } from "../lib/constants";
import { useHomeContent } from "../lib/use-home-content";
import {
  useFoundationHero,
  useFoundationMediaItems,
} from "../lib/foundation-site";
import { HeroMediaStage } from "./HeroMediaStage";
import { WhatsAppLink } from "./WhatsAppLink";
import { IconArrowRight, IconArrowUpRight } from "./illustrations/HeroIcons";

export function HomeHero() {
  const c = useHomeContent();
  const h = c.hero;
  const hero = useFoundationHero();
  const mediaItems = useFoundationMediaItems();

  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative overflow-hidden bg-surface"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-6">
        <div className="grid gap-8 pb-8 pt-9 sm:pt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-14 lg:pb-12 lg:pt-14">
          <div>
            <h1
              id="home-hero-title"
              className="text-balance text-[2.35rem] font-semibold leading-[1.06] tracking-[-0.035em] text-navy sm:text-[3.15rem] lg:text-[3.5rem] xl:text-[3.9rem]"
            >
              {c.h1}
            </h1>

            <p className="mt-5 max-w-[34rem] text-base leading-[1.7] text-slate sm:mt-6 sm:text-base">
              {c.subhead}
            </p>

            <div className="mt-7 grid gap-2.5 min-[420px]:flex min-[420px]:flex-wrap">
              <a
                href="#get-involved"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-gold px-5 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                {c.primaryCta}
                <IconArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={`${ROUTES.involved}#pathway-schools`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-navy/25 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors duration-200 hover:border-navy/60 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                {c.secondaryCta}
                <IconArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="min-w-0">
            <HeroMediaStage hero={hero} items={mediaItems} />
          </div>
        </div>

        <div className="border-t border-line py-6">
          <h2 className="text-sm font-semibold text-navy">
            {h.standardsLabel}
          </h2>

          <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-3">
            {h.standards.map((item, i) => (
              <div
                key={item.label}
                className={`flex gap-3 ${i === 0 ? "" : "sm:border-l sm:border-line sm:pl-8"}`}
              >
                <div>
                  <dt className="text-sm font-semibold text-navy">{item.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate">
                    {item.detail}
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-col gap-2 border-t border-line pt-4 text-sm leading-relaxed text-slate sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-6 sm:gap-y-1">
            <p>
              {c.tertiaryLead}{" "}
              <WhatsAppLink className="font-medium text-navy underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-clinical focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-surface">
                {c.tertiaryLink}
              </WhatsAppLink>
            </p>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
              <span>Non-profit Company Limited by Guarantee</span>
              <span aria-hidden className="h-3 w-px bg-line" />
              <span>{h.location}</span>
            </p>
          </div>
        </div>
      </div>

      <nav aria-label={h.continuumLabel} className="relative border-t border-line bg-white/60">
        <ol className="mx-auto grid max-w-7xl sm:grid-cols-2 px-5 md:grid-cols-4 md:px-6">
          {h.continuum.map((step, i) => {
            const dividers =
              i === 0
                ? ""
                : i === 1
                  ? "border-t sm:border-t-0 sm:border-l border-line sm:pl-4 md:pl-6"
                  : i === 2
                    ? "border-t border-line md:border-t-0 md:border-l md:pl-6"
                    : "sm:border-l border-t border-line sm:pl-4 md:border-t-0 md:pl-6";
            return (
              <li key={step.step} className={`py-5 pr-4 md:py-6 md:pr-6 ${dividers}`}>
                <Link
                  href={step.href}
                  className="group block rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <span className="flex items-baseline gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy/5 text-[10px] font-semibold tabular-nums text-clinical">
                      {step.step}
                    </span>
                    <span className="text-sm font-semibold text-navy transition-colors duration-200 group-hover:text-clinical group-focus-visible:text-clinical">
                      {step.title}
                    </span>
                  </span>
                  <span className="mt-1 block pl-8 text-sm leading-snug text-slate">
                    {step.detail}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
    </section>
  );
}
