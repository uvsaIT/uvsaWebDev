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
      className="relative mx-auto w-[1440px] px-[100px] py-16 lg:pt-32 lg:pb-28 pt-24 pb-24 overflow-visible"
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
      <div className="relative z-10 grid grid-cols-12 gap-x-16 gap-y-10">
        {/* Left column */}
        <div className="col-span-12 lg:col-span-5">
          <h2
            id="open-positions-title"
            className="font-['Bona_Nova_SC'] text-4xl font-bold text-lime-700"
          >
            OPEN POSITIONS
          </h2>

          <p className="mt-6 max-w-[480px] font-['Bona_Nova'] text-xl text-zinc-900">
            Current opportunities are posted as they become available. Reach out
            to a current staff member for more information on ways to get
            involved!
          </p>

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSfk61wjDLP0dyXucb3hYEkhuUXZ-i-f2PoItXU6Fe_tQ4LDRg/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-md px-5 font-['Bona_Nova'] text-xl text-pink-500 outline outline-[2.61px] outline-offset-[-2.61px] outline-pink-500 hover:bg-pink-50 transition-colors"
          >
            Get Involved
          </a>
        </div>

        {/* Right column */}
        <div className="col-span-12 lg:col-span-7 space-y-6">
          {POSITIONS.map((item) => (
            <details
              key={item.id}
              className="group rounded-md bg-white outline outline-1 outline-offset-[-1px] outline-lime-700 open:shadow-[0_0_0_2px_rgba(124,166,113,0.35)] transition-all"
            >
              {/* Summary */}
              <summary
                className="list-none grid w-full grid-cols-[1fr_auto] items-center gap-4 px-6 py-5 cursor-pointer"
                aria-controls={`${item.id}-panel`}
              >
                <span className="font-['Bona_Nova'] text-2xl text-slate-600">
                  {item.title}
                </span>

                {/* Down Arrow */}
                <span
                  aria-hidden
                  className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-pink-500 transition-transform duration-300 group-open:rotate-180"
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
              <div id={`${item.id}-panel`} className="px-6 pb-6">
                {item.body}
              </div>
            </details>
          ))}
        </div>
      </div>

      <div className="h-24" />
    </section>
  );
}

export default OpenPositions;
