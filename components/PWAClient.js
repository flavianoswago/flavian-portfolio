"use client";

import { useEffect } from "react";

export default function PWAClient() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    if (process.env.NODE_ENV !== "production") {
      const hadController = Boolean(navigator.serviceWorker.controller);
      Promise.all([
        navigator.serviceWorker.getRegistrations().then((registrations) =>
          Promise.all(registrations.map((registration) => registration.unregister()))
        ),
        window.caches.keys().then((keys) =>
          Promise.all(keys.filter((key) => key.startsWith("flavian-pwa-")).map((key) => window.caches.delete(key)))
        ),
      ]).then(() => {
        const reloadKey = "flavian-pwa-dev-cache-cleared";
        if (hadController && window.sessionStorage.getItem(reloadKey) !== "1") {
          window.sessionStorage.setItem(reloadKey, "1");
          window.location.reload();
        }
        if (!navigator.serviceWorker.controller) window.sessionStorage.removeItem(reloadKey);
      }).catch((error) => {
        console.error("Development service worker cleanup failed:", error);
      });
      return;
    }

    const register = () => {
      navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch((error) => {
        console.error("Service worker registration failed:", error);
      });
    };

    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });

    return () => window.removeEventListener("load", register);
  }, []);

  return null;
}
