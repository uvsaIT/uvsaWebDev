import React from "react";
import CoordinatorCard from "@/components/CoordinatorCard";

function Coordinators() {
  const MEMBERS = [
    {
      name: "Khang Vu",
      roleShort: "Co-CoRR",
      roleFull: "Council of Regional Representatives",
      email: "corr@uvsa.org",
      photo: "/images/about/coordinators/Khang Vu.jpg",
      description: `Serves as UVSA SoCal’s liaison to the Council of Regional Representatives (CoRR) within UNAVSA.
      Responsibilities include attending CoRR retreats and meetings, promoting UVSA engagement in the UNAVSA Conference
      and Collective Philanthropy Project (CPP), and upholding the UNAVSA Constitution. Term runs August 1–July 31.`,
    },
    {
      name: "Thaovi Nguyen",
      roleShort: "Co-CoRR",
      roleFull: "Council of Regional Representatives",
      email: "corr@uvsa.org",
      photo: "/images/about/coordinators/Thaovi Nguyen.jpeg",
      description: `Serves as UVSA SoCal’s liaison to the Council of Regional Representatives (CoRR) within UNAVSA.
      Responsibilities include attending CoRR retreats and meetings, promoting UVSA engagement in the UNAVSA Conference
      and Collective Philanthropy Project (CPP), and upholding the UNAVSA Constitution. Term runs August 1–July 31.`,
    },
    {
      name: "Aileen Le",
      roleShort: "Co-IRC",
      roleFull: "Internal Relations Coordinator",
      email: "irc@uvsa.org",
      photo: "/images/about/coordinators/Aileen Le Headshot.jpg",
      description: `Assists the Internal VP in managing event administration of Inter-Collegiate Council events.
      Ensures that ICC meetings and minutes are properly recorded and provides training to ICC in UVSA procedures.`,
    },
    {
      name: "Lindsay Bae",
      roleShort: "Co-IRC",
      roleFull: "Internal Relations Coordinator",
      email: "irc@uvsa.org",
      photo: "/images/about/coordinators/Lindsay bae.PNG",
      description: `Assists the Internal VP in managing event administration of Inter-Collegiate Council events.
      Ensures that ICC meetings and minutes are properly recorded and provides training to ICC in UVSA procedures.`,
    },
    {
      name: "William Huynh",
      roleShort: "Co-IRC",
      roleFull: "Internal Relations Coordinator",
      email: "irc@uvsa.org",
      photo: "/images/about/coordinators/Wilhelm Huynh.jpg",
      description: `Assists the Internal VP in managing event administration of Inter-Collegiate Council events.
      Ensures that ICC meetings and minutes are properly recorded and provides training to ICC in UVSA procedures.`,
    },
    {
      name: "Victor Dao",
      roleShort: "Media Coordinator",
      roleFull: "Media Coordinator",
      email: "media@uvsa.org",
      photo: "/images/about/coordinators/Victor Dao.jpg",
      description: `Leads Media Team in coordinating photographers and videographers to cover UVSA events.
      May provide coverage to local VSA events. Produces creatives for publishing on the website and social media.`,
    },
    {
      name: "Emily Yu",
      roleShort: "PR Coordinator",
      roleFull: "Public Relations Coordinator",
      email: "public.relations@uvsa.org",
      photo: "/images/uvsa-logo.png",
      description: `Leads UVSA’s strategy for communications, social media, and public relations to ensure clear, consistent messaging.
      Oversees the annual communications plan, online content creation and marketing data collection to position UVSA as the community’s primary info source.`,
    },
    {
      name: "Matthew Vuong",
      roleShort: "ERC",
      roleFull: "External Relations Coordinator",
      email: "erc@uvsa.org",
      photo: "/images/about/coordinators/Matthew Vuong.jpg",
      description: `Supports the External Vice President in representing UVSA within the Vietnamese community.
      Attends most community meetings and events, builds relationships with local organizations, and acts as the main point of contact between UVSA and the broader community.
      Maintains an up-to-date contact list of partner organizations.`,
    },
    {
      name: "Rich Truong",
      roleShort: "Alumni Coordinator",
      roleFull: "Alumni Coordinator",
      email: "alumni@uvsa.org",
      photo: "/images/about/coordinators/Rich Truong.jpg",
      description: `Oversees the building and maintaining relationships with alumni through social events,
      newsletters, and support campaigns using donor relationship managment software.`,
    },
    {
      name: "Alton Mai",
      roleShort: "Finance Coordinator",
      roleFull: "Finance Coordinator",
      email: "finance@uvsa.org",
      photo: "/images/about/coordinators/Alton Mai.jpg",
      description: `Supports the Treasurer with financial tasks and event budgeting, including Tet Festival planning.
      Helps facilitate Financial Management workshops, reviews expense authorizations, and assists with registration duties.
      Maintains ledgers, performs bank reconciliations, and handles data entry and discrepancy resolution.`,
    },
    {
      name: "Jocelyn Phan",
      roleShort: "IT/Web Coord.",
      roleFull: "IT/Web Coordinator",
      email: "it@uvsa.org",
      photo: "/images/about/coordinators/Jocelyn.jpg",
      description: `Systems administrator for backend platforms, such as Google Workspace for Nonprofits, Workplace by Meta,
      Webhosting by DigitalOcean, Customer Relationship Management by Salesforce, and more.`,
    },
    {
      name: "Bryan Dinh",
      roleShort: "Data Coord.",
      roleFull: "Data Analysis Coordinator",
      email: "data.analysis@uvsa.org",
      photo: "/images/uvsa-logo.png",
      description: `Manages organizational data across projects, events, and finances.
      Cleans, analyzes, and presents insights through dashboards in Power BI and Google Data Studio.
      Tracks engagement via CRM tools, and monitors key metrics. Ensures all data is accurate, consistent, and confidential.`,
    },
    {
      name: "Victoria Vo",
      roleShort: "HR Coord.",
      roleFull: "Human Resources Coordinator",
      email: "human.resources@uvsa.org",
      photo: "/images/uvsa-logo.png",
      description: `Assists the Secretary and Internal VP in screening, recruiting, and training department volunteer staff.
      Reviews and updates existing training protocols to meet industry standards.`,
    },
  ];

  // Split members into rows of 4
  const rows = [];
  for (let i = 0; i < MEMBERS.length; i += 4) {
    rows.push(MEMBERS.slice(i, i + 4));
  }

  return (
    <section className="relative mx-auto w-full max-w-[1440px]">
      {/* Title + description */}
      <div className="mx-auto max-w-[1246px] px-4">
        <h2 className="text-center font-['Bona_Nova_SC'] text-2xl sm:text-3xl font-bold text-[#587432]">
          CABINET STAFF - Coordinators
        </h2>

        <p className="mt-4 text-center font-['Bona_Nova'] text-base sm:text-lg md:text-xl text-[#191919]">
          Coordinators support UVSA's mission by leading specific areas of the organization such as public relations, finance, community outreach, and more!
          Each coordinator is responsible for planning and executing projects, collaborating with team members, and contributing to the growth and sustainability of UVSA's programs.
          Coordinators are selected by the Executive Board and serve as key members of the Cabinet Staff. All coordinator roles are non-paid volunteer positions and operate on a one-year term from June 1 to May 31.
        </p>

        <p className="mt-4 text-center font-['Bona_Nova'] text-base sm:text-lg md:text-xl text-[#191919]">
          For role-specific responsibilities, click on the cards below to reveal their position descriptions!
        </p>

        <h3 className="mt-6 text-center font-['Bona_Nova_SC'] text-xl sm:text-2xl font-bold text-[#364E63]">
          2025–2026 Coordinators
        </h3>
      </div>

      {/* Member Rows */}
      <div className="mt-6 sm:mt-8 mb-12 sm:mb-24 space-y-8 sm:space-y-10">
        {rows.map((row, i) => (
          <div
            key={i}
            className={`flex flex-wrap justify-center ${
              row.length < 5 ? "gap-x-4 sm:gap-x-6" : "gap-x-4 sm:gap-x-6"
            } gap-y-12 sm:gap-y-20 mx-auto max-w-[1246px] px-4`}
          >
            {row.map((m) => (
              <CoordinatorCard
                key={m.name}
                name={m.name}
                roleShort={m.roleShort}
                roleFull={m.roleFull}
                email={m.email}
                photo={m.photo}
                description={m.description}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Coordinators;
