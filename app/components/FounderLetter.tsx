"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale } from "../lib/locale";
import { useHomeContent } from "../lib/use-home-content";
import {
  useFoundationFounderVideo,
  useFoundationSite,
} from "../lib/foundation-site";
import { ROUTES } from "../lib/constants";
import { Eyebrow } from "./TruthBadge";
import { Reveal } from "./Reveal";
import { SpeedVideo } from "./SpeedVideo";
import { IconArrowUpRight } from "./illustrations/HeroIcons";

export function FounderLetter() {
  const { t } = useLocale();
  const c = useHomeContent();
  const photoUrl = useFoundationSite()?.founderPhotoUrl ?? null;
  const founderVideo = useFoundationFounderVideo();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [photoUrl]);

  const showPhoto = Boolean(photoUrl) && !failed;
  const videoLabels = {
    video: t.home.hero.videoLabel,
    play: t.home.hero.play,
    pause: t.home.hero.pause,
    mute: t.home.hero.mute,
    unmute: t.home.hero.unmute,
    speed: t.home.hero.speed,
  };

  return (
    <section id="founders-letter" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-20">
        <Reveal>
          <article className="grid items-center gap-8 rounded-xl bg-sand p-6 md:grid-cols-[2fr_3fr] md:gap-12 md:p-12">
            <div>
              {founderVideo.videoUrl ? (
                <figure>
                  <SpeedVideo
                    key={founderVideo.videoUrl}
                    src={founderVideo.videoUrl}
                    poster={founderVideo.posterUrl}
                    playbackRate={founderVideo.playbackRate}
                    autoplay={false}
                    muted={founderVideo.muted}
                    loop={false}
                    labels={videoLabels}
                    className="aspect-[4/5] w-full rounded-2xl border border-line"
                  />
                  {founderVideo.caption ? (
                    <figcaption className="mt-3 text-center text-[11px] font-medium text-slate">
                      {founderVideo.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ) : showPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={photoUrl ?? undefined}
                  alt={c.letterPhotoAlt}
                  onError={() => setFailed(true)}
                  className="mx-auto aspect-[4/5] w-full max-w-xs rounded-xl object-cover"
                />
              ) : (
                <Eyebrow>{c.letterEyebrow}</Eyebrow>
              )}
              {!founderVideo.videoUrl && !showPhoto && (
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy md:text-4xl">
                  {c.letterTitle}
                </h2>
              )}
            </div>
            <div>
              {(founderVideo.videoUrl || showPhoto) && (
                <h2 className="mb-5 text-3xl font-semibold tracking-tight text-navy md:text-4xl">
                  {c.letterTitle}
                </h2>
              )}
              <p className="text-lg leading-relaxed text-slate">
                {c.letterSummary || c.letterBody}
              </p>
              <p className="mt-5 font-semibold text-navy">{c.letterName}</p>
              <p className="text-sm text-slate">{c.letterRole}</p>
              <Link
                href={`${ROUTES.story}#founders-letter`}
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-clinical transition-colors hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical focus-visible:ring-offset-2"
              >
                {t.story.ctaLetter}
                <IconArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
