import React, { useState } from "react";

export function BrandLogo({ src, alt, fallbackText, className = "h-7 w-auto" }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <span className="inline-flex items-center rounded-md border border-[#00D2FF]/35 bg-[#00D2FF]/10 px-2.5 py-1 font-display text-xs font-bold tracking-wider text-[#00D2FF]">
        {fallbackText || alt}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-contain select-none ${className}`}
    />
  );
}