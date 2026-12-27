"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import type { ReactNode } from "react";

type Props = {
  src: string;
  alt?: string;
  className?: string;
  children?: ReactNode;
};

// khung anh: nen xam, chua co anh trong public/img thi chi hien nen xam
export default function ImageBox({ src, alt = "", className = "", children }: Props) {
  const [loi, setLoi] = useState(false);
  const viTri = className.includes("absolute") ? "" : "relative";

  return (
    <div className={`${viTri} overflow-hidden bg-neutral-300 ${className}`}>
      {children}
      {!loi && (
        <img src={src} alt={alt} onError={() => setLoi(true)} className="h-full w-full object-cover" />
      )}
    </div>
  );
}
