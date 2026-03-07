// this is used for the ICC and School Hero!

'use client';

import React, { useState, useEffect } from 'react'

type Props = {
  images: string[];
  interval?: number; // Time between transitions in ms (default 3000)
  transitionDuration?: number; // Fade transition duration in ms (default 1000)
}

function ImageCarouselWithDots({ 
  images, 
  interval = 3000,
  transitionDuration = 1000 
}: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Preload images to prevent loading hiccups
  useEffect(() => {
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [images]);

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((current) => (current + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, currentIndex, interval]);

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className='flex flex-col justify-center items-center w-full'>
      {/* Image Container */}
      <div className='w-full max-w-[280px] sm:max-w-[350px] md:max-w-[450px] lg:max-w-[500px] h-[200px] sm:h-[280px] md:h-[340px] lg:h-[380px] overflow-hidden relative'>
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Carousel image ${index + 1}`}
            className='absolute inset-0 w-full h-full object-cover'
            style={{
              opacity: currentIndex === index ? 1 : 0,
              transition: `opacity ${transitionDuration}ms ease-in-out`,
              pointerEvents: currentIndex === index ? 'auto' : 'none'
            }}
          />
        ))}
      </div>

      {/* Progress Dots */}
      <div className='flex gap-1.5 sm:gap-2 mt-3 sm:mt-4'>
        {images.map((_, index) => (
          <div
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full cursor-pointer transition-colors duration-500 ${
              index === currentIndex
                ? 'bg-[#9C0400]'
                : 'bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default ImageCarouselWithDots

