import Link from "next/link";
import React from "react";

const HomeInitiative = () => {
  return (
    <div className="flex justify-center mt-16 relative">
      {/* Red block */}
      <div className="relative z-10 w-[772px] bg-[#B5413D] flex flex-col items-center justify-center px-6 py-16 text-center">
        {/* Heading */}
        <div className="text-orange-50 text-4xl font-bold font-['Bona_Nova_SC']">
          OUR STUDENT INITIATIVE
        </div>

        {/* Paragraph */}
        <div className="mt-4 text-orange-50 text-xl font-normal font-['Bona_Nova'] max-w-[658px]">
          Through collaborative programming, mentorship, and cultural initiatives, we proudly serve 13 Vietnamese Student Associations across Southern California, empowering campus leaders and strengthening inter-school connections. Beyond the students, we extend our reach into the community fostering unity, amplifying Vietnamese-American voices, and creating spaces where our culture can thrive.
        </div>

        {/* Two buttons side by side */}
        <div className="mt-10 flex justify-center gap-6 w-full">
          <Link
            href="/about/constituent-schools-and-iccs"
            className="w-[200px] h-11 px-5 py-2.5 bg-orange-50 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white transition-colors duration-300 inline-flex justify-center items-center gap-3.5 cursor-pointer text-xl"
          >
            Member Schools
          </Link>

          <Link
            href="/about/history-of-uvsa"
            className="w-[200px] h-11 px-5 py-2.5 bg-orange-50 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white transition-colors duration-300 inline-flex justify-center items-center gap-3.5 cursor-pointer text-xl"
          >
            History of UVSA
          </Link>
        </div>
      </div>

      {/* Image peeking from the left */}
      <img
        src="/images/home/LeftFlags.png"
        alt="Flags"
        className="absolute -top-12 -left-4 w-[716px] h-[518px] z-0 pointer-events-none"
      />

        {/* Image peeking from the right */}
        <img
        src="/images/home/RightFlags.png"
        alt="Flags Right"
        className="absolute -top-12 -right-4 w-[716px] h-[518px] z-0 pointer-events-none"
        />
    </div>
  );
};

export default HomeInitiative;