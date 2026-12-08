"use client";

import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useStoreDevice } from "@/hooks/use-store-device";
import { WEB_APP_BLURB, storeUrl, type StorePlatform } from "@/lib/store-links";
import { wmTrackCta } from "@/lib/wm-analytics";

function trackAndOpen(section: string, platform: StorePlatform, pathname: string | null) {
  const destination = storeUrl(platform);
  wmTrackCta({
    cta_label: platform === "web" ? "continue_on_web" : `get_app_${platform}`,
    section,
    pathname,
    destination,
    platform,
  });
  window.open(destination, "_blank", "noopener,noreferrer");
}

function StoreMark({ platform }: { platform: "ios" | "android" }) {
  if (platform === "ios") {
    return (
      <svg viewBox="0 0 16 16" aria-hidden className="h-4 w-4 fill-current">
        <path d="M11.2 8.4c0-1.7 1.4-2.5 1.5-2.6-.8-1.2-2.1-1.3-2.5-1.4-1.1-.1-2.1.6-2.6.6s-1.4-.6-2.3-.6c-1.2 0-2.3.7-2.9 1.7-1.2 2.1-.3 5.3.9 7 .6.8 1.3 1.8 2.2 1.7.9 0 1.2-.6 2.3-.6s1.4.6 2.3.6 1.5-.8 2.1-1.7c.7-.9 1-1.8 1-1.9-.1 0-1.9-.7-1.9-2.8zM9.7 3.8c.5-.6.8-1.4.7-2.3-.7 0-1.6.5-2.1 1.1-.5.5-.9 1.4-.8 2.2.8.1 1.6-.4 2.2-1z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="h-4 w-4 fill-current">
      <path d="M2.2 1.4 9.2 8 2.2 14.6c-.3-.2-.5-.6-.5-1.1V2.5c0-.5.2-.9.5-1.1zm8 7.4 1.6 1.5-6.3 3.6 4.7-5.1zm1.8-1.7 1.5.9c.4.2.4.8 0 1.1l-1.3.7-1.7-1.6 1.5-1.1zM5.5 2.1 11.8 5.7 9.2 8 5.5 2.1z" />
    </svg>
  );
}

export function StoreBadge({
  platform,
  section,
  className = "",
}: {
  platform: "ios" | "android";
  section: string;
  className?: string;
}) {
  const pathname = usePathname();
  return (
    <button
      type="button"
      onClick={() => trackAndOpen(section, platform, pathname)}
      className={`inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-3 text-left text-background ${className}`}
    >
      <StoreMark platform={platform} />
      <span className="leading-tight">
        <span className="block font-mono text-[9px] uppercase tracking-wide opacity-70">
          {platform === "ios" ? "Download on the" : "Get it on"}
        </span>
        <span className="block text-sm font-medium">{platform === "ios" ? "App Store" : "Google Play"}</span>
      </span>
    </button>
  );
}

export function StorePair({ section }: { section: string }) {
  const device = useStoreDevice();
  if (device === "ios") {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <StoreBadge platform="ios" section={section} />
        <OtherStore platform="android" section={section} />
      </div>
    );
  }
  if (device === "android") {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <StoreBadge platform="android" section={section} />
        <OtherStore platform="ios" section={section} />
      </div>
    );
  }
  return (
    <div className="flex flex-wrap gap-3">
      <StoreBadge platform="ios" section={section} />
      <StoreBadge platform="android" section={section} />
    </div>
  );
}

function OtherStore({ platform, section }: { platform: "ios" | "android"; section: string }) {
  const pathname = usePathname();
  const label = platform === "ios" ? "Also on iPhone" : "Also on Android";
  return (
    <button
      type="button"
      onClick={() => trackAndOpen(section, platform, pathname)}
      className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
    >
      {label}
    </button>
  );
}

export function ContinueOnWeb({ section, className = "" }: { section: string; className?: string }) {
  const pathname = usePathname();
  return (
    <button
      type="button"
      title={WEB_APP_BLURB}
      onClick={() => trackAndOpen(section, "web", pathname)}
      className={`group inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground ${className}`}
    >
      Prefer the web? Continue on web
      <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
    </button>
  );
}

export function AppChoices({ section }: { section: string }) {
  const pathname = usePathname();
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1 space-y-2">
          <ChoiceRow
            title="iPhone"
            body="Within Market Trends on the App Store."
            onClick={() => trackAndOpen(section, "ios", pathname)}
          />
          <ChoiceRow
            title="Android"
            body="Within Market Trends on Google Play."
            onClick={() => trackAndOpen(section, "android", pathname)}
          />
        </div>
        <img
          src="/get-app-qr.svg"
          alt="QR code that opens the App Store or Google Play"
          width={112}
          height={112}
          className="hidden h-28 w-28 shrink-0 rounded-md border border-foreground/10 bg-white sm:block"
        />
      </div>
      <button
        type="button"
        onClick={() => trackAndOpen(section, "web", pathname)}
        className="w-full rounded-xl border border-foreground/15 px-4 py-3 text-left transition-colors hover:bg-foreground/5"
      >
        <span className="block text-sm font-medium">Web app</span>
        <span className="mt-0.5 block text-sm text-muted-foreground">{WEB_APP_BLURB}</span>
      </button>
    </div>
  );
}

function ChoiceRow({ title, body, onClick }: { title: string; body: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-xl border border-foreground/15 px-4 py-3 text-left transition-colors hover:bg-foreground/5"
    >
      <span className="block text-sm font-medium">{title}</span>
      <span className="mt-0.5 block text-sm text-muted-foreground">{body}</span>
    </button>
  );
}
