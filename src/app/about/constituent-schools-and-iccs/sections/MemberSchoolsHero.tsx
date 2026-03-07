import React from "react";
import ImageCarouselWithDots from "@/components/ImageCarouselWithDots";

function MemberSchoolsHero() {
  const images = [
    "/images/about/constituent-schools-and-iccs/Banner Photos/banner 1.jpg",
    "/images/about/constituent-schools-and-iccs/Banner Photos/banner 2.jpg",
    "/images/about/constituent-schools-and-iccs/Banner Photos/banner 3.jpg",
    "/images/about/constituent-schools-and-iccs/Banner Photos/banner 4.jpg",
    "/images/about/constituent-schools-and-iccs/Banner Photos/banner 5.jpg",
    "/images/about/constituent-schools-and-iccs/Banner Photos/banner 6.jpg",
    "/images/about/constituent-schools-and-iccs/Banner Photos/banner 7.jpg",
    "/images/about/constituent-schools-and-iccs/Banner Photos/banner 8.jpg",
  ];

  return (
    <>
      <div className="w-full min-h-[50vh] md:min-h-[60vh] lg:min-h-[80vh] bg-[#F19516]/90 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 lg:gap-16 px-6 md:px-12 lg:px-20 py-12 md:py-16 lg:py-20">
        <div className="flex justify-center flex-col text-center md:text-left w-full md:w-1/2">
          <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-[#9C0400] font-['Bona_Nova_SC']">
            <h1>MEMBER</h1>
            <h1>SCHOOLS</h1>
          </div>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl mt-4 md:mt-6 max-w-full md:max-w-[550px] lg:max-w-[600px]">
            Representing the Vietnamese collegiate community from various
            colleges across Southern California, Vietnamese Student Associations
            continue to strive towards their specific missions. UVSA provides a
            space for these organizations to collaborate through the
            Inter-Collegiate Council. Each member organization assigns 1-2
            representatives to assist in the coordination of inter-collegiate
            events. Membership into the Inter-Collegiate Council is voted upon
            and approved with simple majority of existing council
            representatives in office.
          </p>
        </div>
        {/* Carousel */}
        <div className="flex w-full md:w-1/2 justify-center">
          <ImageCarouselWithDots images={images} />
        </div>
      </div>
    </>
  );
}

export default MemberSchoolsHero;
