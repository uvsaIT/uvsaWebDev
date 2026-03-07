import React from "react";
import Image from "next/image";

type Position = {
  id: string;
  title: string;
  body: React.ReactNode;
};

const POSITIONS: Position[] = [
  {
    id: "dev-coord",
    title: "Development Coordinator",
    body: (
      <p className="text-slate-700 leading-relaxed">
        Drives fundraising initiatives and donor engagement. Partners with
        PR/Media to support campaigns and tracks metrics in CRM dashboards.
      </p>
    ),
  },
  {
    id: "youth-coord",
    title: "Youth Coordinator",
    body: (
      <p className="text-slate-700 leading-relaxed">
        Supports youth programs, workshops, and outreach; coordinates with ICC
        and community partners on student-focused events.
      </p>
    ),
  },
  {
    id: "grant-writing",
    title: "Grant Writing Coordinator",
    body: (
      <p className="text-slate-700 leading-relaxed">
        Researches opportunities, drafts proposals, and manages submissions and
        reporting timelines with the Treasurer.
      </p>
    ),
  },
  {
    id: "media-member",
    title: "Media Team Member",
    body: (
      <p className="text-slate-700 leading-relaxed">
        Photo/video coverage at events, plus edits and deliverables for web &
        social.
      </p>
    ),
  },
  {
    id: "pr-member",
    title: "PR Team Member",
    body: (
      <p className="text-slate-700 leading-relaxed">
        Helps plan content calendar, write posts, and support cross-channel
        comms.
      </p>
    ),
  },
];

function OpenPositions() {
  return (
    <section
      id="open-positions"
      aria-labelledby="open-positions-title"
      className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-[100px] py-12 md:py-16 lg:py-24 overflow-visible"
    >
      {/* Decorative Corner Borders */}
      <Image
        src="/images/ui/corner-tl.png"
        alt=""
        width={180}
        height={180}
        aria-hidden
        className="pointer-events-none select-none absolute left-0 top-0 z-0 hidden lg:block"
      />
      <Image
        src="/images/ui/corner-br.png"
        alt=""
        width={180}
        height={180}
        aria-hidden
        className="pointer-events-none select-none absolute right-0 bottom-20 z-0 hidden lg:block"
      />

      {/* Main Content */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-x-8 lg:gap-x-16 gap-y-8 md:gap-y-10">
        {/* Left column */}
        <div className="col-span-1 lg:col-span-5">
          <h2
            id="open-positions-title"
            className="font-['Bona_Nova_SC'] text-2xl sm:text-3xl md:text-4xl font-bold text-[#587432]"
          >
            OPEN POSITIONS
          </h2>

          <p className="mt-4 md:mt-6 max-w-[480px] font-['Bona_Nova'] text-base sm:text-lg md:text-xl text-[#191919]">
            Current opportunities are posted as they become available. Reach out
            to a current staff member for more information on ways to get
            involved!
          </p>

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSfk61wjDLP0dyXucb3hYEkhuUXZ-i-f2PoItXU6Fe_tQ4LDRg/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 md:mt-8 inline-flex h-12 items-center justify-center rounded-md px-5 font-['Bona_Nova'] text-base sm:text-lg md:text-xl text-[#D75B82] outline outline-[2.61px] outline-offset-[-2.61px] outline-[#D75B82] hover:bg-[#D75B82] hover:text-white transition-colors"
          >
            Get Involved
          </a>
        </div>

        {/* Right column */}
        <div className="col-span-1 lg:col-span-7 space-y-4 md:space-y-6">
          {POSITIONS.map((item) => (
            <details
              key={item.id}
              className="group rounded-md bg-white outline outline-1 outline-offset-[-1px] outline-[#587432] open:shadow-[0_0_0_2px_rgba(124,166,113,0.35)] transition-all"
            >
              {/* Summary */}
              <summary
                className="list-none grid w-full grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 py-4 sm:py-5 cursor-pointer"
                aria-controls={`${item.id}-panel`}
              >
                <span className="font-['Bona_Nova'] text-lg sm:text-xl md:text-2xl text-[#364E63]">
                  {item.title}
                </span>

                {/* Down Arrow */}
                <span
                  aria-hidden
                  className="relative inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border-2 border-[#D75B82] transition-transform duration-300 group-open:rotate-180"
                >
                  <Image
                    src="/images/ui/pink_down_arrow.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="pointer-events-none select-none"
                  />
                </span>
              </summary>

              {/* Panel */}
              <div id={`${item.id}-panel`} className="px-4 sm:px-6 pb-4 sm:pb-6">
                {item.body}
              </div>
            </details>
          ))}
        </div>
      </div>

      <div className="h-16 md:h-24" />
    </section>
  );
}

export default OpenPositions;
