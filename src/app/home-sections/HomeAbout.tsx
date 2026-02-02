import React from "react";
import Link from "next/link";

const HomeAbout = () => {
  return (
    <div className="w-full max-w-[923px] relative mx-auto pt-12 sm:pt-20 md:pt-32 lg:pt-48 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 flex flex-col items-center gap-6 sm:gap-8">

      {/* Section title with decorative elements */}  
      <div className="relative inline-block mx-auto z-10 group">
        <h2 className="text-center text-[#587432] text-3xl sm:text-4xl md:text-5xl font-bold font-['Bona_Nova_SC'] transition-transform duration-300 group-hover:scale-105">
          ABOUT US
        </h2>
        {/* Decorative underline */}
        <div className="flex items-center justify-center gap-2 mt-3">
          <div className="w-8 sm:w-12 h-0.5 bg-[#F19516] rounded-full" />
          <div className="w-2 h-2 bg-[#9C0400] rounded-full" />
          <div className="w-8 sm:w-12 h-0.5 bg-[#F19516] rounded-full" />
        </div>
      </div>

      {/* Main paragraph with better styling */}
      <div className="w-full max-w-[816px] text-base sm:text-lg md:text-xl lg:text-2xl font-['Bona_Nova'] text-[#191919] leading-relaxed text-center mt-4 sm:mt-6 relative z-10 px-4">
        <span className="font-normal">The</span>
        <span className="font-bold text-[#9C0400]"> Union of Vietnamese Student Associations</span>
        <span className="font-normal">
          {" "} (UVSA) is a 501(c)(3) non-profit, non-partisan, community-based and youth-oriented organization designed to provide a united voice for youth and professional leaders from across Southern California.
        </span>
        <br /><br />
        <span className="font-normal">
          UVSA was founded in <span className="font-bold text-[#587432]">1982</span> as a means for the Vietnamese diaspora community to organize socially and politically. Committed to leadership development, cultural awareness, civic engagement, and community service, UVSA is comprised entirely of unpaid volunteers including students, alumni, professionals, educators, and community leaders.
        </span>
      </div>

      {/* Learn More button with enhanced styling */}
      <div className="relative z-10 mt-4">
        <Link
          href="/about/what-is-uvsa"
          className="group w-44 h-12 px-6 py-3 rounded-full outline-[2.61px] outline-offset-[-2.61px] outline-[#D75B82] text-[#D75B82] hover:bg-[#D75B82] hover:text-[#FFF9F3] transition-all duration-300 inline-flex justify-center items-center gap-2 cursor-pointer text-lg sm:text-xl btn-glow"
        >
          Learn More
          <svg 
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default HomeAbout;