// app/about/teams/aboutSections/CabinetStaffTeams.tsx
import Link from "next/link";
import TeamCard from "@/components/TeamCard";

function CabinetStaffTeams() {
  return (
    <section id="teams" className="relative mx-auto w-[1440px] mb-[140px]">
      <div className="relative left-[184px] top-0 h-[934.83px] w-[1072px]">
        {/* Header */}
        <div className="absolute left-[44px] top-0 w-[984px] text-center">
          <div className="text-lime-700 text-4xl font-bold font-['Bona_Nova_SC']">
            CABINET STAFF – Teams
          </div>

          <div className="mt-[18px] text-zinc-900 text-xl font-normal font-['Bona_Nova']">
            UVSA’s Cabinet Staff includes supporting members who assist in
            upholding the organization’s programs, events, and operations. From
            the Inter-Collegiate Council to project teams, these individuals
            help UVSA grow behind the scenes. Each staff member plays a vital
            role in building community and carrying out UVSA’s mission. Read
            more about our teams by clicking on a card below to visit their
            page!
            <br />
            <br />
            {/* Separated section */}
            <div className="text-slate-600 text-xl font-bold font-['Bona_Nova'] mt-6">
              Interested in joining a team?
            </div>
            <div className="text-zinc-900 text-xl font-normal font-['Bona_Nova']">
              We’re always looking for dedicated volunteers who want to grow,
              collaborate, and make an impact. Whether you’re new to UVSA or a
              returning member, there’s a place for you! Reach out to a current
              staff member to learn more about how to get involved or view our
              open positions{" "}
              <Link
                href="#open-positions"
                className="text-pink-500 text-xl font-bold font-['Bona_Nova'] underline decoration-pink-500/50 underline-offset-2"
              >
                here.
              </Link>
            </div>
          </div>
        </div>

        {/* Section headers */}
        <div className="absolute left-[44px] top-[364px] w-[984px] text-center text-slate-600 text-3xl font-bold font-['Bona_Nova_SC']">
          General Staff
        </div>
        <div className="absolute left-[44px] top-[687px] w-[984px] text-center text-slate-600 text-3xl font-bold font-['Bona_Nova_SC']">
          Event Staff
        </div>

        {/* General Staff */}
        <div className="absolute left-0 top-[422px] grid w-[1072px] grid-cols-4 place-items-center gap-x-[22px]">
          <TeamCard
            href="/about/constituent-schools-and-iccs"
            imgSrc="/images/about/general-staff/iccs.jpg"
            title={
              <>
                Inter-Collegiate
                <br />
                Council
              </>
            }
          />
          <TeamCard
            href="/about/teams/media-team"
            imgSrc="/images/about/general-staff/Media Team.jpg"
            title={<>Media Team</>}
          />
          <TeamCard
            href="/pr-team" // Change link for pr-team page
            imgSrc="/images/about/general-staff/PR Team.jpg"
            title={<>PR Team</>}
          />
          <TeamCard
            href="/about/teams/webdev-team"
            imgSrc="/images/about/general-staff/DevTeam.jpg"
            title={
              <>
                Website
                <br />
                Development
                <br />
                Team
              </>
            }
          />
        </div>

        {/* Event Staff */}
        <div className="absolute left-[270px] top-[745px] grid grid-cols-2 gap-x-[22px]">
          <TeamCard
            href="/project-lead" // Change link for project lead page
            imgSrc="/images/about/general-staff/Project LEAD.jpg"
            title={<>Project LEAD</>}
          />
          <TeamCard
            href="https://tetfestival.org/tet-directors/"
            imgSrc="/images/about/general-staff/Tet Festival.jpg"
            target="_blank"
            rel="noopener noreferrer" // External link to Tết Festival page to new tab
            title={<>Tết Festival</>}
          />
        </div>
      </div>
    </section>
  );
}

export default CabinetStaffTeams;
