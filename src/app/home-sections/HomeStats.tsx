import React from "react";

type Props = {
  bgSrc?: string;
  focalY?: number; // 0–100
  focalX?: number; // 0–100
};

type StatCardProps = {
  number: string;
  suffix?: string;
  label: string;
  delay: string;
};

const StatCard = ({ number, suffix = "+", label, delay }: StatCardProps) => (
  <div 
    className={`flex-1 w-full md:min-w-[16rem] md:max-w-[24rem] px-4 py-6 sm:py-8 md:py-10 flex flex-col items-center gap-2 sm:gap-3 rounded-2xl transition-all duration-500 hover:bg-white/10 hover:scale-105 cursor-default group ${delay}`}
  >
    <div className="text-[#FFF9F3] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-['Bona_Nova_SC'] [text-shadow:_0px_2px_12px_rgb(107_68_15_/_0.80)] transition-transform duration-300 group-hover:scale-110">
      {number}
      <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">{suffix}</span>
    </div>
    <div className="text-[#FFF9F3] text-base sm:text-lg md:text-xl lg:text-2xl font-normal font-['Bona_Nova_SC'] [text-shadow:_0px_1px_8px_rgb(107_68_15_/_0.80)] text-center tracking-wide">
      {label}
    </div>
  </div>
);

const HomeStats = ({
  bgSrc = "/images/shared/staff banner.jpg",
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
        <div className="relative flex min-h-[400px] sm:min-h-[450px] md:min-h-[480px] items-center justify-center overflow-hidden">
          {/* Background image with parallax-like effect */}
          <div
            className="absolute inset-0 bg-cover bg-fixed"
            style={{
              backgroundImage: `url("${encodeURI(bgSrc)}")`,
              backgroundPosition: pos,
            }}
            aria-hidden
          />

          {/* Amber overlay with gradient */}
          <div 
            className="absolute inset-0" 
            style={{
              background: 'linear-gradient(135deg, rgba(241, 149, 22, 0.95) 0%, rgba(181, 65, 61, 0.9) 100%)'
            }}
            aria-hidden 
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center px-4 sm:px-6 py-10 sm:py-12 md:py-16 text-center max-w-[1200px] w-full">
            {/* Section header */}
            <h2 className="text-[#FFF9F3] text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC'] mb-2 [text-shadow:_0px_2px_8px_rgb(107_68_15_/_0.60)]">
              OUR IMPACT
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-[#FFF9F3] rounded-full mb-8 sm:mb-10" />

            {/* Stats row */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-12 w-full">
              <StatCard number="50" label="YEAR-ROUND STAFF" delay="" />
              <StatCard number="300" label="PROJECT STAFF" delay="" />
              <StatCard number="500" label="DAY-OF VOLUNTEERS" delay="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeStats;