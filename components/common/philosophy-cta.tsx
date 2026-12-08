"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContinueOnWeb, StoreBadge } from "@/components/common/app-choices";
import { GetAppDialog } from "@/components/common/get-app-dialog";
import { useStoreDevice } from "@/hooks/use-store-device";
import { storeUrl } from "@/lib/store-links";
import { wmTrackCta } from "@/lib/wm-analytics";

export function PhilosophyCta({
  section,
  secondary,
}: {
  section: string;
  secondary?: ReactNode;
}) {
  const pathname = usePathname();
  const device = useStoreDevice();
  const [chooserOpen, setChooserOpen] = useState(false);

  const start = () => {
    if (device === "desktop") {
      wmTrackCta({
        cta_label: "start_with_philosophy",
        section,
        pathname,
        platform: "chooser",
      });
      setChooserOpen(true);
      return;
    }
    const destination = storeUrl(device);
    wmTrackCta({
      cta_label: "start_with_philosophy",
      section,
      pathname,
      destination,
      platform: device,
    });
    window.location.assign(destination);
  };

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <Button
          size="lg"
          className="group h-14 rounded-full bg-foreground px-8 text-base text-background hover:bg-foreground/90"
          onClick={start}
        >
          Start with your investment philosophy
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
        {device === "ios" ? <StoreBadge platform="ios" section={section} /> : null}
        {device === "android" ? <StoreBadge platform="android" section={section} /> : null}
        {secondary}
      </div>
      <ContinueOnWeb section={section} />
      <p className="text-sm text-muted-foreground">Available on iOS, Android, and web.</p>
      <GetAppDialog open={chooserOpen} onOpenChange={setChooserOpen} section={section} />
    </div>
  );
}
