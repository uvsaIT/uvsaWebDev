import React from 'react';
import ICCProfileCard from './IccProfileCard';
import { ICCProfile } from "@/types/iccprofile";

const iccProfiles: ICCProfile[] = [
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Tri-An Pham",
    school: "Cal Poly San Luis Obispo",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Jonathan Le",
    school: "Cal Poly Pomona",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Ryan Truong",
    school: "Cal Poly Pomona",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Rachel Sy",
    school: "Chapman University",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "James Ross",
    school: "Chapman University",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Jean-Luc Nguyen",
    school: "CSU Fullerton",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Solavi Seng",
    school: "CSU Fullerton",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Vuong Mai",
    school: "CSU Long Beach",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Adrian Huynh",
    school: "CSU Northridge",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Joel An",
    school: "CSU Northridge",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Nathan Mixay",
    school: "CSU San Marcos",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Ethan Truong",
    school: "CSU San Marcos",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Nick Nguyen",
    school: "SDSU",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Jonathan Nguyen",
    school: "SDSU",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Anson Dinh",
    school: "UC Irvine",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Victoria Vo",
    school: "UC Irvine",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Derek Nguyen",
    school: "UC Riverside",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Paris Lee",
    school: "UC Riverside",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Andrian Le",
    school: "UC Santa Barbara",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Luke Nguyen",
    school: "UC Santa Barbara",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Kirsten Ngo",
    school: "UC San Diego",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Stephanie Nguyen",
    school: "UC San Diego",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Lindsey Ho",
    school: "USC",
  },
  {
    imageURL: "https://i.imgur.com/Ieu0l33.jpeg",
    name: "Theo Truong",
    school: "USC",
  },
];

type Props = {}

function MeetOurICCs(props: Props) {
  return (
    <>
        <div className="w-[1012px] mx-auto h-32 text-center justify-start text-black text-6xl font-bold font-['Inter']">Meet Our ICCs!</div>
        <div className="w-[1057px] mx-auto text-center justify-start text-black text-2xl font-normal font-['Inter']">The Inter-Collegiate Council, 
          or ICC, consists of representatives from each member school of UVSA who are responsible for the planning of inter-collegiate activities and 
          providing their respective member schools the opportunity to network with students at other campuses. Member schools consist of officially 
          recognized Vietnamese student organizations from colleges across Southern California who are admitted or removed by simple majority vote of the council. 
          The ICC select a Chair and Vice Chair who will be responsible for the council’s coordination for the year. For a description of each position and duties, 
          please refer to the UVSA Bylaws.
        </div>

      {/* Profiles Grid */}
			<div className='max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-16 my-20 px-4'>
				{iccProfiles.map((profile, index) => (
					<ICCProfileCard key={index} iccprofile={profile} />
				))}
			</div>

    </>
  )
}

export default MeetOurICCs