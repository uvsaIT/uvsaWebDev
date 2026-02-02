'use client'
import Image from "next/image";
import React, { useState, useEffect } from "react";

type ImageContent = { 
    src: string; 
    alt: string; 
};
type Props = { 
    images: ImageContent[]; 
};

export default function OffScreenCarousel({ images }: Props) {
  const [index, setIndex] = useState(0);
  const [screenSize, setScreenSize] = useState<'base' | 'sm' | 'md' | 'lg' | 'xl'>('base');
  const count: number = images.length;

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w >= 1280) {
        setScreenSize('xl');
      } else if (w >= 1024) {
        setScreenSize('lg');
      } else if (w >= 768) {
        setScreenSize('md');
      } else if (w >= 640) {
        setScreenSize('sm');
      } else {
        setScreenSize('base');
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (count === 0) return <div>No images</div>;

  const prev = () => setIndex(i => (i - 1 + count) % count);
  const next = () => setIndex(i => (i + 1) % count);

  // Keep mobile the same, add bigger desktop sizes
  const getImageSize = (isActive: boolean) => {
    const ratio = isActive ? 1 : 0.7;
    switch (screenSize) {
      case 'xl': return 450 * ratio;   // Desktop XL - shorter
      case 'lg': return 420 * ratio;   // Desktop LG - shorter
      case 'md': return 550 * ratio;   // Tablet - SAME
      case 'sm': return 400 * ratio;   // Small - SAME
      case 'base':
      default: return 280 * ratio;     // Mobile - SAME
    }
  };

  // Shift amount - bigger for desktop so side images are visible
  const getShiftAmount = () => {
    switch (screenSize) {
      case 'xl': return 480;
      case 'lg': return 420;
      case 'md': return 200;
      case 'sm': return 200;
      case 'base':
      default: return 200;
    }
  };

  const SHIFT_AMOUNT = getShiftAmount();

  return (
    <div className="relative w-full max-w-[600px] lg:max-w-[1200px] xl:max-w-[1400px] h-[350px] sm:h-[450px] md:h-[550px] lg:h-[500px] xl:h-[520px] overflow-hidden mx-auto">
        {images.map((item, i) => {
            let offset: number = (i - index + count) % count;
            if (offset > count / 2) offset -= count;
            const isActive: boolean = offset === 0;
            const size = getImageSize(isActive);

            return (
            <div
                key={i}
                className="absolute top-1/2 left-1/2"
                style={{
                transform: `translate(-50%, -50%) translateX(${offset * SHIFT_AMOUNT}px)`,
                width: `${size}px`,
                height: `${size}px`,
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
                    sizes={`${size}px`}
                />
                </div>
            </div>
            );
        })}

        {/* Left arrow */}
        <Image
            src="/images/ui/chevron-left.svg"
            alt="left button"
            className="absolute left-[5%] sm:left-[15%] md:left-[20%] lg:left-[18%] xl:left-[20%] top-1/2 -translate-y-1/2 z-30 cursor-pointer w-8 h-8 sm:w-10 sm:h-10 md:w-[50px] md:h-[50px] lg:w-[60px] lg:h-[60px]"
            width={60}
            height={60}
            onClick={prev}
        />

        {/* Right arrow */}
        <Image
            src="/images/ui/chevron-right.svg"
            alt="right button"
            className="absolute right-[5%] sm:right-[15%] md:right-[20%] lg:right-[18%] xl:right-[20%] top-1/2 -translate-y-1/2 z-30 cursor-pointer w-8 h-8 sm:w-10 sm:h-10 md:w-[50px] md:h-[50px] lg:w-[60px] lg:h-[60px]"
            width={60}
            height={60}
            onClick={next}
        />
    </div>
  );
}
