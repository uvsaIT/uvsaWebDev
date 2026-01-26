import React from "react";
import Link from "next/link";
import Image from "next/image";

const HomeAbout = () => {
  return (
    <div className="w-full max-w-[923px] relative mx-auto pt-12 sm:pt-20 md:pt-32 lg:pt-48 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 flex flex-col items-center gap-6 sm:gap-8">

      {/* Section title */}  
      <div className="relative inline-block mx-auto z-10">
        <h2 className="text-center text-[#587432] text-3xl sm:text-4xl font-bold font-['Bona_Nova_SC']">
          ABOUT US
        </h2>
      </div>

      {/* Main paragraph */}
      <div className="w-full max-w-[816px] text-lg sm:text-xl md:text-2xl font-['Bona_Nova'] text-[#191919] leading-relaxed text-center mt-4 sm:mt-6 relative z-10 px-4">
        <span className="font-normal">The</span>
        <span className="font-bold"> Union of Vietnamese Student Associations</span>
        <span className="font-normal">
          {" "} (UVSA) is a 501(c)(3) non-profit, non-partisan, community-based and youth-oriented organization designed to provide a united voice for youth and professional leaders from across Southern California. UVSA was founded in 1982 as a means for the Vietnamese diaspora community to organize socially and politically.
          <br /><br />
          Committed to leadership development, cultural awareness, civic engagement, and community service, UVSA is comprised entirely of unpaid volunteers including students, alumni, professionals, educators, and community leaders.
        </span>
      </div>

      {/* Learn More button */}
      <div className="relative z-10">
        <Link
          href="/about/what-is-uvsa"
          className="w-40 h-11 px-5 py-2.5 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-[#D75B82] text-[#D75B82] hover:bg-[#D75B82] hover:text-[#FFF9F3] transition-colors duration-300 inline-flex justify-center items-center gap-3.5 cursor-pointer text-lg sm:text-xl"
        >
          Learn More
        </Link>
      </div>
    </div>
  );
};

export default HomeAbout;