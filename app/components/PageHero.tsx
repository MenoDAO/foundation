import type { ReactNode } from "react";
import { Eyebrow } from "./TruthBadge";
import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  subhead,
  actions,
}: {
  eyebrow: string;
  title: string;
  subhead?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="border-b border-[#D8DCEB]/60 bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-6 md:py-20">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-3 max-w-[28ch] text-balance text-4xl font-semibold tracking-tight text-navy md:text-[3.5rem] md:leading-[1.08]">
            {title}
          </h1>
          {subhead ? (
            <p className="mt-5 max-w-[64ch] text-lg leading-relaxed text-slate">
              {subhead}
            </p>
          ) : null}
          {actions && <div className="mt-6">{actions}</div>}
        </Reveal>
      </div>
    </header>
  );
}
