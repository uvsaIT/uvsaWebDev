'use client'
import Image from "next/image";
import React, { useState } from "react";

type ImageContent = { 
    src: string; 
    alt: string; 
};
type Props = { 
    images: ImageContent[]; 
};

export default function OffScreenCarousel({ images }: Props) {
  const [index, setIndex] = useState(0);
  const count: number = images.length;
  if (count === 0) return <div>No images</div>;

  const prev = () => setIndex(i => (i - 1 + count) % count);
  const next = () => setIndex(i => (i + 1) % count);

  const SHIFT_PERCENT: number = 200;

  return (
    <div className="relative w-screen h-[550px] overflow-hidden">
        {images.map((item, i) => {
            let offset: number = (i - index + count) % count;
            if (offset > count / 2) offset -= count;
            const isActive: boolean = offset === 0;

            const width:  number = isActive ? 550 : 550 * 0.7;
            const height: number = width;

            return (
            <div
                key={i}
                className="absolute top-1/2 left-1/2"
                style={{
                transform: `translate(-50%, -50%) translateX(${offset * SHIFT_PERCENT}%)`,
                width: `${width}px`,
                height: `${height}px`,
                zIndex: isActive ? 20 : 10,
                opacity: isActive ? 1 : Math.abs(offset) === 1 ? 0.8 : 0.4,
                transition:
                    "transform 600ms ease, opacity 600ms ease, width 600ms ease, height 600ms ease",
                }}
            >
                <div className="w-full h-full relative">
                <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    priority={isActive}
                    sizes={`${width}px`}
                />
                </div>
            </div>
            );
        })}

        {/* Left arrow */}
        <Image
            src="/whatisuvsa/chevron-left.svg"
            alt="left button"
            className="absolute left-[20%] top-1/2 -translate-y-1/2 z-30 cursor-pointer"
            width={50}
            height={50}
            onClick={prev}
        />

        {/* Right arrow */}
        <Image
            src="/whatisuvsa/chevron-right.svg"
            alt="right button"
            className="absolute right-[20%] top-1/2 -translate-y-1/2 z-30 cursor-pointer"
            width={50}
            height={50}
            onClick={next}
        />
    </div>
  );
}
