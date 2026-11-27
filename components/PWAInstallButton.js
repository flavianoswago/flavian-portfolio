"use client";

import { useEffect, useState } from "react";

function installInstructions() {
  if (!window.isSecureContext) {
    return "PWA installation requires a secure HTTPS connection. This local network address uses HTTP; open the HTTPS portfolio to install it.";
  }

  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isMac = /Macintosh|Mac OS X/i.test(ua);
  const isSafari = /Safari/i.test(ua) && !/Chrome|CriOS|Edg/i.test(ua);

  if (isIOS) {
    return "In Safari, tap Share, choose Add to Home Screen, then tap Add.";
  }
  if (isMac && isSafari) {
    return "In Safari on macOS Sonoma or later, choose File > Add to Dock, or use Share > Add to Dock.";
  }
  if (/Android/i.test(ua)) {
    return "In Chrome, open the three-dot menu and choose Install app or Add to Home screen.";
  }
  if (/Windows/i.test(ua)) {
    return "In Chrome or Edge, select the install icon in the address bar, or open the browser menu and choose Install this site as an app.";
  }
  if (isMac) {
    return "Use the install icon in your browser's address bar, or open its menu and choose Install app.";
  }
  return "Open this site in a browser that supports app installation, then choose Install app from the browser menu.";
}

export default function PWAInstallButton() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [instructions, setInstructions] = useState("");
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    setInstalled(isStandalone);

    const onBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const onInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
      setInstructions("");
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function handleInstall() {
    if (installed) {
      setInstructions("F.O. Digital Studio is already installed on this device.");
      return;
    }
    if (!installPrompt) {
      setInstructions(installInstructions());
      return;
    }
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    setInstallPrompt(null);
  }


  return (
    <>
      <button className="pwa-install-button" type="button" onClick={handleInstall}>
        Install app <span aria-hidden="true">↓</span>
      </button>
      {instructions && (
        <div className="pwa-install-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setInstructions("");
        }}>
          <section className="pwa-install-dialog" role="dialog" aria-modal="true" aria-labelledby="pwa-install-title">
            <button className="pwa-install-close" type="button" onClick={() => setInstructions("")} aria-label="Close install instructions">&times;</button>
            <p className="section-kicker">ADD TO YOUR DEVICE</p>
            <h2 id="pwa-install-title">{installed ? "Already installed" : "Install F.O. Digital Studio"}</h2>
            <p>{instructions}</p>
          </section>
        </div>
      )}
    </>
  );
}
