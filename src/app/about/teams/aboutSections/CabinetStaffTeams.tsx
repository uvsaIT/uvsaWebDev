// app/about/teams/aboutSections/CabinetStaffTeams.tsx
import Link from "next/link";
import TeamCard from "@/components/TeamCard";

function CabinetStaffTeams() {
  return (
    <section id="teams" className="relative mx-auto w-full max-w-[1440px] mb-16 md:mb-24 lg:mb-[140px] px-4">
      {/* Header */}
      <div className="text-center mb-12 md:mb-16">
        <div className="text-[#587432] text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC']">
          CABINET STAFF – Teams
        </div>

        <div className="mt-4 md:mt-[18px] text-[#191919] text-base sm:text-lg md:text-xl font-normal font-['Bona_Nova']">
          UVSA's Cabinet Staff includes supporting members who assist in
          upholding the organization's programs, events, and operations. From
          the Inter-Collegiate Council to project teams, these individuals
          help UVSA grow behind the scenes. Each staff member plays a vital
          role in building community and carrying out UVSA's mission. Read
          more about our teams by clicking on a card below to visit their
          page!
          <br />
          <br />
          {/* Separated section */}
          <div className="text-[#364E63] text-base sm:text-lg md:text-xl font-bold font-['Bona_Nova'] mt-4 md:mt-6">
            Interested in joining a team?
          </div>
          <div className="text-[#191919] text-base sm:text-lg md:text-xl font-normal font-['Bona_Nova']">
            We're always looking for dedicated volunteers who want to grow,
            collaborate, and make an impact. Whether you're new to UVSA or a
            returning member, there's a place for you! Reach out to a current
            staff member to learn more about how to get involved or view our
            open positions{" "}
            <Link
              href="#open-positions"
              className="text-[#D75B82] text-base sm:text-lg md:text-xl font-bold font-['Bona_Nova'] underline decoration-[#D75B82]/50 underline-offset-2"
            >
              here.
            </Link>
          </div>
        </div>
      </div>

      {/* General Staff Section */}
      <div className="mb-12 md:mb-16">
        <div className="text-center text-[#364E63] text-xl sm:text-2xl md:text-3xl font-bold font-['Bona_Nova_SC'] mb-6 md:mb-8">
          General Staff
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 place-items-center gap-4 md:gap-x-[22px]">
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
      </div>

      {/* Event Staff Section */}
      <div>
        <div className="text-center text-[#364E63] text-xl sm:text-2xl md:text-3xl font-bold font-['Bona_Nova_SC'] mb-6 md:mb-8">
          Event Staff
        </div>
        <div className="grid grid-cols-2 place-items-center gap-4 md:gap-x-[22px] max-w-2xl mx-auto">
          <TeamCard
            href="/events/project-lead" // Change link for project lead page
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
