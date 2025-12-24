import Link from "next/link";
import React from "react";

const HomeSupport = () => {
  return (
    <div className="flex flex-col items-center mt-16">
      {/* Red box */}
      <div className="w-[1064px] h-[505px] bg-[#F39F2D] flex flex-col items-center px-6 py-10 text-center">
        {/* Heading */}
        <div className="text-red-800 text-4xl font-bold font-['Bona_Nova_SC']">
          SUPPORT OUR ORGANIZATION
        </div>

        {/* Paragraph */}
        <div className="mt-6 max-w-[878px] text-2xl font-normal font-['Bona_Nova'] text-zinc-900">
          With your support, UVSA SoCal can continue to host leadership programs, cultural events, and community initiatives that connect Vietnamese American students to their community across Southern California. Your help also allows us to continue providing career development resources to our students. We appreciate all your help in supporting our work!
          <br /><br />
          For partnership inquiries, feel free to reach out to us at{" "}
          <a href="mailto:contact@uvsa.org" className="text-red-800 underline">
            contact@uvsa.org
          </a>
          !
        </div>

        {/* Two buttons side by side */}
        <div className="mt-10 flex justify-center gap-6 w-full">
          <Link
            href="/support"
            className="w-[200px] h-11 px-5 py-2.5 bg-orange-50 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white transition-colors duration-300 inline-flex justify-center items-center gap-3.5 cursor-pointer text-xl"
          >
            Donate Today!
          </Link>

          <Link
            href="/about/mission-bylaws"
            className="w-[200px] h-11 px-5 py-2.5 bg-orange-50 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white transition-colors duration-300 inline-flex justify-center items-center gap-3.5 cursor-pointer text-xl"
          >
            Why Us?
          </Link>
        </div>
      </div>

      {/* Image directly under the red box */}
      <img
        src="/images/home/Lanterns.png"
        alt="Support Decorative"
        className="mt-0"
      />
    </div>
  );
};

export default HomeSupport;
