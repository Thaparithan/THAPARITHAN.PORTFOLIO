"use client";

import React, { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";

export function ArticleShareBar({ title, url }: { title: string; url: string }) {
  const { ui } = useLocale();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
      <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
        <Share2 className="h-3.5 w-3.5" />
        <span>{ui.blog.shareTitle}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 font-mono text-xs text-[var(--text-heading)] transition-colors hover:border-[var(--border-glow)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span>{ui.blog.copied}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              <span>{ui.blog.copyLink}</span>
            </>
          )}
        </button>

        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 font-mono text-xs text-[var(--text-body)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
        >
          LinkedIn
        </a>

        <a
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 font-mono text-xs text-[var(--text-body)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
        >
          X
        </a>

        <a
          href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 font-mono text-xs text-[var(--text-body)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
