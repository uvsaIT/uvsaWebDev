import React from "react";
import ProfileCard from "@/components/ProfileCard";
import { Profile } from "@/types/profile";

type Props = {};

const executiveBoard: Profile[] = [
  {
    name: "Harold Nguyen",
    position: "Internal VP",
    contact: "ivp@uvsa.org",
    imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
  },
  {
    name: "Jolynna Dang",
    position: "External VP",
    contact: "evp@uvsa.org",
    imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
  },
  {
    name: "Victor Phan",
    position: "Secretary",
    contact: "secretary@uvsa.org",
    imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
  },
  {
    name: "Nha Nha Bui",
    position: "Treasurer",
    contact: "treasurer@uvsa.org",
    imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
  },
];

function ExecutiveBoard(props: Props) {
  return (
    <section
      id="executive-board"
      className="max-w-[1440px] mx-auto px-4 md:px-10 py-16 scroll-mt-24"
    >
      <h2 className="text-center text-6xl font-bold mb-6">Executive Board</h2>
      <p className="mx-auto max-w-[1026px] text-center text-2xl mb-12 leading-relaxed">
        The Executive Board manages UVSA’s day-to-day internal and external
        affairs by approving the organization’s annual planning schedules and
        operating budgets and serving as official representatives of the
        organization in the community. Each officer oversees different aspects
        of the organization including administration, public relations, internal
        development, and all program and projects. Officers are elected by the
        General Staff and the Inter-Collegiate Council Representatives.
        Officers, like all other positions in UVSA, are non-paid volunteers. For
        a description of each position and duties, please refer to the UVSA
        Bylaws.
      </p>

      <div className="flex flex-wrap justify-center items-start gap-20">
        {executiveBoard.map((p, i) => (
          <ProfileCard key={i} profile={p} />
        ))}
      </div>
    </section>
  );
}

export default ExecutiveBoard;
