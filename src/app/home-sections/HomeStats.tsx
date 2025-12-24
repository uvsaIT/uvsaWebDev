import Link from "next/link";
import React from "react";

type Props = {
  bgSrc?: string;
  focalY?: number; // 0–100
  focalX?: number; // 0–100
};

const HomeStats = ({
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
        <div className="relative flex min-h-[380px] md:min-h-[520px] items-center justify-center overflow-hidden">
          {/* Background image */}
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
          <div className="relative z-10 flex flex-col items-center justify-center px-6 py-16 text-center max-w-[1061px] w-full">
            {/* Stats row */}
            <div className="flex flex-col sm:flex-row items-start justify-center gap-6 w-full">
              {/* Left stat */}
              <div className="flex-1 min-w-[16rem] max-w-[24rem] px-2.5 py-12 flex flex-col items-center gap-3">
                <div className="text-orange-50 text-6xl sm:text-7xl md:text-8xl font-bold font-['Bona_Nova_SC'] [text-shadow:_0px_1px_8px_rgb(107_68_15_/_0.80)]">
                  50
                </div>
                <div className="whitespace-nowrap text-orange-50 text-xl sm:text-2xl md:text-3xl font-normal font-['Bona_Nova_SC'] [text-shadow:_0px_1px_8px_rgb(107_68_15_/_0.80)]">
                  YEAR-ROUND STAFF
                </div>
              </div>

              {/* Center stat */}
              <div className="flex-1 min-w-[16rem] max-w-[24rem] px-2.5 py-12 flex flex-col items-center gap-3">
                <div className="text-orange-50 text-6xl sm:text-7xl md:text-8xl font-bold font-['Bona_Nova_SC'] [text-shadow:_0px_1px_8px_rgb(107_68_15_/_0.80)]">
                  300
                </div>
                <div className="whitespace-nowrap text-orange-50 text-xl sm:text-2xl md:text-3xl font-normal font-['Bona_Nova_SC'] [text-shadow:_0px_1px_8px_rgb(107_68_15_/_0.80)]">
                  PROJECT STAFF
                </div>
              </div>

              {/* Right stat */}
              <div className="flex-1 min-w-[16rem] max-w-[24rem] px-2.5 py-12 flex flex-col items-center gap-3">
                <div className="text-orange-50 text-6xl sm:text-7xl md:text-8xl font-bold font-['Bona_Nova_SC'] [text-shadow:_0px_1px_8px_rgb(107_68_15_/_0.80)]">
                  500
                </div>
                <div className="whitespace-nowrap text-orange-50 text-xl sm:text-2xl md:text-3xl font-normal font-['Bona_Nova_SC'] [text-shadow:_0px_1px_8px_rgb(107_68_15_/_0.80)]">
                  DAY OF VOLUNTEERS
                </div>
              </div>
            </div>

            {/* Learn More button */}
            <div>
                <Link
                href="/about/what-is-uvsa"
                className="w-40 h-11 px-5 py-2.5 bg-orange-50 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white transition-colors duration-300 inline-flex justify-center items-center gap-3.5 cursor-pointer text-xl"
                >
                Learn More
                </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeStats;
