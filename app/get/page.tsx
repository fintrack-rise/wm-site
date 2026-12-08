import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AppChoices } from "@/components/common/app-choices";
import { ANDROID_PLAY_URL, IOS_APP_STORE_URL } from "@/lib/store-links";

export const metadata: Metadata = {
  title: "Get the app — Within Market",
  robots: { index: false, follow: false },
};

export default async function GetAppPage() {
  const ua = (await headers()).get("user-agent") ?? "";
  if (/iPhone|iPad|iPod/i.test(ua)) redirect(IOS_APP_STORE_URL);
  if (/Android/i.test(ua)) redirect(ANDROID_PLAY_URL);

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-6 py-16">
      <h1 className="mb-2 font-display text-4xl tracking-tight">Get the app</h1>
      <p className="mb-8 text-muted-foreground">
        Scan the code with your phone. It opens the App Store or Google Play. The web app stays here for a larger workspace.
      </p>
      <AppChoices section="get_page" />
    </main>
  );
}
