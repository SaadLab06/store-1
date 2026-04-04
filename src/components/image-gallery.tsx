"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { getOptimizedImageUrl } from "@/lib/cloudinary";

interface ImageGalleryProps {
  images: string[];
  alt: string;
}

function CameraPlaceholder() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-muted">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-16 w-16 text-border"
        aria-hidden="true"
      >
        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    </div>
  );
}

export function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border">
        <CameraPlaceholder />
      </div>
    );
  }

  const mainImageUrl = getOptimizedImageUrl(images[selectedIndex], 800);

  if (images.length === 1) {
    return (
      <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-muted">
        <Image
          src={mainImageUrl}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain"
          priority
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-muted">
        <Image
          src={mainImageUrl}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain"
          priority
        />
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {images.map((img, index) => {
          const thumbUrl = getOptimizedImageUrl(img, 200);
          const isActive = index === selectedIndex;
          return (
            <button
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={cn(
                "relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border-2 bg-muted transition-colors",
                isActive ? "border-accent" : "border-border hover:border-foreground/40"
              )}
              aria-label={`View image ${index + 1}`}
            >
              <Image
                src={thumbUrl}
                alt={`${alt} thumbnail ${index + 1}`}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
