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
        <div className="relative flex min-h-[300px] sm:min-h-[380px] md:min-h-[520px] items-center justify-center overflow-hidden">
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
            {/* Hardcoded title */}
            <h1 className="text-[#9C0400] text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold font-['Bona_Nova_SC'] leading-[1.1]">
              UVSA SOCAL
            </h1>

            {/* Hardcoded subtitle */}
            <div className="w-full max-w-[740px] text-center flex items-center justify-center text-[#587432] text-xl sm:text-2xl md:text-3xl font-bold font-['Bona_Nova_SC'] mt-4 sm:mt-6 px-4">
              Union of Vietnamese Student Associations of Southern California
            </div>

            {/* Optional hardcoded year or extra text */}
            <div className="text-center justify-start text-[#191919] text-lg sm:text-xl md:text-2xl font-normal font-['Bona_Nova'] mt-2">
              est. 1982
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeBanner;