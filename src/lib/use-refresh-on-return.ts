"use client";

import { useEffect, useRef } from "react";
import { onReturnToApp } from "@/lib/refresh-on-return";

/** Re-runs the latest `refresh` each time the user comes back to the app. */
export function useRefreshOnReturn(refresh: () => void) {
  const latest = useRef(refresh);
  useEffect(() => {
    latest.current = refresh;
  });
  useEffect(() => onReturnToApp(document, () => latest.current()), []);
}
