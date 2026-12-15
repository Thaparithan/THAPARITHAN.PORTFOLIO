import React from "react";

interface BrandIconProps {
  className?: string;
}

export function WhatsAppBrandIcon({ className = "h-4 w-4" }: BrandIconProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/icons/whatsapp.svg"
      alt=""
      aria-hidden="true"
      className={`${className} shrink-0 object-contain`}
    />
  );
}

export function GmailBrandIcon({ className = "h-4 w-4" }: BrandIconProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/icons/gmail.svg"
      alt=""
      aria-hidden="true"
      className={`${className} shrink-0 object-contain`}
    />
  );
}

export function GitHubBrandIcon({ className = "h-4 w-4" }: BrandIconProps) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/icons/github.svg"
        alt=""
        aria-hidden="true"
        className={`${className} hidden shrink-0 object-contain dark:block`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/icons/github-dark.svg"
        alt=""
        aria-hidden="true"
        className={`${className} block shrink-0 object-contain dark:hidden`}
      />
    </>
  );
}

export function InstagramIcon({ className = "h-4 w-4" }: BrandIconProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/icons/instagram.svg"
      alt=""
      aria-hidden="true"
      className={`${className} shrink-0 object-contain`}
    />
  );
}

export function XSocialIcon({ className = "h-4 w-4" }: BrandIconProps) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/icons/x.svg"
        alt=""
        aria-hidden="true"
        className={`${className} hidden shrink-0 object-contain dark:block`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/icons/x-dark.svg"
        alt=""
        aria-hidden="true"
        className={`${className} block shrink-0 object-contain dark:hidden`}
      />
    </>
  );
}

export function FacebookIcon({ className = "h-4 w-4" }: BrandIconProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/icons/facebook.svg"
      alt=""
      aria-hidden="true"
      className={`${className} shrink-0 object-contain`}
    />
  );
}
