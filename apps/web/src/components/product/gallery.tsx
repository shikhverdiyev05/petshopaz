"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-[16px] border border-line bg-pale">
        <Image
          src={current}
          alt={name}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-contain p-6 md:p-10"
        />
      </div>

      {images.length > 1 ? (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-2.5">
          {images.map((src, index) => (
            <button
              key={`${src}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`${name} şəkil ${index + 1}`}
              aria-pressed={index === active}
              className={cn(
                "relative aspect-square w-full overflow-hidden rounded-[10px] border bg-pale transition-colors",
                index === active ? "border-brand" : "border-line hover:border-brand/50",
              )}
            >
              <Image src={src} alt="" fill sizes="(min-width: 768px) 70px, 25vw" className="object-contain p-1" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
