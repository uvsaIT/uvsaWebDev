import React from "react";
import CoordinatorCard from "@/components/CoordinatorCard";

type Props = {};

function Coordinators(_props: Props) {
  const MEMBERS = [
    {
      name: "Khang Vu",
      role: "Co-CoRR",
      email: "corr@uvsa.org",
      photo: "/images/about/coordinators/Khang Vu.jpg",
    },
    {
      name: "Thaovi Nguyen",
      role: "Co-CoRR",
      email: "corr@uvsa.org",
      photo: "/images/about/coordinators/Thaovi Nguyen.jpeg",
    },
    {
      name: "Aileen Le",
      role: "Co-IRC",
      email: "irc@uvsa.org",
      photo: "/images/about/coordinators/Aileen Le Headshot.jpg",
    },
    {
      name: "Lindsay Bae",
      role: "Co-IRC",
      email: "irc@uvsa.org",
      photo: "/images/about/coordinators/Lindsay bae.PNG",
    },
    {
      name: "William Huynh",
      role: "Co-IRC",
      email: "irc@uvsa.org",
      photo: "/images/about/coordinators/Wilhelm Huynh.jpg",
    },
    {
      name: "Victor Dao",
      role: "Media Coordinator",
      email: "media@uvsa.org",
      photo: "/images/about/coordinators/Victor Dao.jpg",
    },
    {
      name: "Emily Yu",
      role: "PR Coordinator",
      email: "publicrelations@uvsa.org",
      photo: "/images/uvsa-logo.png",
    },
    {
      name: "Matthew Vuong",
      role: "ERC",
      email: "erc@uvsa.org",
      photo: "/images/about/coordinators/Matthew Vuong.jpg",
    },
    {
      name: "Rich Truong",
      role: "Alumni Coordinator",
      email: "alumni@uvsa.org",
      photo: "/images/about/coordinators/Rich Truong.jpg",
    },
    {
      name: "Alton Mai",
      role: "Finance Coordinator",
      email: "finance@uvsa.org",
      photo: "/images/about/coordinators/Alton Mai.jpg",
    },
    {
      name: "Jocelyn Phan",
      role: "IT/Web Coordinator",
      email: "it@uvsa.org",
      photo: "/images/about/coordinators/Jocelyn.jpg",
    },
    {
      name: "Bryan Dinh",
      role: "Data Analysis Coord.",
      email: "---@uvsa.org",
      photo: "/images/uvsa-logo.png",
    },
    {
      name: "Victoria Vo",
      role: "HR Coordinator",
      email: "---@uvsa.org",
      photo: "/images/uvsa-logo.png",
    },
  ];

  // Split into rows of 5 for manual centering of last row
  const rows = [];
  for (let i = 0; i < MEMBERS.length; i += 5) {
    rows.push(MEMBERS.slice(i, i + 5));
  }

  return (
    <section className="relative mx-auto w-[1440px]">
      {/* Title + blurb */}
      <div className="mx-auto max-w-[1246px] px-4">
        <h2 className="text-center font-['Bona_Nova_SC'] text-3xl font-bold text-lime-700">
          CABINET STAFF - Coordinators
        </h2>

        <p className="mt-4 text-center font-['Bona_Nova'] text-xl text-zinc-900">
          Coordinators support UVSA’s mission by leading specific areas of the organization such as public relations,
          finance, community outreach, and more! Each coordinator is responsible for planning and executing projects,
          collaborating with team members, and contributing to the growth and sustainability of UVSA’s programs.
          Coordinators are selected by the Executive Board and serve as key members of the Cabinet Staff. All coordinator
          roles are non-paid volunteer positions and operate on a one-year term from June 1 to May 31.
        </p>

        <p className="mt-4 text-center font-['Bona_Nova'] text-xl text-zinc-900">
          For role-specific responsibilities, click on the cards below to reveal their position descriptions!
        </p>

        <h3 className="mt-6 text-center font-['Bona_Nova_SC'] text-2xl font-bold text-slate-600">
          2025–2026 Coordinators
        </h3>
      </div>

      {/* Rows of cards */}
      <div className="mt-8 mb-24 space-y-10">
        {rows.map((row, i) => (
          <div
            key={i}
            className={`flex flex-wrap ${
              row.length < 5 ? "justify-center gap-x-6" : "justify-between"
            } gap-y-10 mx-auto max-w-[1246px] px-4`}
          >
            {row.map((m) => (
              <CoordinatorCard
                key={m.name}
                name={m.name}
                role={m.role}
                email={m.email}
                photo={m.photo}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Coordinators;