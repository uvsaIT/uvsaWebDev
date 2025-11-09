import React from 'react'
import ActiveMembersCard from '@/components/ActiveMembersCard'

type Props = {}

function ActiveMembers(props: Props) {
  const schools = [
    {
      logo: "/images/about/constituent-schools-and-iccs/Chapman Photos/Chapman Logo.jpg",
      schoolName: "CHAPMAN VSA",
      description: "Since 2016, Chapman University's Vietnamese Student Association has prioritized uniting students from diverse backgrounds regardless of race, gender, or ethnicity.",
      photos: [
        "/images/about/constituent-schools-and-iccs/Chapman Photos/Chapman Logo.jpg",
        "/images/about/constituent-schools-and-iccs/Chapman Photos/Chapman 1.jpg",
        "/images/about/constituent-schools-and-iccs/Chapman Photos/Chapman 2.jpg",
        "/images/about/constituent-schools-and-iccs/Chapman Photos/Chapman 3.jpeg",
        "/images/about/constituent-schools-and-iccs/Chapman Photos/Chapman 4.jpeg",
        "/images/about/constituent-schools-and-iccs/Chapman Photos/Chapman 5.jpg",
      ]
    },
    {
      logo: "/images/about/constituent-schools-and-iccs/CPP Photos/CPP VSA Logo.jpg",
      schoolName: "CAL POLY POMONA VSA",
      description: "The California State Polytechnic University, Pomona's Vietnamese Students Association (CPP VSA) is an organization that dedicates itself in creating an inclusive community.",
      photos: [
        "/images/about/constituent-schools-and-iccs/CPP Photos/CPP VSA Logo.jpg",
        "/images/about/constituent-schools-and-iccs/CPP Photos/CPP 1.jpg",
        "/images/about/constituent-schools-and-iccs/CPP Photos/CPP 2.jpg",
        "/images/about/constituent-schools-and-iccs/CPP Photos/CPP 3.jpg",
        "/images/about/constituent-schools-and-iccs/CPP Photos/CPP 4.jpg",
        "/images/about/constituent-schools-and-iccs/CPP Photos/CPP 5.jpg",
      ]
    },
    {
      logo: "/images/about/constituent-schools-and-iccs/CPSLO Photos/CPSLO Logo.png",
      schoolName: "CAL POLY SLO VSA",
      description: "We are Cal Poly SLO's Vietnamese Student Association! We are a social-cultural club that aims to promote and celebrate Vietnamese culture.",
      photos: [
        "/images/about/constituent-schools-and-iccs/CPSLO Photos/CPSLO Logo.png",
        "/images/about/constituent-schools-and-iccs/CPSLO Photos/CPSLO 1.jpg",
        "/images/about/constituent-schools-and-iccs/CPSLO Photos/CPSLO 2.jpg",
        "/images/about/constituent-schools-and-iccs/CPSLO Photos/CPSLO 3.jpg",
        "/images/about/constituent-schools-and-iccs/CPSLO Photos/CPSLO 4.webp",
        "/images/about/constituent-schools-and-iccs/CPSLO Photos/CPSLO 5.jpg",
      ]
    },
    {
      logo: "/images/about/constituent-schools-and-iccs/CSUF Photos/CSUF Logo.jpeg",
      schoolName: "CSUF VSA",
      description: "California State University, Fullerton's Vietnamese Student Association promotes Vietnamese culture and provides a supportive community for students.",
      photos: [
        "/images/about/constituent-schools-and-iccs/CSUF Photos/CSUF Logo.jpeg",
        "/images/about/constituent-schools-and-iccs/CSUF Photos/CSUF 1.jpeg",
        "/images/about/constituent-schools-and-iccs/CSUF Photos/CSUF 2.jpeg",
        "/images/about/constituent-schools-and-iccs/CSUF Photos/CSUF 3.JPEG",
        "/images/about/constituent-schools-and-iccs/CSUF Photos/CSUF 4.JPG",
        "/images/about/constituent-schools-and-iccs/CSUF Photos/CSUF 5.JPEG",
      ]
    },
    {
      logo: "/images/about/constituent-schools-and-iccs/CSULB Photos/CSULB Logo.jpg",
      schoolName: "CSULB VSA",
      description: "California State University, Long Beach's Vietnamese Student Association is dedicated to promoting Vietnamese culture and creating a supportive community.",
      photos: [
        "/images/about/constituent-schools-and-iccs/CSULB Photos/CSULB Logo.jpg",
        "/images/about/constituent-schools-and-iccs/CSULB Photos/CSULB 1.JPG",
        "/images/about/constituent-schools-and-iccs/CSULB Photos/CSULB 2.jpg",
        "/images/about/constituent-schools-and-iccs/CSULB Photos/CSULB 3.png",
        "/images/about/constituent-schools-and-iccs/CSULB Photos/CSULB 4.JPG",
        "/images/about/constituent-schools-and-iccs/CSULB Photos/CSULB 5.png",
      ]
    },
    {
      logo: "/images/about/constituent-schools-and-iccs/CSUN Photos/CSUN Logo.jpg",
      schoolName: "CSUN VSA",
      description: "California State University, Northridge's Vietnamese Student Association is committed to preserving and sharing Vietnamese culture.",
      photos: [
        "/images/about/constituent-schools-and-iccs/CSUN Photos/CSUN Logo.jpg",
        "/images/about/constituent-schools-and-iccs/CSUN Photos/CSUN 1.jpeg",
        "/images/about/constituent-schools-and-iccs/CSUN Photos/CSUN 2.jpeg",
        "/images/about/constituent-schools-and-iccs/CSUN Photos/CSUN 3.jpeg",
        "/images/about/constituent-schools-and-iccs/CSUN Photos/CSUN 4.jpeg",
        "/images/about/constituent-schools-and-iccs/CSUN Photos/CSUN 5.jpeg",
      ]
    },
    {
      logo: "/images/about/constituent-schools-and-iccs/CSUSM Photos/CSUSM Logo.jpg",
      schoolName: "CSUSM VSA",
      description: "California State University, San Marcos Vietnamese Student Association works to unite students through cultural appreciation and community engagement.",
      photos: [
        "/images/about/constituent-schools-and-iccs/CSUSM Photos/CSUSM Logo.jpg",
        "/images/about/constituent-schools-and-iccs/CSUSM Photos/CSUSM 1.jpg",
        "/images/about/constituent-schools-and-iccs/CSUSM Photos/CSUSM 2.jpg",
        "/images/about/constituent-schools-and-iccs/CSUSM Photos/CSUSM 3.jpg",
        "/images/about/constituent-schools-and-iccs/CSUSM Photos/CSUSM 4.jpg",
        "/images/about/constituent-schools-and-iccs/CSUSM Photos/CSUSM 5.png",
      ]
    },
    {
      logo: "/images/about/constituent-schools-and-iccs/SDSU Photos/SDSU Logo.jpg",
      schoolName: "SDSU VSA",
      description: "San Diego State University's Vietnamese Student Association celebrates Vietnamese heritage and fosters a strong community among students.",
      photos: [
        "/images/about/constituent-schools-and-iccs/SDSU Photos/SDSU Logo.jpg",
        "/images/about/constituent-schools-and-iccs/SDSU Photos/SDSU 1.JPG",
        "/images/about/constituent-schools-and-iccs/SDSU Photos/SDSU 2.jpeg",
        "/images/about/constituent-schools-and-iccs/SDSU Photos/SDSU 3.JPEG",
        "/images/about/constituent-schools-and-iccs/SDSU Photos/SDSU 4.JPG",
        "/images/about/constituent-schools-and-iccs/SDSU Photos/SDSU 5.jpg",
      ]
    },
    {
      logo: "/images/about/constituent-schools-and-iccs/UCI Photos/UCI Logo.png",
      schoolName: "UCI VSA",
      description: "University of California, Irvine's Vietnamese Student Association promotes cultural awareness and provides a welcoming community for all students.",
      photos: [
        "/images/about/constituent-schools-and-iccs/UCI Photos/UCI Logo.png",
        "/images/about/constituent-schools-and-iccs/UCI Photos/UCI 1.jpg",
        "/images/about/constituent-schools-and-iccs/UCI Photos/UCI 2.JPG",
        "/images/about/constituent-schools-and-iccs/UCI Photos/UCI 3.jpg",
        "/images/about/constituent-schools-and-iccs/UCI Photos/UCI 4.jpg",
        "/images/about/constituent-schools-and-iccs/UCI Photos/UCI 5.jpg",
      ]
    },
    {
      logo: "/images/about/constituent-schools-and-iccs/UCR Photos/UCR Logo.jpg",
      schoolName: "UCR VSA",
      description: "University of California, Riverside's Vietnamese Student Association is dedicated to celebrating Vietnamese culture and building lasting connections.",
      photos: [
        "/images/about/constituent-schools-and-iccs/UCR Photos/UCR Logo.jpg",
        "/images/about/constituent-schools-and-iccs/UCR Photos/UCR 1.jpeg",
        "/images/about/constituent-schools-and-iccs/UCR Photos/UCR 2.jpg",
        "/images/about/constituent-schools-and-iccs/UCR Photos/UCR 3.jpeg",
        "/images/about/constituent-schools-and-iccs/UCR Photos/UCR 4.JPEG",
        "/images/about/constituent-schools-and-iccs/UCR Photos/UCR 5.JPG",
      ]
    },
    {
      logo: "/images/about/constituent-schools-and-iccs/UCSB Photos/UCSB Logo.jpg",
      schoolName: "UCSB VSA",
      description: "University of California, Santa Barbara's Vietnamese Student Association creates a supportive environment for students to explore Vietnamese culture.",
      photos: [
        "/images/about/constituent-schools-and-iccs/UCSB Photos/UCSB Logo.jpg",
        "/images/about/constituent-schools-and-iccs/UCSB Photos/UCSB 1.jpeg",
        "/images/about/constituent-schools-and-iccs/UCSB Photos/UCSB 2.JPG",
        "/images/about/constituent-schools-and-iccs/UCSB Photos/UCSB 3.jpg",
        "/images/about/constituent-schools-and-iccs/UCSB Photos/UCSB 4.jpg",
        "/images/about/constituent-schools-and-iccs/UCSB Photos/UCSB 5.JPG",
      ]
    },
    {
      logo: "/images/about/constituent-schools-and-iccs/UCSD Photos/UCSD Logo.png",
      schoolName: "UCSD VSA",
      description: "University of California, San Diego's Vietnamese Student Association fosters cultural appreciation and community engagement among students.",
      photos: [
        "/images/about/constituent-schools-and-iccs/UCSD Photos/UCSD Logo.png",
        "/images/about/constituent-schools-and-iccs/UCSD Photos/UCSD 1.jpg",
        "/images/about/constituent-schools-and-iccs/UCSD Photos/UCSD 4.jpg",
      ]
    },
    {
      logo: "/images/about/constituent-schools-and-iccs/USC Photos/USC Logo.jpg",
      schoolName: "USC VSA",
      description: "University of Southern California's Vietnamese Student Association promotes Vietnamese heritage and creates meaningful connections within the Trojan community.",
      photos: [
        "/images/about/constituent-schools-and-iccs/USC Photos/USC Logo.jpg",
        "/images/about/constituent-schools-and-iccs/USC Photos/USC 1.jpg",
        "/images/about/constituent-schools-and-iccs/USC Photos/USC 2.jpg",
        "/images/about/constituent-schools-and-iccs/USC Photos/USC 3.JPG",
        "/images/about/constituent-schools-and-iccs/USC Photos/USC 4.jpg",
        "/images/about/constituent-schools-and-iccs/USC Photos/USC 5.jpg",
      ]
    },
  ];

  return (
    <>
        <div className="w-full pt-24 pb-24">
          {/* meet our active member section */}
          <div className='space-y-8 mb-16'>
            <h1 className='self-stretch text-center text-[#587432] text-4xl font-bold'>
              MEET OUR ACTIVE MEMBERS!
            </h1>
            <div 
              className="self-stretch text-zinc-900 text-xl font-normal font-['Bona_Nova'] mx-60"
              style={{
                textAlign: 'justify',
                textAlignLast: 'center'
              }}
            >
              Active members are organizations who have Inter-Collegiate Council Representatives with voting rights on the Council. Each member organization receives 1 vote on the Council regardless of the number of representatives assigned by the member organization. An active member with probation status is permitted to participate but not vote. Probation status is generally assigned to a new member and then upgraded to active member with a simple majority vote by current Council representatives.
            </div>
          </div>

          {/* Schools Grid */}
          <div className='flex flex-col items-center'>
            <h2 className="text-center text-[#364E63] text-2xl font-bold font-['Bona_Nova_SC'] leading-[100%] tracking-[0%] uppercase mb-12">
              2025-2026 constituent schools
            </h2>
            
            {/* Grid Layout - 3 columns */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12 max-w-7xl'>
              {schools.map((school, index) => (
                <div 
                  key={index}
                  className={`${
                    schools.length % 3 !== 0 && index >= Math.floor(schools.length / 3) * 3
                      ? 'col-start-2' 
                      : ''
                  }`}
                >
                  <ActiveMembersCard 
                    logo={school.logo}
                    schoolName={school.schoolName}
                    description={school.description}
                    buttonText="Read More"
                    photos={school.photos}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
    </>
  )
}

export default ActiveMembers