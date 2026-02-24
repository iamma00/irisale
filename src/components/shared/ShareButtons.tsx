"use client";

import { useState } from "react";
import { Share2, Link2, Twitter, Facebook, CheckCircle } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url?: string;
  className?: string;
}

export function ShareButtons({
  title,
  url,
  className = "",
}: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl =
    typeof window !== "undefined" ? url || window.location.href : "";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const input = document.createElement("input");
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareTwitter = () => {
    const text = encodeURIComponent(`${title} — Read on Irisale`);
    const link = encodeURIComponent(shareUrl);
    window.open(
      `https://twitter.com/intent/tweet?text=${text}&url=${link}`,
      "_blank",
      "noopener",
    );
  };

  const shareFacebook = () => {
    const link = encodeURIComponent(shareUrl);
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${link}`,
      "_blank",
      "noopener",
    );
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url: shareUrl });
      } catch {
        // User cancelled
      }
    }
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {typeof navigator !== "undefined" && "share" in navigator && (
        <button
          onClick={nativeShare}
          className="p-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-muted hover:text-text transition-colors"
          aria-label="Share"
          title="Share"
        >
          <Share2 className="size-4" />
        </button>
      )}
      <button
        onClick={copyLink}
        className={`p-2.5 rounded-xl transition-colors ${
          copied
            ? "bg-success/10 text-success"
            : "bg-surface-container hover:bg-surface-container-high text-muted hover:text-text"
        }`}
        aria-label={copied ? "Link copied" : "Copy link"}
        title={copied ? "Copied!" : "Copy link"}
      >
        {copied ? (
          <CheckCircle className="size-4" />
        ) : (
          <Link2 className="size-4" />
        )}
      </button>
      <button
        onClick={shareTwitter}
        className="p-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-muted hover:text-text transition-colors"
        aria-label="Share on Twitter"
        title="Share on Twitter"
      >
        <Twitter className="size-4" />
      </button>
      <button
        onClick={shareFacebook}
        className="p-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-muted hover:text-text transition-colors"
        aria-label="Share on Facebook"
        title="Share on Facebook"
      >
        <Facebook className="size-4" />
      </button>
    </div>
  );
}
