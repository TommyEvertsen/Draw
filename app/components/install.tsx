"use client";
import { BsDownload } from "react-icons/bs";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
}

export default function Install() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      void navigator.serviceWorker.register("/sw.js", {
        scope: "/",
        updateViaCache: "none",
      });
    }

    const installed =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean(
        (window.navigator as Navigator & { standalone?: boolean }).standalone,
      );

    setIsStandalone(installed);
    setIsIOS(
      /iPad|iPhone|iPod/.test(window.navigator.userAgent) &&
        !("MSStream" in window),
    );

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsStandalone(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const installApp = async () => {
    if (!deferredPrompt) {
      return;
    }

    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  };

  if (isStandalone) {
    return null;
  }

  return (
    <div className="">
      <div className="">
        <p>test</p>
        {deferredPrompt && (
          <button
            type="button"
            className="border rounded-sm bg-slate-300 text-slate-700 hover:bg-slate-400  py-1 px-2 flex items-center gap-1.5  cursor-pointer"
            onClick={installApp}
          >
            Install app
            <BsDownload />
          </button>
        )}

        {isIOS && (
          <p className="mt-2 text-sm">
            On iOS, tap Share ⎋ and choose <strong>Add to Home Screen</strong>.
          </p>
        )}

        {!deferredPrompt && !isIOS && <p className="mt-2 text-sm"></p>}
      </div>
    </div>
  );
}
