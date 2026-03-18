import React from 'react';
import ICCProfileCard from './IccProfileCard';
import { ICCProfile } from "@/types/iccprofile";

const iccProfiles: ICCProfile[] = [
  {
    imageURL: "/images/icc-profiles/vuong-mai-csulb-icc.png",
    name: "Vuong Mai**",
    school: "CSU Long Beach",
    email: "cslub.icc@uvsa.org"
  },
  {
    imageURL: "/images/icc-profiles/theo-truong-usc-icc.png",
    name: "Theo Truong*",
    school: "USC",
    email: "usc.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/tri-an-pham-cpslo-icc.png",
    name: "Tri-An Pham",
    school: "Cal Poly San Luis Obispo",
    email: "cpslo.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/jonathan-le-cpp-icc.png",
    name: "Jonathan Le",
    school: "Cal Poly Pomona",
    email: "cpp.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/ryan-truong-cpp-icc.png",
    name: "Ryan Truong",
    school: "Cal Poly Pomona",
    email: "cpp.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/rachel-sy-chapman-icc.png",
    name: "Rachel Sy",
    school: "Chapman University",
    email: "chapman.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/james-ross-chapman-icc.png",
    name: "James Ross",
    school: "Chapman University",
    email: "chapman.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/milo-mooshagian-csuf-icc.jpg",
    name: "Milo Mooshagian",
    school: "CSU Fullerton",
    email: "csuf.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/adrian-huynh-csun-icc.png",
    name: "Adrian Huynh",
    school: "CSU Northridge",
    email: "csun.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/joel-an-csun-icc.png",
    name: "Joel An",
    school: "CSU Northridge",
    email: "csun.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/nathan-mixay-csusm-icc.png",
    name: "Nathan Mixay",
    school: "CSU San Marcos",
    email: "csusm.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/ethan-truong-csusm-icc.png",
    name: "Ethan Truong",
    school: "CSU San Marcos",
    email: "csusm.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/nick-nguyen-sdsu-icc.png",
    name: "Nick Nguyen",
    school: "SDSU",
    email: "sdsu.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/jonathan-nguyen-sdsu-icc.png",
    name: "Jonathan Nguyen",
    school: "SDSU",
    email: "sdsu.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/anson-dinh-uci-icc.png",
    name: "Anson Dinh",
    school: "UC Irvine",
    email: "uci.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/victoria-vo-uci-icc.png",
    name: "Victoria Vo",
    school: "UC Irvine",
    email: "uci.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/derek-nguyen-ucr-icc.png",
    name: "Derek Nguyen",
    school: "UC Riverside",
    email: "ucr.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/paris-lee-ucr-icc.png",
    name: "Paris Lee",
    school: "UC Riverside",
    email: "ucr.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/andrian-le-ucsb-icc.png",
    name: "Andrian Le",
    school: "UC Santa Barbara",
    email: "ucsb.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/luke-nguyen-ucsb-icc.png",
    name: "Luke Nguyen",
    school: "UC Santa Barbara",
    email: "ucsb.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/kirsten-ngo-ucsd-icc.png",
    name: "Kirsten Ngo",
    school: "UC San Diego",
    email: "ucsd.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/stephanie-nguyen-ucsd-icc.png",
    name: "Stephanie Nguyen",
    school: "UC San Diego",
    email: "ucsd.icc@uvsa.org",
  },
  {
    imageURL: "/images/icc-profiles/lindsey-ho-usc-icc.png",
    name: "Lindsey Ho",
    school: "USC",
    email: "usc.icc@uvsa.org",
  },
];

function MeetOurICCs() {
  return (
    <>
        <div className="self-stretch text-center justify-start text-[#587432] text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC'] px-4">
          MEET THE INTER-COLLEGIATE COUNCIL!
        </div>
        <div className="w-full max-w-[1057px] mx-auto text-center justify-start text-black text-sm sm:text-base md:text-lg lg:text-xl font-normal mt-6 md:mt-10 px-4">
          The Inter-Collegiate Council, or ICC, consists of representatives from each member school of UVSA who are responsible for the planning of inter-collegiate activities and
          providing their respective member schools the opportunity to network with students at other campuses. Member schools consist of officially
          recognized Vietnamese student organizations from colleges across Southern California who are admitted or removed by simple majority vote of the council.
          The ICC select a <strong>Chair**</strong> and <strong>Vice Chair*</strong> who will be responsible for the council's coordination for the year. For a description of each position and duties,
          please refer to the UVSA Bylaws.
        </div>
        <div className="self-stretch text-center justify-start text-[#364E63] text-xl sm:text-2xl md:text-3xl font-bold font-['Bona_Nova_SC'] mt-8 md:mt-15 px-4">2025-2026 REPRESENTATIVES</div>

      {/* Profiles Grid */}
			<div className='max-w-[1440px] mx-auto my-12 md:my-20 px-4'>
				<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-16'>
					{iccProfiles.slice(0, 20).map((profile, index) => (
						<ICCProfileCard key={index} iccprofile={profile} />
					))}
				</div>

      {/* Last row */}
				<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mt-8 md:mt-16 justify-items-center max-w-[1100px] mx-auto'>
					{iccProfiles.slice(20).map((profile, index) => (
						<ICCProfileCard key={index + 20} iccprofile={profile} />
					))}
				</div>
			</div>

    </>
  )
}

export default MeetOurICCs
