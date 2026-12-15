"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { LOGO_SQUARE_SIZE, LOGO_SQUARE_SRC } from "@/lib/brand";
import { AnimatedWave } from "./animated-wave";
import { ContactUs } from "./contact-us";
import { WEB_APP_BLURB, storeUrl, type StorePlatform } from "@/lib/store-links";
import { TRENDS_APP_URL } from "@/lib/trends-app";
import { wmTrack, wmTrackCta } from "@/lib/wm-analytics";

const productLinks: { name: string; href: string; external?: boolean }[] = [
  { name: "Product", href: "/#product" },
  { name: "How it works", href: "/#how-it-works" },
  { name: "Trends", href: TRENDS_APP_URL, external: true },
];

const appLinks: { name: string; platform: StorePlatform }[] = [
  { name: "iOS", platform: "ios" },
  { name: "Android", platform: "android" },
  { name: "Web app", platform: "web" },
];

export function FooterSection({ showApps = false }: { showApps?: boolean }) {
  const pathname = usePathname();

  return (
    <footer className="relative border-t border-foreground/10">
      <div className="pointer-events-none absolute inset-0 h-64 overflow-hidden opacity-20">
        <AnimatedWave />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="py-16 lg:py-24">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-6 lg:gap-8">
            <div className="md:col-span-3">
              <a
                href="/"
                className="mb-6 inline-flex items-center gap-2"
                onClick={() => wmTrack("wm_site_footer_logo_click", { pathname })}
              >
                <Image
                  src={LOGO_SQUARE_SRC}
                  alt="Within Market"
                  width={LOGO_SQUARE_SIZE}
                  height={LOGO_SQUARE_SIZE}
                  className="h-36 w-36"
                />
              </a>

              <p className="mb-8 max-w-xs leading-relaxed text-muted-foreground">
                Within Market turns your investment philosophy into a continuously working AI investment strategy.
              </p>
            </div>

            <div>
              <h3 className="mb-6 text-sm font-medium">Product</h3>
              <ul className="space-y-4">
                {productLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      {...(link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      onClick={() =>
                        wmTrack("wm_site_footer_link_click", {
                          pathname,
                          category: "Product",
                          label: link.name,
                          href: link.href,
                        })
                      }
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {showApps ? (
              <div>
                <h3 className="mb-6 text-sm font-medium">Get the app</h3>
                <ul className="space-y-4">
                  {appLinks.map((link) => (
                    <li key={link.platform}>
                      <a
                        href={storeUrl(link.platform)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={link.platform === "web" ? WEB_APP_BLURB : undefined}
                        onClick={() =>
                          wmTrackCta({
                            cta_label: link.platform === "web" ? "continue_on_web" : `get_app_${link.platform}`,
                            section: "footer",
                            pathname,
                            destination: storeUrl(link.platform),
                            platform: link.platform,
                          })
                        }
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div>
              <h3 className="mb-6 text-sm font-medium">Company</h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="/support"
                    onClick={() =>
                      wmTrack("wm_site_footer_link_click", {
                        pathname,
                        category: "Company",
                        label: "Support",
                        href: "/support",
                      })
                    }
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Support
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy"
                    onClick={() =>
                      wmTrack("wm_site_footer_link_click", {
                        pathname,
                        category: "Company",
                        label: "Privacy",
                        href: "/privacy",
                      })
                    }
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <ContactUs
                    buttonLabel="Contact"
                    buttonClassName="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  />
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-foreground/10 py-8 md:flex-row">
          <p className="text-sm text-muted-foreground">2026 Within Market Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
