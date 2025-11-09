import React from "react";
import BoardCard from "@/components/BoardCard";

type Props = {};

function ExecutiveBoard(props: Props) {
  const MEMBERS = [
    {
      name: "Harold Nguyen",
      role: "Internal Vice President",
      email: "ivp@uvsa.org",
      left: 0,
      imgSrc: "/images/uvsa-logo.png",
    },
    {
      name: "Jolynna Dang",
      role: "External Vice President",
      email: "evp@uvsa.org",
      left: 275,
      imgSrc: "/images/about/executive-board/Jolynna Dang.jpg",
    },
    {
      name: "Victor Phan",
      role: "Secretary",
      email: "secretary@uvsa.org",
      left: 550,
      imgSrc: "/images/uvsa-logo.png",
    },
    {
      name: "Nha Nha Bui",
      role: "Treasurer",
      email: "treasurer@uvsa.org",
      left: 825,
      imgSrc: "/images/about/executive-board/Nha Nha Bui.jpg",
    },
  ];

  return (
    <section className="relative mx-auto w-[1440px]">
      <div className="relative left-[188px] top-[40px] h-[677px] w-[1063px]">
        {/* Section title + description */}
        <div className="absolute left-[41px] top-0 inline-flex w-[983px] flex-col items-start gap-6">
          <div className="w-full text-center font-['Bona_Nova_SC'] text-4xl font-bold text-lime-700">
            EXECUTIVE BOARD
          </div>

          <div className="flex w-full flex-col items-start gap-9">
            <div className="w-full text-center font-['Bona_Nova'] text-xl text-zinc-900">
              The Executive Board manages UVSA’s day-to-day internal and external
              affairs by approving the organization’s annual planning schedules and
              operating budgets and serving as official representatives of the
              organization in the community. Each officer oversees different
              aspects of the organization including administration, public
              relations, internal development, and all program and projects.
              Officers are elected by the General Staff and the Inter-Collegiate
              Council Representatives. Officers, like all other positions in UVSA,
              are non-paid volunteers. For a description of each position and
              duties, please refer to the UVSA Bylaws.
            </div>

            <div className="w-full text-center font-['Bona_Nova_SC'] text-3xl font-bold text-slate-600">
              2025–2027 Officers
            </div>
          </div>
        </div>

        {/* Board cards */}
        {MEMBERS.map((p, i) => (
          <div key={i} className="absolute top-[328px]" style={{ left: `${p.left}px` }}>
            <BoardCard name={p.name} role={p.role} email={p.email} imgSrc={p.imgSrc} />
          </div>
        ))}
      </div>

      {/* Spacing below the section */}
      <div className="h-[80px]" />
    </section>
  );
}

export default ExecutiveBoard;
