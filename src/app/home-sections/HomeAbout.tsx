import React from "react";
import Link from "next/link";

const HomeAbout = () => {
  return (
    <div className="w-[923px] relative mx-auto py-20 flex flex-col items-center gap-8">
      
      {/* Section title */}  
      <div className="relative inline-block mx-auto">
        <h2 className="text-center text-lime-700 text-4xl font-bold font-['Bona_Nova_SC']">
          ABOUT US
        </h2>
      </div>

      {/* Main paragraph */}
      <div className="w-[816px] text-2xl font-['Bona_Nova'] text-zinc-900 leading-relaxed text-center mt-6">
        <span className="font-normal">The</span>
        <span className="font-bold"> Union of Vietnamese Student Associations</span>
        <span className="font-normal">
          {" "} (UVSA) is a 501(c)(3) non-profit, non-partisan, community-based and youth-oriented organization designed to provide a united voice for youth and professional leaders from across Southern California. UVSA was founded in 1982 as a means for the Vietnamese diaspora community to organize socially and politically.
          <br /><br />
          Committed to leadership development, cultural awareness, civic engagement, and community service, UVSA is comprised entirely of unpaid volunteers including students, alumni, professionals, educators, and community leaders.
        </span>
      </div>

      {/* Learn More button */}
      <div>
        <Link
          href="/about/what-is-uvsa"
          className="w-40 h-11 px-5 py-2.5 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white transition-colors duration-300 inline-flex justify-center items-center gap-3.5 cursor-pointer text-xl"
        >
          Learn More
        </Link>
      </div>
    </div>
  );
};

export default HomeAbout;