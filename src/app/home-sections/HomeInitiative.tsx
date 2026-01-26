import Link from "next/link";
import React from "react";

const HomeInitiative = () => {
  return (
    <div className="flex justify-center mt-8 sm:mt-12 md:mt-16 relative px-4 md:px-0">
      {/* Red block */}
      <div className="relative z-10 w-full md:w-[772px] bg-[#B5413D] flex flex-col items-center justify-center px-4 sm:px-6 md:px-6 py-8 sm:py-12 md:py-16 text-center">
        {/* Heading */}
        <div className="text-[#FFF9F3] text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC']">
          OUR STUDENT INITIATIVE
        </div>

        {/* Paragraph */}
        <div className="mt-3 sm:mt-4 text-[#FFF9F3] text-base sm:text-lg md:text-xl font-normal font-['Bona_Nova'] max-w-[658px]">
          Through collaborative programming, mentorship, and cultural initiatives, we proudly serve 13 Vietnamese Student Associations across Southern California, empowering campus leaders and strengthening inter-school connections. Beyond the students, we extend our reach into the community fostering unity, amplifying Vietnamese-American voices, and creating spaces where our culture can thrive.
        </div>

        {/* Two buttons side by side */}
        <div className="mt-6 sm:mt-8 md:mt-10 flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 w-full">
          <Link
            href="/about/constituent-schools-and-iccs"
            className="w-full sm:w-[200px] h-11 px-5 py-2.5 bg-[#FFF9F3] rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-[#D75B82] text-[#D75B82] hover:bg-[#D75B82] hover:text-[#FFF9F3] transition-colors duration-300 inline-flex justify-center items-center gap-3.5 cursor-pointer text-lg sm:text-xl"
          >
            Member Schools
          </Link>

          <Link
            href="/about/history-of-uvsa"
            className="w-full sm:w-[200px] h-11 px-5 py-2.5 bg-[#FFF9F3] rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-[#D75B82] text-[#D75B82] hover:bg-[#D75B82] hover:text-[#FFF9F3] transition-colors duration-300 inline-flex justify-center items-center gap-3.5 cursor-pointer text-lg sm:text-xl"
          >
            History of UVSA
          </Link>
        </div>
      </div>

      {/* Image peeking from the left */}
      <img
        src="/images/home/LeftFlags.png"
        alt="Flags"
        className="absolute -top-12 -left-4 w-[716px] h-[518px] z-0 pointer-events-none hidden md:block"
      />

      {/* Image peeking from the right */}
      <img
        src="/images/home/RightFlags.png"
        alt="Flags Right"
        className="absolute -top-12 -right-4 w-[716px] h-[518px] z-0 pointer-events-none hidden md:block"
      />
    </div>
  );
};

export default HomeInitiative;