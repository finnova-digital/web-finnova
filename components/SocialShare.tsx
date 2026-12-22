"use client";

import { useState } from "react";
import { Share2, Link as LinkIcon, Check, Linkedin, MessageCircle, Twitter } from "lucide-react";

interface SocialShareProps {
  title: string;
  url?: string;
  labels: {
    share: string;
    copyLink: string;
    copied: string;
  };
}

export default function SocialShare({ title, url, labels }: SocialShareProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== "undefined" ? (url || window.location.href) : (url || "");
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const handleCopy = async () => {
    try {
      if (typeof window !== "undefined" && navigator?.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch (e) {
      console.error("Clipboard copy failed:", e);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-border/60 my-6">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        <Share2 className="w-3.5 h-3.5 text-accent" />
        <span>{labels.share}:</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {/* LinkedIn */}
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Compartir en LinkedIn"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-muted/60 hover:bg-[#0077b5] text-muted-foreground hover:text-white transition-all duration-200 border border-border/50 hover:border-transparent"
        >
          <Linkedin className="w-3.5 h-3.5" />
          <span>LinkedIn</span>
        </a>

        {/* WhatsApp */}
        <a
          href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Compartir en WhatsApp"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-muted/60 hover:bg-[#25D366] text-muted-foreground hover:text-white transition-all duration-200 border border-border/50 hover:border-transparent"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>

        {/* X (Twitter) */}
        <a
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Compartir en X"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-muted/60 hover:bg-black text-muted-foreground hover:text-white transition-all duration-200 border border-border/50 hover:border-transparent"
        >
          <Twitter className="w-3.5 h-3.5" />
          <span>X</span>
        </a>

        {/* Copiar enlace */}
        <button
          onClick={handleCopy}
          type="button"
          aria-label={labels.copyLink}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border ${
            copied
              ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
              : "bg-muted/60 hover:bg-accent hover:text-white text-muted-foreground border-border/50 hover:border-transparent"
          }`}
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <LinkIcon className="w-3.5 h-3.5" />}
          <span>{copied ? labels.copied : labels.copyLink}</span>
        </button>
      </div>
    </div>
  );
}
