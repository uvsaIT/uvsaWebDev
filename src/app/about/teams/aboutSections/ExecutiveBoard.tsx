"use client";

import React from "react";
import BoardCard from "@/components/BoardCard";

function ExecutiveBoard() {
  const MEMBERS = [
    {
      name: "Harold Nguyen",
      roleShort: "Internal Vice President",
      roleFull: "Internal Vice President",
      email: "ivp@uvsa.org",
      imgSrc: "/images/about/executive-board/Harold Nguyen.jpg",
      description: `The Internal Vice President is in charge of all inter-organizational issues, such as clarifying roles and 
      responsibilities of officers, overseeing Inter-Collegiate activities, and assisting in the development of the General Staff.`,
    },
    {
      name: "Jolynna Dang",
      roleShort: "External Vice President",
      roleFull: "External Vice President",
      email: "evp@uvsa.org",
      imgSrc: "/images/about/executive-board/Jolynna Dang.jpg",
      description: `The External Vice President acts as the official liaison of the organization to the community and media, oversees 
      community service projects, and is in charge of all public relation issues.`,
    },
    {
      name: "Victor Phan",
      roleShort: "Secretary",
      roleFull: "Secretary",
      email: "secretary@uvsa.org",
      imgSrc: "/images/uvsa-logo.png",
      description: `The Secretary serves as the organization’s official record keeper, maintaining the bylaws, manage the minute book, 
      track attendance for all meetings and activities, safeguard corporate records and the organizational seal, and support the Executive Board with additional administrative duties.`,
    },
    {
      name: "Nha Nha Bui",
      roleShort: "Treasurer",
      roleFull: "Treasurer",
      email: "treasurer@uvsa.org",
      imgSrc: "/images/about/executive-board/Nha Nha Bui.jpg",
      description: `The Treasurer manages all financial operations by maintaining accurate accounting records, preparing certified financial reports, overseeing deposits and disbursements, 
      and providing transparent financial updates to organizational leadership.`,
    },
  ];

  return (
    <section className="relative mx-auto w-full max-w-[1440px] px-4">
      {/* Header */}
      <div className="mx-auto max-w-[1000px] pt-6 md:pt-10 space-y-4 md:space-y-6">
        <h2 className="text-center font-['Bona_Nova_SC'] text-2xl sm:text-3xl md:text-4xl font-bold text-[#587432]">
          EXECUTIVE BOARD
        </h2>

        <p className="text-center font-['Bona_Nova'] text-base sm:text-lg md:text-xl text-[#191919] leading-relaxed px-2">
          The Executive Board manages UVSA's day-to-day internal and external affairs by approving the organization's annual planning schedules and operating budgets and serving as official representatives of the organization in the community.
          Each officer oversees different aspects of the organization including administration, public relations, internal development, and all program and projects.
          Officers are elected by the General Staff and the Inter-Collegiate Council Representatives.
          Officers, like all other positions in UVSA, are non-paid volunteers. For a description of each position and duties, please refer to the UVSA Bylaws.
        </p>

        <h3 className="text-center font-['Bona_Nova_SC'] text-xl sm:text-2xl md:text-3xl font-bold text-[#364E63]">
          2025–2027 Officers
        </h3>
      </div>

      {/* Cards */}
      <div className="mt-6 md:mt-10 mx-auto flex flex-wrap justify-center md:max-w-[72%] lg:max-w-none gap-4 md:gap-8 lg:gap-10 px-2">
        {MEMBERS.map((m) => (
          <BoardCard
            key={m.name}
            name={m.name}
            roleShort={m.roleShort}
            roleFull={m.roleFull}
            email={m.email}
            imgSrc={m.imgSrc}
            description={m.description}
          />
        ))}
      </div>

      <div className="h-12 md:h-20" />
    </section>
  );
}

export default ExecutiveBoard;
