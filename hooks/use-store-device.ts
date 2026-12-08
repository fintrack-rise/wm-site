"use client";

import { useEffect, useState } from "react";

export type StoreDevice = "ios" | "android" | "desktop";

export function detectStoreDevice(userAgent: string): StoreDevice {
  if (/iPhone|iPad|iPod/i.test(userAgent)) return "ios";
  if (/Android/i.test(userAgent)) return "android";
  return "desktop";
}

/** Desktop until the browser user agent is known, so the first paint is not a phone chooser. */
export function useStoreDevice(): StoreDevice {
  const [device, setDevice] = useState<StoreDevice>("desktop");

  useEffect(() => {
    setDevice(detectStoreDevice(navigator.userAgent));
  }, []);

  return device;
}
