import React from "react";
import Image from "next/image";
import HorizontalRedStroke from "/public/images/home/HorizontalRedStroke.svg";
import HorizontalYellowStroke from "/public/images/home/HorizontalYellowStroke.svg";
import HorizontalOrangeStroke from "/public/images/home/HorizontalOrangeStroke.svg";

type TestimonialCardProps = {
  name: string;
  role: string;
  quote: string;
};

const TestimonialCard = ({ name, role, quote }: TestimonialCardProps) => {
  return (
    <div className="w-full max-w-[772px] mx-auto px-5 sm:px-8 md:px-10 py-6 sm:py-8 md:py-10 bg-gradient-to-br from-stone-50 to-white rounded-tl-[30px] sm:rounded-tl-[50px] rounded-tr-[1px] rounded-bl-[1px] rounded-br-[30px] sm:rounded-br-[50px] shadow-lg hover:shadow-xl transition-all duration-500 outline outline-2 outline-offset-[-2px] outline-[#F19516] flex flex-col justify-start items-start gap-3 sm:gap-4 overflow-hidden relative z-10 group hover:-translate-y-1">
      
      {/* Quote mark decoration */}
      <div className="absolute top-4 right-6 text-[#F19516] opacity-20 text-6xl sm:text-7xl md:text-8xl font-serif leading-none group-hover:opacity-30 transition-opacity duration-500">
        &ldquo;
      </div>
      
      {/* Quote text */}
      <div className="text-[#191919] text-sm sm:text-base md:text-lg font-normal font-['Bona_Nova'] leading-relaxed italic relative z-10 pr-8">
        &ldquo;{quote}&rdquo;
      </div>
      
      {/* Author info */}
      <div className="flex items-center gap-3 mt-2">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#9C0400] to-[#B5413D] flex items-center justify-center text-white font-bold text-lg">
          {name.charAt(0)}
        </div>
        <div>
          <div className="text-[#364E63] text-base sm:text-lg md:text-xl font-bold font-['Bona_Nova_SC']">
            {name}
          </div>
          <div className="text-[#587432] text-xs sm:text-sm font-medium">
            {role}
          </div>
        </div>
      </div>
    </div>
  );
};

const HomeTestimonials = () => {
  const testimonials = [
    {
      name: "Jenny Cao",
      role: "Project LEAD Camp Chair 2025 | UCSB '24 Alum",
      quote: 'UVSA SoCal has given me so many opportunities to not only grow as a leader, but also as a participant of community-building and as an individual. I’m so grateful for the memories and friendships that I’ve created within the space and hope to see future generations discover that spark as well!'
    },
    {
      name: "Alvin Pham",
      role: "UVSA Treasurer 2023-2025 | SDSU '23 Alum",
      quote: 'Coming into UVSA, I was looking for a community, but what I found was a home. It has been a rare space where I’ve felt consistently welcomed, safe, and seen. Beyond the events and the late nights, it is the people who have made this journey unforgettable. I will always cherish the lifelong friendships and memories I’ve made, as well as the personal growth that has helped me become a more confident version of myself. I am deeply grateful for every moment of development this organization has provided.'
    },
    {
      name: "",
      role: "",
      quote: "Coming soon!"
    }
  ];

  return (
    <div className="relative mt-8 sm:mt-12 md:mt-16 mb-20 sm:mb-32 md:mb-40 flex flex-col gap-6 sm:gap-8 px-4 sm:px-6 md:px-0">
      {/* Section header */}
      <div className="text-center mb-4 sm:mb-6">
        <h2 className="text-[#587432] text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC']">
          TESTIMONIALS
        </h2>
        <div className="flex items-center justify-center gap-2 mt-3">
          <div className="w-8 sm:w-12 h-0.5 bg-[#F19516] rounded-full" />
          <div className="w-2 h-2 bg-[#9C0400] rounded-full" />
          <div className="w-8 sm:w-12 h-0.5 bg-[#F19516] rounded-full" />
        </div>
        <p className="text-[#191919] text-sm sm:text-base md:text-lg mt-3 max-w-xl mx-auto">
          Hear from our community members
        </p>
      </div>
      
      {/* First card with top left fan */}
      <div className="relative w-full max-w-[772px] mx-auto">
        <div className="absolute left-0 top-0 -translate-x-[50%] -translate-y-[60%] w-32 sm:w-48 md:w-64 lg:w-80 h-auto pointer-events-none z-0 opacity-80">
          <Image
            src="/images/home/fan.png"
            alt=""
            width={400}
            height={250}
            className="w-full h-auto"
            priority={false}
          />
        </div>
        
        <TestimonialCard {...testimonials[0]} />
      </div>
      
      <TestimonialCard {...testimonials[1]} />
      
      {/* Last card with bottom right fan */}
      <div className="relative w-full max-w-[772px] mx-auto">
        <div className="absolute right-0 bottom-0 translate-x-[50%] sm:translate-x-[60%] translate-y-[50%] sm:translate-y-[60%] w-32 sm:w-48 md:w-64 lg:w-80 h-auto pointer-events-none z-0 rotate-35 opacity-80">
          <Image
            src="/images/home/fan.png"
            alt=""
            width={400}
            height={250}
            className="w-full h-auto"
            priority={false}
          />
        </div>
        
        <TestimonialCard {...testimonials[2]} />
      </div>

      {/* Background Strokes; images are imported locally to retain original dimensions */}
      <div className="relative w-full">
        <Image 
          src={HorizontalRedStroke}
          alt=""
          className="absolute mt-[-100px] sm:mt-[-130px] md:mt-[-160px] lg:mt-[-200px] xl:mt-[-230px] z-[-5] w-screen max-w-none left-1/2 -translate-x-1/2"
        />
        <Image 
          src={HorizontalYellowStroke}
          alt=""
          className="absolute mt-[-80px] sm:mt-[-110px] md:mt-[-140px] lg:mt-[-180px] xl:mt-[-210px] z-[-5] w-screen max-w-none left-1/2 -translate-x-1/2"
        />
        <Image 
          src={HorizontalOrangeStroke}
          alt=""
          className="absolute mt-[-75px] sm:mt-[-105px] md:mt-[-135px] lg:mt-[-175px] xl:mt-[-205px] z-[-5] w-screen max-w-none left-1/2 -translate-x-1/2"
        />
      </div>
    </div>
  );
};

export default HomeTestimonials;