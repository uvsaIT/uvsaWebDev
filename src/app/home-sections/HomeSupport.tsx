import Link from "next/link";
import React from "react";

const HomeSupport = () => {
  return (
    <div className="relative flex flex-col items-center mt-8 sm:mt-12 md:mt-16 px-4 md:px-0">
      {/* Orange box */}
      <div className="w-full md:w-[1064px] md:h-[505px] bg-[#F39F2D] flex flex-col items-center px-4 sm:px-6 md:px-6 py-8 sm:py-10 md:py-10 text-center">
        {/* Heading */}
        <div className="text-[#9C0400] text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC']">
          SUPPORT OUR ORGANIZATION
        </div>

        {/* Paragraph */}
        <div className="mt-4 sm:mt-6 max-w-[878px] text-base sm:text-lg md:text-xl lg:text-2xl font-normal font-['Bona_Nova'] text-[#191919]">
          With your support, UVSA SoCal can continue to host leadership programs, cultural events, and community initiatives that connect Vietnamese American students to their community across Southern California. Your help also allows us to continue providing career development resources to our students. We appreciate all your help in supporting our work!
          <br /><br />
          For partnership inquiries, feel free to reach out to us at{" "}
          <a href="mailto:contact@uvsa.org" className="text-[#9C0400] underline hover:text-[#B5413D]">
            contact@uvsa.org
          </a>
          !
        </div>

        {/* Two buttons side by side */}
        <div className="mt-6 sm:mt-8 md:mt-10 flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 w-full">
          <Link
            href="/support"
            className="w-full sm:w-[200px] h-11 px-5 py-2.5 bg-[#FFF9F3] rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-[#D75B82] text-[#D75B82] hover:bg-[#D75B82] hover:text-[#FFF9F3] transition-colors duration-300 inline-flex justify-center items-center gap-3.5 cursor-pointer text-lg sm:text-xl"
          >
            Donate Today!
          </Link>

          <Link
            href="/about/mission-bylaws"
            className="w-full sm:w-[200px] h-11 px-5 py-2.5 bg-[#FFF9F3] rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-[#D75B82] text-[#D75B82] hover:bg-[#D75B82] hover:text-[#FFF9F3] transition-colors duration-300 inline-flex justify-center items-center gap-3.5 cursor-pointer text-lg sm:text-xl"
          >
            Why Us?
          </Link>
        </div>
      </div>

      {/* Image directly under the orange box */}
      <img
        src="/images/home/Lanterns.png"
        alt="Support Decorative"
        className="mt-0 w-full md:w-auto h-auto"
      />

      {/* Ribbons/Strokes in the background */}
      <img 
        src="/images/home/VerticalRedStroke.svg"
        alt="Red Stroke"
        className="absolute mt-[-935px] z-[-5] left-0 w-screen max-w-none"
      />
      <img 
        src="/images/home/VerticalYellowStroke.svg"
        alt="Yellow Stroke"
        className="absolute mt-[-800px] z-[-5] left-0 w-screen max-w-none"
      />
      <img 
        src="/images/home/VerticalOrangeStroke.svg"
        alt="Orange Stroke"
        className="absolute mt-[-890px] z-[-5] left-0 w-screen max-w-none"
      />
    </div>
  );
};

export default HomeSupport;