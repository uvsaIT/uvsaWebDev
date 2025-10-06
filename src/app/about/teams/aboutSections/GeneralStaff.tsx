import React from "react";
import ResourceCard from "@/components/ResourceCard";

type Props = {};

const generalStaffRows = [
  {
    title: "Media Team",
    description: "description about the team",
    href: "/about/teams/media-team",
  },
  {
    title: "Website Development Team",
    description: "description about the team",
    href: "/about/teams/webdev-team",
  },
  { title: "PR Team", description: "description about the team" },
  { title: "HR Team", description: "description about the team" },
  { title: "Data Team", description: "description about the team" },
];

function GeneralStaff(props: Props) {
  return (
    <section
      id="general-staff"
      className="max-w-[1440px] mx-auto px-4 md:px-10 py-16 scroll-mt-24"
    >
      <h2 className="text-center text-6xl font-bold mb-2">General Staff</h2>
      <p className="text-center text-3xl mb-8">
        different general staff team parts
      </p>

      <div className="mx-auto max-w-[1240px] grid gap-6">
        {generalStaffRows.map((row) => (
          <ResourceCard
            key={row.title}
            title={row.title}
            description={row.description}
            href={row.href}
          />
        ))}
      </div>
    </section>
  );
}

export default GeneralStaff;
