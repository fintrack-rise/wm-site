import { SITE_URL } from "@/lib/site";
import { TRENDS_APP_URL } from "@/lib/trends-app";

/** App Store listing for Within Market Trends (ascAppId). */
export const IOS_APP_STORE_URL = "https://apps.apple.com/app/id6818861274";

export const IOS_APP_ID = "6818861274";

/** Play listing for com.withinmarket.wmtrends. */
export const ANDROID_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.withinmarket.wmtrends";

/** Phone scan lands here and is sent to the store for that device. */
export const GET_APP_URL = `${SITE_URL}/get`;

export const WEB_APP_URL = TRENDS_APP_URL;

export const WEB_APP_BLURB = "Best for custom alerts, filters, and workflows.";

export type StorePlatform = "ios" | "android" | "web";

export function storeUrl(platform: StorePlatform): string {
  if (platform === "ios") return IOS_APP_STORE_URL;
  if (platform === "android") return ANDROID_PLAY_URL;
  return WEB_APP_URL;
}
