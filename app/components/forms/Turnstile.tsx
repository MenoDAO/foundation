"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "../../lib/locale";

type Widget = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};

export function Turnstile({ action, onToken }: {
  action: string;
  onToken: (token: string) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const { locale } = useLocale();

  useEffect(() => {
    const widget = (window as Window & { turnstile?: Widget }).turnstile;
    if (!ready || !container.current || !widget) return;
    let active = true;
    const fail = () => {
      if (active) {
        onToken("");
        setFailed(true);
      }
    };
    try {
      const id = widget.render(container.current, {
        sitekey: "0x4AAAAAADP7cYfb4pOvUnrL",
        action,
        size: "flexible",
        "response-field": false,
        callback: (token: string) => {
          if (active) {
            setFailed(false);
            onToken(token);
          }
        },
        "expired-callback": () => active && onToken(""),
        "error-callback": fail,
        "timeout-callback": fail,
        "refresh-expired": "auto",
        "refresh-timeout": "auto",
      });
      return () => {
        active = false;
        widget.remove(id);
      };
    } catch {
      fail();
    }
  }, [ready, action, onToken]);

  useEffect(() => {
    if (ready) return;
    const timeout = window.setTimeout(() => setFailed(true), 15000);
    return () => window.clearTimeout(timeout);
  }, [ready]);

  return (
    <div className="min-w-0">
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onLoad={() => setReady(true)} onReady={() => setReady(true)} onError={() => setFailed(true)} />
      <div ref={container} className="min-h-16" />
      {failed && <p role="alert" className="text-sm text-navy">
        {locale === "sw" ? "Uthibitishaji umeshindikana. Ruhusu Cloudflare au tutumie barua pepe." :
          "Verification failed. Allow Cloudflare in your browser or email us directly."}
      </p>}
    </div>
  );
}
