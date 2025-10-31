import React from "react";
import BoardCard from "@/components/BoardCard";

type Props = {};

function BoardOfDirectors(props: Props) {
  const MEMBERS = [
    {
      name: "Tony Nguyen",
      role: "Board of Directors",
      email: "bod@uvsa.org",
      left: 0,
      imgSrc: "/images/about/board-of-directors/Tony Nguyen.png",
    },
    {
      name: "Billy Le",
      role: "Board of Directors",
      email: "bod@uvsa.org",
      left: 275,
      imgSrc: "/images/about/board-of-directors/Billy Vu.png",
    },
    {
      name: "Louis Bru",
      role: "Board of Directors",
      email: "bod@uvsa.org",
      left: 550,
      imgSrc: "/images/about/board-of-directors/Louis Bru.png",
    },
    {
      name: "Helen Nguyen",
      role: "Board of Directors",
      email: "bod@uvsa.org",
      left: 825,
      imgSrc: "/images/uvsa-logo.png",
    },
  ];

  return (
    <section className="relative w-[1440px] mx-auto">
      <div className="relative left-[188px] top-0 h-[1023px] w-[1063px]">
        {/* Title + overview */}
        <div className="absolute left-[39px] top-0 w-[984px]">
          <div className="w-full text-center font-['Bona_Nova_SC'] text-4xl font-bold text-lime-700">
            BOARD OF DIRECTORS
          </div>

          <p className="mt-[18px] w-full text-center font-['Bona_Nova'] text-xl text-zinc-900">
            The Board of Directors provides governance to the organization and
            is responsible for ensuring that short-term goal align with UVSA’s
            mission, strategic planning for the organization’s long term growth
            and stability, and providing fiduciary responsibility for finances
            and accounting. The Board of Directors was established in 2016
            following ratification of UVSA’s Bylaws to ensure that the three
            offices of UVSA were being evenly represented: The Executive Board,
            the Inter-Collegiate Council, and the General Staff. Additionally,
            elected directors were established to provide support from working
            professionals. Please take a look at UVSA’s Bylaws for more
            information about the Board of Directors. For requests for official
            records including meeting minutes, IRS records, or tax filings,
            please email us at contact@uvsa.org.
          </p>

          {/* Subheader */}
          <div className="mt-[50px] w-full text-center font-['Bona_Nova_SC'] text-3xl font-bold text-slate-600">
            STRUCTURE OF THE BOARD
          </div>

          <p className="mt-[10px] w-full text-center font-['Bona_Nova'] text-xl text-zinc-900">
            The Board of Directors consists of 9 members which includes 6
            ex-officio directors and 3 elected directors.
          </p>
        </div>

        {/* 4 description */}
        <div className="absolute left-[39px] top-[430px] inline-flex items-start justify-start gap-10">
          <p className="w-52 text-xl font-normal text-zinc-900 font-['Bona_Nova']">
            From the Executive Board, the President and Secretary. Officers are
            elected by the General Staff and Inter-Collegiate Council
            Representatives.
          </p>
          <p className="w-52 text-xl font-normal text-zinc-900 font-['Bona_Nova']">
            From the Inter-Collegiate Council, the Chair and Vice Chair. The
            Chairs are elected from the Inter-Collegiate Council
            Representatives.
          </p>
          <p className="w-52 text-xl font-normal text-zinc-900 font-['Bona_Nova']">
            From the General Staff, the Administrative and Development
            Coordinators. Coordinators are appointed by the Executive Board
            Officers.
          </p>
          <p className="w-52 text-xl font-normal text-zinc-900 font-['Bona_Nova']">
            The 3 Elected Directors are to be elected by the existing 6
            ex-officio directors for 3-year terms. Terms of elected directors
            are renewable.
          </p>
        </div>

        {MEMBERS.map((m, i) => (
          <div
            key={i}
            className="absolute top-[674px]"
            style={{ left: `${m.left}px` }}
          >
            <BoardCard
              name={m.name}
              role={m.role}
              email={m.email}
              imgSrc={m.imgSrc}
            />
          </div>
        ))}
      </div>

      <div className="h-[80px]" />
    </section>
  );
}

export default BoardOfDirectors;
