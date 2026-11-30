"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

interface ImageLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  badges?: string[];
}

export default function ImageLightboxModal({
  isOpen,
  onClose,
  src,
  alt,
  title,
  subtitle,
  badges = [],
}: ImageLightboxModalProps) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-between p-3 sm:p-6 bg-black/95 backdrop-blur-xl animate-fade-in select-none"
      onClick={onClose}
    >
      {/* Top Bar: Title & Controls */}
      <div
        className="w-full max-w-6xl flex items-center justify-between gap-4 z-10 py-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse shrink-0" />
          <div className="truncate">
            <h3 className="text-white font-bold text-sm sm:text-base truncate font-heading tracking-wide">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs text-stone-400 truncate font-mono">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            title="Open full resolution in new tab"
            className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-mono transition-all flex items-center gap-1.5 border border-white/15"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
            <span className="hidden sm:inline">Original</span>
          </a>

          <button
            onClick={onClose}
            aria-label="Close image viewer"
            className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 hover:text-amber-200 border border-amber-500/40 text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Close</span>
            <span className="text-[10px] font-mono opacity-60 hidden sm:inline">(ESC)</span>
            <svg
              className="w-4 h-4 ml-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative flex-1 w-full max-w-6xl flex items-center justify-center my-auto p-1 sm:p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative max-h-[75vh] sm:max-h-[80vh] w-full h-full flex items-center justify-center">
          <Image
            src={src}
            alt={alt}
            width={1920}
            height={1080}
            priority
            unoptimized
            className="max-h-[75vh] sm:max-h-[80vh] w-auto max-w-full object-contain rounded-2xl shadow-2xl border border-white/10"
          />
        </div>
      </div>

      {/* Bottom Bar: Badges & Architectural Specs */}
      {badges.length > 0 && (
        <div
          className="w-full max-w-6xl flex flex-wrap items-center justify-center gap-2 z-10 py-2"
          onClick={(e) => e.stopPropagation()}
        >
          {badges.map((b, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-white/10 text-stone-300 border border-white/10 backdrop-blur-md"
            >
              {b}
            </span>
          ))}
        </div>
      )}
    </div>,
    document.body
  );
}
