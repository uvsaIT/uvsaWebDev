import Link from "next/link";
import React from "react";

const HomeInitiative = () => {
  return (
    <div className="flex justify-center mt-8 sm:mt-12 md:mt-16 relative px-4 md:px-0">
      {/* Red block with enhanced styling */}
      <div className="relative z-10 w-full md:w-[772px] bg-gradient-to-br from-[#B5413D] to-[#9C0400] rounded-none md:rounded-2xl shadow-xl flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-10 sm:py-14 md:py-16 text-center">
        {/* Decorative element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 bg-[#F19516] rounded-full flex items-center justify-center shadow-lg">
          <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>

        {/* Heading */}
        <h2 className="text-[#FFF9F3] text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC'] mt-4">
          OUR STUDENT INITIATIVE
        </h2>
        
        {/* Decorative line */}
        <div className="w-16 sm:w-20 h-1 bg-[#F19516] rounded-full mt-4 mb-4" />

        {/* Paragraph */}
        <div className="text-[#FFF9F3]/95 text-sm sm:text-base md:text-lg font-normal font-['Bona_Nova'] max-w-[658px] leading-relaxed">
          Through collaborative programming, mentorship, and cultural initiatives, we proudly serve{" "}
          <span className="font-bold text-[#F19516]">13 Vietnamese Student Associations</span>{" "}
          across Southern California, empowering campus leaders and strengthening inter-school connections. Beyond the students, we extend our reach into the community fostering unity, amplifying Vietnamese-American voices, and creating spaces where our culture can thrive.
        </div>

        {/* Two buttons side by side */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 w-full max-w-md">
          <Link
            href="/about/constituent-schools-and-iccs"
            className="group w-full sm:w-auto h-12 px-6 py-3 bg-[#FFF9F3] rounded-full text-[#9C0400] hover:bg-[#F19516] hover:text-white transition-all duration-300 inline-flex justify-center items-center gap-2 cursor-pointer text-base sm:text-lg font-semibold shadow-md hover:shadow-lg hover:-translate-y-1"
          >
            Member Schools
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>

          <Link
            href="/about/history-of-uvsa"
            className="group w-full sm:w-auto h-12 px-6 py-3 bg-transparent border-2 border-[#FFF9F3] rounded-full text-[#FFF9F3] hover:bg-[#FFF9F3] hover:text-[#9C0400] transition-all duration-300 inline-flex justify-center items-center gap-2 cursor-pointer text-base sm:text-lg font-semibold hover:-translate-y-1"
          >
            Our History
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Image peeking from the left */}
      <img
        src="/images/home/LeftFlags.png"
        alt="Flags"
        className="absolute -top-12 -left-4 w-[716px] h-[518px] z-0 pointer-events-none hidden lg:block opacity-90"
      />

      {/* Image peeking from the right */}
      <img
        src="/images/home/RightFlags.png"
        alt="Flags Right"
        className="absolute -top-12 -right-4 w-[716px] h-[518px] z-0 pointer-events-none hidden lg:block opacity-90"
      />
    </div>
  );
};

export default HomeInitiative;