"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";
import { getStoredConsent, setStoredConsent } from "@/lib/consent/cookie-consent";

/**
 * Blocks analytics/advertising scripts (GA, Meta Pixel) until the visitor
 * accepts. Declining still allows full site use — only tracking is skipped.
 *
 * Non-blocking bottom bar on every size: the page stays readable and clickable
 * while it is open. Sits above the HubSpot chat bubble (z-index 9990).
 */
export const CookieConsentBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (getStoredConsent() === null) {
      setVisible(true);
    }
  }, []);

  const handleChoice = (accepted: boolean) => {
    setStoredConsent(accepted ? "accepted" : "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[9995] p-3 sm:p-6"
    >
      <div className="pointer-events-auto w-full sm:max-w-3xl mx-auto rounded-xl border-2 border-primary/20 bg-background shadow-2xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
        <div className="flex items-start gap-3 flex-1">
          <Cookie className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We use cookies for site analytics and advertising. Read our{" "}
              <Link href="/privacy-policy" className="text-primary hover:underline">
                Privacy Policy
              </Link>{" "}
              for details.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
          <Button variant="outline" size="sm" className="h-11 flex-1 sm:h-9 sm:flex-none" onClick={() => handleChoice(false)}>
            Decline
          </Button>
          <Button size="sm" className="h-11 flex-1 sm:h-9 sm:flex-none" onClick={() => handleChoice(true)}>
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
};
