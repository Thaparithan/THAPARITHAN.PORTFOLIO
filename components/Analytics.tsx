import Script from "next/script";

/**
 * Privacy-conscious analytics integration (zero cookies, disabled unless configured via env).
 * Supports Plausible or Umami without leaking any secrets.
 */
export function PrivacyAnalytics() {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim();
  const umamiId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim();
  const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL?.trim();

  return (
    <>
      {plausibleDomain && (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      )}
      {umamiId && umamiSrc && (
        <Script
          defer
          data-website-id={umamiId}
          src={umamiSrc}
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
