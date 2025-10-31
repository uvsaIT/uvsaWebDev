import React from "react";

type Props = {
  title: string;
  subtitle?: string;
  bgSrc?: string;
  focalY?: number; // 0–100
  focalX?: number; // 0–100
};

const Banner = ({
  title,
  subtitle,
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
      <div className="relative mx-auto max-w-[1440px]">
        {/* Flex container for centering */}
        <div className="relative flex min-h-[380px] md:min-h-[520px] items-center justify-center overflow-hidden">
          {/* Photo */}
          <div
            className="absolute inset-0 bg-cover"
            style={{
              backgroundImage: `url("${encodeURI(bgSrc)}")`,
              backgroundPosition: pos, // control focal point
            }}
            aria-hidden
          />

          {/* Amber overlay */}
          <div className="absolute inset-0 bg-[#F19516]/85" aria-hidden />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6 py-16 text-center max-w-[1061px]">
            <h1 className="text-red-800 text-5xl md:text-7xl lg:text-8xl font-bold font-['Bona_Nova_SC'] leading-[1.1]">
              {title}
            </h1>

            {subtitle && (
              <p className="mt-6 text-zinc-900 text-xl md:text-2xl font-normal font-['Bona_Nova'] leading-[1.45]">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
