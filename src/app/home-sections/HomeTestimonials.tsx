import React from "react";
import Image from "next/image";
import HorizontalRedStroke from "/public/images/home/HorizontalRedStroke.svg";
import HorizontalYellowStroke from "/public/images/home/HorizontalYellowStroke.svg";
import HorizontalOrangeStroke from "/public/images/home/HorizontalOrangeStroke.svg";

const Card = ({ title, description }: { title: string; description: string }) => {
  return (
    <div className="w-full max-w-[772px] mx-auto px-10 py-7 bg-stone-50 rounded-tl-[50px] rounded-tr-[1px] rounded-bl-[1px] rounded-br-[50px] shadow-[0px_0px_4px_4px_rgba(241,149,22,0.25)] outline outline-2 outline-offset-[-2px] outline-[#F19516] flex flex-col justify-start items-start gap-3 overflow-hidden relative z-10">
      
      {/* Title */}
      <div className="text-[#364E63] text-3xl font-bold font-['Bona_Nova_SC']">
        {title}
      </div>
      
      {/* Description */}
      <div className="text-[#000000] text-xl font-normal font-['Bona_Nova']">
        {description}
      </div>
    </div>
  );
};

const HomeTestimonials = () => {
  return (
    <div className="relative mt-16 mb-40 flex flex-col gap-6">
      <div className="text-center justify-start text-lime-700 text-4xl font-bold font-['Bona_Nova_SC']">
        TESTIMONIALS
      </div>
      
      {/* First card with top left fan */}
      <div className="relative w-full max-w-[772px] mx-auto">
        <div className="absolute left-0 top-0 -translate-x-[50%] -translate-y-[60%] w-48 sm:w-56 md:w-64 lg:w-80 xl:w-96 h-auto pointer-events-none z-0">
          <Image
            src="/images/home/fan.png"
            alt=""
            width={400}
            height={250}
            className="w-full h-auto"
            priority={false}
          />
        </div>
        
        <Card
          title="Post Title"
          description="Post Description: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. "
        />
      </div>
      
      <Card
        title="Post Title"
        description="Post Description: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. "
      />
      
      {/* Last card with bottom right fan */}
      <div className="relative w-full max-w-[772px] mx-auto">
        <div className="absolute right-0 bottom-0 translate-x-[60%] translate-y-[60%] w-48 sm:w-56 md:w-64 lg:w-80 xl:w-96 h-auto pointer-events-none z-0 rotate-35">
          <Image
            src="/images/home/fan.png"
            alt=""
            width={400}
            height={250}
            className="w-full h-auto"
            priority={false}
          />
        </div>
        
        <Card
          title="Post Title"
          description="Post Description: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. "
        />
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