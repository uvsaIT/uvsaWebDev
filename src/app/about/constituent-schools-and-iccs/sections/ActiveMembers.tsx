import React from 'react'
import ActiveMembersCard from '@/components/ActiveMembersCard'

type Props = {}

function ActiveMembers(props: Props) {
  const schools = [
    {
      logo: "/images/about/constituent-schools-and-iccs/Chapman Photos/Chapman Logo.jpg",
      schoolName: "CHAPMAN VSA",
      description: "Since 2016, Chapman University's Vietnamese Student Association has prioritized uniting students from diverse backgrounds regardless of race, gender, ethnicity, age, etc. Over the years, a youth community has blossomed into a lifelong family through the shared interest in learning about Vietnamese culture and heritage. Lastly, we want to continue to celebrate/welcome all that are committed to encouraging Vietnamese and Vietnamese-American culture into the community!",
      majorEvents: [
        "Survey Says",
        "Vietnamese Culture Night"
      ],
      contact: {
        instagram: "https://www.instagram.com/chapmanvsa/",
        facebook: "https://www.facebook.com/chapmanvsa/",
        email: "chapmanvsa@gmail.com"
      },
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
      description: "The Vietnamese Student Association at Cal Poly Pomona is a social and cultural organization dedicated to promoting Vietnamese cultural awareness and fostering a sense of community on campus. Founded in 1969, CPP VSA has grown continuously, providing a welcoming space for students to connect, learn, and celebrate Vietnamese heritage. On campus, we are also part of the Multicultural Council (MCC), supporting and collaborating with other cultural organizations to foster inclusivity. Our mission is to expand the Vietnamese community and create a home away from home for our members, welcoming anyone interested in Vietnamese culture to join us.",
      majorEvents: [
        "VIETWIT",
        "Vietnamese Culture Night"
      ],
      contact: {
        instagram: "https://www.instagram.com/cppvsa/",
        facebook: "https://www.facebook.com/cppvsa/",
        website: "https://www.cppvsa.com/",
        email: "cppvsa@gmail.com"
      },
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
      description: "We are Cal Poly SLO's Vietnamese Student Association! We are a social-cultural club that aims to promote and celebrate Vietnamese culture. We're a welcoming community that loves hosting fun games and activities. We have food nights, our ACE (Big/Little) program, and our external, Saigon Runway! We look forward to seeing you at our unforgettable events!",
      majorEvents: [
        "Saigon Runway",
        "Super Saigon Showdown",
        "Food Nights",
        "Winter Formal"
      ],
      contact: {
        instagram: "https://www.instagram.com/cpslovsa/",
        email: "cpslovsa@gmail.com"
      },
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
      description: "We are the California State University, Fullerton Vietnamese Student Association. Our mission is to promote and preserve the Vietnamese culture and identity in our community through fun, educational, and philanthropic events. We welcome all who want to join us no matter their, race, religion, ethnicity, age, gender, sexual orientation, or disability.",
      majorEvents: [
        "Get to the Point",
        "Vietnamese Culture Night"
      ],
      contact: {
        instagram: "https://www.instagram.com/csufvsa/",
        facebook: "https://www.facebook.com/csufvsa/",
        website: "https://www.csufvsa.com/",
        email: "csufvsa@gmail.com"
      },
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
      description: "The Vietnamese Student Association (VSA) of California State University Long Beach (CSULB) is formed on the idea of uniting individuals with a common interest in education, social involvement and cultural development of the Vietnamese community. Although a Vietnamese cultural club, we do not discriminate. We are very open-minded and diverse in membership, because we believe every person is unique and worth getting to know. We make sure everyone feels welcomed and that they know they can belong within our family as well.",
      majorEvents: [
        "Long Beach Lip Sync",
        "Vietnamese Culture Night"
      ],
      contact: {
        instagram: "https://www.instagram.com/csulbvsa/",
        facebook: "https://www.facebook.com/csulbvsa/",
        website: "https://www.csulbvsa.com/",
        email: "csulbvsa@gmail.com"
      },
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
      description: "The Vietnamese Student Association (VSA) of California State University, Northridge is a non-profit student organization that aims to provide a safe space for individuals to create a network of support, friendships, and leaderships. We anticipate to educate our peers about the traditions of Vietnam to preserve and create a greater presence at CSUN. By striving to maintain a safe environment, we deliver social connections and cultural parallelisms through interpersonal relationships, outreaches in Asian Pacific Islander and Southeast Asian Communities, and a culture show. VSA aspires to expand the different characteristics of the Vietnamese Culture to create a stronger understanding of who we are, our values and traditions within and beyond the CSUN community.",
      majorEvents: [
        "Cinemania",
        "Vietnamese Culture Night"
      ],
      contact: {
        instagram: "https://www.instagram.com/csunvsa/",
        facebook: "https://www.facebook.com/csunvsa/",
        website: "https://www.csunvsa.org/",
        email: "csunvsa@gmail.com"
      },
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
      description: "The Vietnamese Student Association at California State University San Marcos strives to share and preserve Vietnamese-American culture on campus and in the local community. We also strive to create a safe space for all college students and to ensure the academic success of our members.",
      majorEvents: [
        "Gettin' Hot",
        "Vietnamese Culture Night"
      ],
      contact: {
        instagram: "https://www.instagram.com/csusmvsa/",
        facebook: "https://www.facebook.com/csusmvsa/",
        website: "https://www.csusmvsa.org/",
        email: "csusmvsa@gmail.com"
      },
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
      description: "The mission of the Vietnamese Student Association on the San Diego State University campus is to promote, educate, and preserve the Vietnamese culture. We execute events such as social and cultural celebrations to become an active organization to serve the larger Vietnamese community.",
      majorEvents: [
        "Back to the Jamprov!",
        "Vietnamese Culture Night"
      ],
      contact: {
        instagram: "https://www.instagram.com/sdsuvsa/",
        facebook: "https://www.facebook.com/sdsuvsa/",
        website: "https://www.sdsuvsa.org/",
        email: "sdsuvsa@gmail.com"
      },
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
      description: "Since 1979 the Vietnamese Student Association at the University of California Irvine strives to educate both the student body at UCI and the local community about the Vietnamese American culture. Our organization continually provides students with the opportunity to learn and to participate in community efforts. VSA promotes the Vietnamese culture at UCI through creative and entertaining weekly meetings, as well as by offering a wide range of social and cultural activities geared towards varying member talents and interests. VSA members can partake in various activities such as intramural sports, modern dance, traditional dance, lion dance, choir, acting, and much more. Major events hosted annually include the annual Rose Pageant and Vietnamese Culture Night, open to all students and surrounding communities.",
      majorEvents: [
        "Rose Pageant",
        "Viet Voices",
        "Vietnamese Culture Night"
      ],
      contact: {
        instagram: "https://www.instagram.com/ucivsa/",
        facebook: "https://www.facebook.com/ucivsa/",
        email: "ucivsa@gmail.com"
      },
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
      description: "The Vietnamese Student Association at University of California Riverside aims to build a strong community to promote and preserve the culture of Viet Nam on campus. For the past 34 years that the organization has existed, we have opened arms to and provided a home away from home to many students here at UC Riverside and is open to anyone interested in the Vietnamese culture. In recent years, VSA at UCR aims towards the idea of \"come as friends, stay as family.\"",
      majorEvents: [
        "Viet Idol",
        "Vietnamese Culture Night"
      ],
      contact: {
        instagram: "https://www.instagram.com/ucrvsa/",
        facebook: "https://www.facebook.com/ucrvsa/",
        website: "https://www.ucrvsa.com/",
        email: "ucrvsa@gmail.com"
      },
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
      description: "The Vietnamese Student Association at University of California, Santa Barbara strives to build a strong community to preserve and share the Vietnamese heritage among our members and campus. For the past 25 years (est. 1997), we have welcomed countless students into our intimate family and provided a voice for Vietnamese American and Asian American youths here at UCSB. Our organization is open to anyone interested in learning about our Vietnamese culture!",
      majorEvents: [
        "Pho King",
        "Vietnamese Culture Night",
        "VOICE"
      ],
      contact: {
        instagram: "https://www.instagram.com/ucsbvsa/",
        facebook: "https://www.facebook.com/ucsbvsa/",
        website: "https://www.ucsbvsa.org/",
        email: "ucsbvsa@gmail.com"
      },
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
      description: "The Vietnamese Student Association at UCSD, established in 1977, has grown and progressed into an organization that exposes the Vietnamese culture through academics, social, cultural, and community events. Each year UCSD VSA strives to educate and help its members find an interest in the Vietnamese culture and encourage them to get involved with the community.",
      majorEvents: [
        "La Jolla S'mores Bonfire",
        "Wild n' Culture",
        "Vietnamese Culture Night"
      ],
      contact: {
        instagram: "https://www.instagram.com/ucsdvsa/",
        facebook: "https://www.facebook.com/ucsdvsa/",
        website: "https://www.ucsdvsa.org/",
        email: "ucsdvsa@gmail.com"
      },
      photos: [
        "/images/about/constituent-schools-and-iccs/UCSD Photos/UCSD Logo.png",
        "/images/about/constituent-schools-and-iccs/UCSD Photos/UCSD 1.jpg",
        "/images/about/constituent-schools-and-iccs/UCSD Photos/UCSD 4.jpg",
      ]
    },
    {
      logo: "/images/about/constituent-schools-and-iccs/USC Photos/USC Logo.jpg",
      schoolName: "USC VSA",
      description: "The Vietnamese Student Association (VSA) at USC was founded in 1976 by a small group of Vietnamese immigrants who came together to create a cultural space within the diverse student body. Over the years, VSA has grown into an active organization promoting Vietnamese and Vietnamese-American culture both on campus and in the greater Los Angeles community. We believe that understanding culture is essential for a holistic academic experience and strive to implement community service projects benefiting Los Angeles. Reflecting the Trojan family, VSA is dedicated to improving the lives of those around them.",
      majorEvents: [
        "Finding Yeu"
      ],
      contact: {
        instagram: "https://www.instagram.com/uscvsa/",
        facebook: "https://www.facebook.com/uscvsa/",
        website: "https://www.uscvsa.com/",
        email: "uscvsa@gmail.com"
      },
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
                    majorEvents={school.majorEvents}
                    contact={school.contact}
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