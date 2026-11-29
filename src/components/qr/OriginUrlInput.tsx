"use client";

import { useEffect, useState } from "react";
import { Globe, Check, RefreshCcw } from "lucide-react";
import { useDiningStore } from "@/lib/store/diningStore";

const ENV_ORIGIN =
  typeof process !== "undefined" ? process.env.NEXT_PUBLIC_DEMO_ORIGIN : undefined;

const sanitize = (raw: string): string => {
  let s = raw.trim();
  if (!s) return s;
  if (!/^https?:\/\//i.test(s)) s = `http://${s}`;
  return s.replace(/\/+$/, "");
};

export function OriginUrlInput() {
  const originUrl = useDiningStore((s) => s.originUrl);
  const setOriginUrl = useDiningStore((s) => s.setOriginUrl);

  const [draft, setDraft] = useState<string>("");
  const [saved, setSaved] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- SSR-safe hydration guard
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (originUrl) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync persisted value into local draft
      setDraft(originUrl);
      return;
    }
    const inferred = ENV_ORIGIN ?? window.location.origin;
    const cleaned = sanitize(inferred);
    setDraft(cleaned);
    setOriginUrl(cleaned);
  }, [hydrated, originUrl, setOriginUrl]);

  const save = () => {
    const cleaned = sanitize(draft);
    if (!cleaned) return;
    setOriginUrl(cleaned);
    setDraft(cleaned);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1500);
  };

  const useCurrent = () => {
    const cleaned = sanitize(window.location.origin);
    setOriginUrl(cleaned);
    setDraft(cleaned);
  };

  return (
    <section className="rounded-sm border border-edge bg-panel p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label
            htmlFor="demo-origin"
            className="flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.3em] text-gold"
          >
            <Globe size={12} /> Demo origin URL
          </label>
          <p className="mt-1 font-sans text-xs text-muted">
            Paste the public URL your phone will hit. QR codes encode{" "}
            <code className="text-gold">&lt;origin&gt;/dining?table=NN</code>.
            Persisted locally.
          </p>
          <input
            id="demo-origin"
            type="url"
            inputMode="url"
            autoComplete="off"
            spellCheck={false}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={hydrated ? "https://your-deploy.vercel.app" : ""}
            className="mt-3 w-full rounded-sm border border-edge bg-cocoa px-3 py-2 font-sans text-sm text-paper outline-none transition-colors focus:border-gold"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={useCurrent}
            className="inline-flex items-center gap-2 rounded-sm border border-edge px-3 py-2 font-sans text-xs uppercase tracking-[0.2em] text-muted hover:border-gold hover:text-gold"
          >
            <RefreshCcw size={12} /> Current
          </button>
          <button
            type="button"
            onClick={save}
            className="inline-flex items-center gap-2 rounded-sm border border-gold bg-gold/10 px-4 py-2 font-sans text-xs uppercase tracking-[0.2em] text-gold hover:bg-gold/20"
          >
            {saved ? <Check size={12} /> : null}
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </section>
  );
}
