"use client";

import React from "react";
import BoardCard from "@/components/BoardCard";

function BoardOfDirectors() {
  const MEMBERS = [
    {
      name: "Tony Nguyen",
      roleShort: "Board of Directors",
      roleFull: "Qualifications",
      email: "bod@uvsa.org",
      imgSrc: "/images/about/board-of-directors/Tony Nguyen.png",
      description: `More details coming soon.`,
    },
    {
      name: "Billy Le",
      roleShort: "Board of Directors",
      roleFull: "Qualifications",
      email: "bod@uvsa.org",
      imgSrc: "/images/about/board-of-directors/Billy Vu.png",
      description: `* 2010 Tết Festival Operations Traffic Lead
* 2011 & 2012 Tết Festival Marketing Director
* 2010-2011 UVSA External Vice-President
* 2011-2013 UVSA President
* 2016, 2014, 2013 Tết Festival Chairman
* 2022 Tết Festival Volunteers Director
* 2025-2026 UVSA Board of Directors`,
    },
    {
      name: "Louis Bru",
      roleShort: "Board of Directors",
      roleFull: "Qualifications",
      email: "bod@uvsa.org",
      imgSrc: "/images/about/board-of-directors/Louis Bru.png",
      description: `* 2013-2014 - Golden West College VSA President
* 2017 Tết Festival Operations Front Gate Lead
* 2018-2019 UVSA Internal Vice President
* 2018 Tết Festival Decoration Director
* 2019 Tết Festival Operations Director
* 2020 Tết Festival Decoration Director
* 2023-Present UVSA Board of Directors`,
    },
    {
      name: "Helen Nguyen",
      roleShort: "Board of Directors",
      roleFull: "Qualifications",
      email: "bod@uvsa.org",
      imgSrc: "/images/uvsa-logo.png",
      description: `* 2018 Tết Festival Volunteer Committee  
* 2022 Tết Festival Contest Committee  
* 2023 Tết Festival Contest Intern 
* 2024 Project LEAD Prog & Logs Director 
* 2023-2025 UVSA Secretary; Interim Treasurer 2024 
* 2024 Tết Festival Contest Director
* 2025-2026 UVSA Board of Directors`,
    },
  ];

  return (
    <section className="relative mx-auto w-full max-w-[1440px] px-4 pt-6 md:pt-10">
      {/* Title + description */}
      <div className="mx-auto max-w-[1000px] space-y-4 md:space-y-6">

        {/* Title */}
        <h2 className="text-center font-['Bona_Nova_SC'] text-2xl sm:text-3xl md:text-4xl font-bold text-[#587432]">
          BOARD OF DIRECTORS
        </h2>

        {/* Description */}
        <p className="text-center font-['Bona_Nova'] text-base sm:text-lg md:text-xl text-[#191919] leading-relaxed px-2">
          The Board of Directors provides governance to the organization and is responsible for
          ensuring that short-term goals align with UVSA's mission, strategic planning for the
          organization's long-term growth and stability, and providing fiduciary responsibility
          for finances and accounting. The Board of Directors was established in 2016 following
          ratification of UVSA's Bylaws to ensure that the three offices of UVSA were being
          evenly represented: The Executive Board, the Inter-Collegiate Council, and the General Staff.
          Additionally, elected directors were established to provide support from working professionals.
          Please take a look at UVSA's Bylaws for more information about the Board of Directors. For
          requests for official records including meeting minutes, IRS records, or tax filings,
          please email us at contact@uvsa.org.
        </p>

        {/* Structure section title */}
        <h3 className="text-center font-['Bona_Nova_SC'] text-xl sm:text-2xl md:text-3xl font-bold text-[#364E63] pt-4">
          STRUCTURE OF THE BOARD
        </h3>

        {/* Structure text */}
        <p className="text-center font-['Bona_Nova'] text-base sm:text-lg md:text-xl text-[#191919] leading-relaxed px-2">
          The Board of Directors consists of 9 members which includes 6 ex-officio directors
          and 3 elected directors.
        </p>

        {/* Board of Directors description */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10 mx-auto max-w-[1100px] pt-2">
          <p className="text-base sm:text-lg md:text-xl text-[#191919] font-['Bona_Nova'] leading-snug">
            From the Executive Board, the President and Secretary. Officers are elected by the
            General Staff and Inter-Collegiate Council Representatives.
          </p>
          <p className="text-base sm:text-lg md:text-xl text-[#191919] font-['Bona_Nova'] leading-snug">
            From the Inter-Collegiate Council, the Chair and Vice Chair. The Chairs are elected
            from the Inter-Collegiate Council Representatives.
          </p>
          <p className="text-base sm:text-lg md:text-xl text-[#191919] font-['Bona_Nova'] leading-snug">
            From the General Staff, the Administrative and Development Coordinators. Coordinators
            are appointed by the Executive Board Officers.
          </p>
          <p className="text-base sm:text-lg md:text-xl text-[#191919] font-['Bona_Nova'] leading-snug">
            The 3 elected directors are chosen by the existing 6 ex-officio directors for 3-year
            terms. Terms of elected directors are renewable.
          </p>
        </div>

        {/* Subheader */}
        <h3 className="text-center font-['Bona_Nova_SC'] text-xl sm:text-2xl md:text-3xl font-bold text-[#364E63] pt-6">
          2025–2027 Directors
        </h3>
      </div>

      {/* Cards */}
      <div className="mt-6 mx-auto flex justify-center md:max-w-[72%] lg:max-w-none gap-10 flex-wrap">
        {MEMBERS.map((m) => (
          <BoardCard key={m.name} {...m} />
        ))}
      </div>

      <div className="h-16" />
    </section>
  );
}

export default BoardOfDirectors;