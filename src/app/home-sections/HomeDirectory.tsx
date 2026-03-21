import React from "react";
import Link from "next/link";

type CardProps = {
  image: string;
  text: string;
  subtext?: string;
  link: string;
};

const Card = ({ image, text, subtext, link }: CardProps) => {
  return (
    <Link
      href={link}
      className="
        relative h-[220px] sm:h-[300px] md:h-[400px] lg:h-[500px] overflow-hidden group
        w-full md:flex-[1] md:hover:flex-[1.5]
        transition-all duration-700 ease-out
        cursor-pointer
      "
    >
      {/* Background image */}
      <div
        className="
          absolute inset-0 bg-cover bg-center
          transition-transform duration-700 ease-out
          group-hover:scale-110
        "
        style={{ backgroundImage: `url('${image}')` }}
      />

      {/* Dark overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500" />

      {/* Gradient overlay */}
      <div
        className="
          absolute inset-0
          transition-all duration-700 ease-out
          opacity-90 group-hover:opacity-100
        "
        style={{
          background: 'linear-gradient(to bottom, transparent 30%, rgba(241, 149, 22, 0.95) 100%)'
        }}
      />

      {/* Content */}
      <div
        className="
          absolute inset-0
          flex flex-col items-center justify-end pb-8 sm:pb-12 md:pb-16
          transition-all duration-500 ease-out
        "
      >
        {/* Text */}
        <div className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-['Bona_Nova_SC'] drop-shadow-lg transition-transform duration-500 group-hover:-translate-y-2">
          {text}
        </div>
        {subtext && (
          <div className="text-white/90 text-sm sm:text-base md:text-lg font-normal mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            {subtext}
          </div>
        )}
        {/* Arrow indicator on hover */}
        <div className="mt-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
          <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
};

const HomeDirectory = () => {
  return (
    <div className="mt-8 sm:mt-12 md:mt-16">
      {/* Section header */}
      <div className="text-center mb-6 sm:mb-8 md:mb-10 px-4">
        <h2 className="text-[#587432] text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC']">
          GET INVOLVED
        </h2>
        <p className="text-[#191919] text-sm sm:text-base md:text-lg mt-2 max-w-xl mx-auto">
          Join us in making a difference in our community
        </p>
      </div>
      
      {/* Cards */}
      <div className="flex flex-col md:flex-row w-full md:h-[500px]">
        <Card
          image="/images/home/Project_LEAD_Camp.jpg"
          text="Project LEAD"
          subtext="Summer Leadership Initiative"
          link="/events"
        />
        <Card
          image="/images/home/TetFest_LVN.jpg"
          text="Tết Festival"
          subtext="Our Signature Event"
          link="https://tetfestival.org/"
        />
        <Card
          image="/images/home/School Event - USC.jpg"
          text="School Events"
          subtext="Member School Cultural and Charity Events"
          link="/events"
        />
      </div>
    </div>
  );
};

export default HomeDirectory;