import React from "react";

type Props = {
  bgSrc?: string;
  focalY?: number; // 0–100
  focalX?: number; // 0–100
};

const HomeBanner = ({
  bgSrc = "/images/homepage/home-banner.jpg",
  focalY = 25,
  focalX = 50,
}: Props) => {
  const pos = `${Math.min(100, Math.max(0, Math.round(focalX)))}% ${Math.min(
    100,
    Math.max(0, Math.round(focalY))
  )}%`;

  return (
    <section className="w-full">
      <div className="relative">
        {/* Flex container for centering */}
        <div className="relative flex min-h-[85vh] sm:min-h-[90vh] items-center justify-center overflow-hidden">
          {/* Photo */}
          <div
            className="absolute inset-0 bg-cover"
            style={{
              backgroundImage: `url("${encodeURI(bgSrc)}")`,
              backgroundPosition: pos,
            }}
            aria-hidden
          />

          {/* Amber overlay */}
          <div className="absolute inset-0 bg-[#F19516]/85" aria-hidden />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12 md:py-16 text-center max-w-[1061px] w-full">
            {/* Main title */}
            <h1 className="text-[#9C0400] text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold font-['Bona_Nova_SC'] leading-[1.1] drop-shadow-sm">
              UVSA SOCAL
            </h1>

            {/* Subtitle */}
            <div className="w-full max-w-[740px] text-center flex items-center justify-center text-[#587432] text-lg sm:text-2xl md:text-3xl font-bold font-['Bona_Nova_SC'] mt-4 sm:mt-6 px-4">
              Union of Vietnamese Student Associations of Southern California
            </div>

            {/* Year badge */}
            <div className="mt-6 sm:mt-8 px-4 py-2 bg-[#9C0400]/10 rounded-full">
              <span className="text-[#9C0400] text-base sm:text-lg md:text-xl font-semibold font-['Bona_Nova']">
                Established 1982
              </span>
            </div>
          </div>

          {/* Subtle scroll hint - just a small chevron */}
          <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-50">
            <svg className="w-6 h-6 text-[#9C0400] animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeBanner;