import Link from "next/link";
import React from "react";

const HomeSupport = () => {
  return (
    <div className="relative flex flex-col items-center mt-8 sm:mt-12 md:mt-16 px-4 md:px-0">
      {/* Orange box with enhanced styling */}
      <div className="w-full md:w-[1064px] bg-gradient-to-br from-[#F39F2D] to-[#F19516] md:rounded-2xl shadow-xl flex flex-col items-center justify-center px-5 sm:px-8 md:px-12 py-10 sm:py-14 md:py-16 text-center relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 border-4 border-white rounded-full" />
          <div className="absolute bottom-10 right-10 w-32 h-32 border-4 border-white rounded-full" />
          <div className="absolute top-1/2 left-1/4 w-16 h-16 border-4 border-white rounded-full" />
        </div>

        {/* Heart icon */}
        <div className="relative mb-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#9C0400] rounded-full flex items-center justify-center shadow-lg animate-float">
            <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </div>
        </div>

        {/* Heading */}
        <h2 className="relative text-[#9C0400] text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC']">
          SUPPORT OUR ORGANIZATION
        </h2>
        
        {/* Decorative line */}
        <div className="w-16 sm:w-20 h-1 bg-[#9C0400] rounded-full mt-4 mb-6" />

        {/* Paragraph */}
        <div className="relative max-w-[878px] text-sm sm:text-base md:text-lg font-normal font-['Bona_Nova'] text-[#191919] leading-relaxed">
          With your support, UVSA SoCal can continue to host{" "}
          <span className="font-bold">leadership programs</span>,{" "}
          <span className="font-bold">cultural events</span>, and{" "}
          <span className="font-bold">community initiatives</span>{" "}
          that connect Vietnamese American students to their community across Southern California. Your help also allows us to continue providing career development resources to our students.
          <br /><br />
          For partnership inquiries, reach out to us at{" "}
          <a href="mailto:contact@uvsa.org" className="text-[#9C0400] font-semibold underline underline-offset-2 hover:text-[#B5413D] transition-colors">
            contact@uvsa.org
          </a>
        </div>

        {/* Two buttons side by side */}
        <div className="relative mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 w-full max-w-md">
          <Link
            href="/support"
            className="group w-full sm:w-auto h-12 px-8 py-3 bg-[#9C0400] rounded-full text-white hover:bg-[#B5413D] transition-all duration-300 inline-flex justify-center items-center gap-2 cursor-pointer text-base sm:text-lg font-semibold shadow-md hover:shadow-lg hover:-translate-y-1"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            Donate Today
          </Link>

          <Link
            href="/about/mission-bylaws"
            className="group w-full sm:w-auto h-12 px-8 py-3 bg-white/90 rounded-full text-[#9C0400] hover:bg-white transition-all duration-300 inline-flex justify-center items-center gap-2 cursor-pointer text-base sm:text-lg font-semibold shadow-md hover:shadow-lg hover:-translate-y-1"
          >
            Learn Why
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Image directly under the orange box */}
      <img
        src="/images/home/Lanterns.png"
        alt="Support Decorative"
        className="mt-0 w-full md:w-auto h-auto max-w-[1064px]"
      />

      {/* Ribbons/Strokes in the background */}
      <img 
        src="/images/home/VerticalRedStroke.svg"
        alt=""
        className="absolute mt-[-935px] z-[-5] left-0 w-screen max-w-none hidden md:block"
      />
      <img 
        src="/images/home/VerticalYellowStroke.svg"
        alt=""
        className="absolute mt-[-800px] z-[-5] left-0 w-screen max-w-none hidden md:block"
      />
      <img 
        src="/images/home/VerticalOrangeStroke.svg"
        alt=""
        className="absolute mt-[-890px] z-[-5] left-0 w-screen max-w-none hidden md:block"
      />
    </div>
  );
};

export default HomeSupport;