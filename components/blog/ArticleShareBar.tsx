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
    <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
      <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-heading)]">
        <Share2 className="h-4 w-4 text-[#00E5FF]" />
        <span>{ui.blog.shareTitle}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3.5 py-2 font-mono text-xs text-[var(--text-heading)] transition hover:border-cyan-400/50"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#10B981]" />
              <span className="text-[#10B981]">{ui.blog.copied}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>{ui.blog.copyLink}</span>
            </>
          )}
        </button>

        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3.5 py-2 font-mono text-xs text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
        >
          LinkedIn
        </a>

        <a
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3.5 py-2 font-mono text-xs text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
        >
          X / Twitter
        </a>

        <a
          href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
