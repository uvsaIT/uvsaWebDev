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
      <div className="w-full min-h-[40vh] md:min-h-[60vh] lg:min-h-[75vh] bg-[#F19516]/90 flex flex-col md:flex-row">
        <div className="flex justify-center flex-col px-4 md:px-8 lg:px-24 py-12 md:py-0">
          <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#9C0400]">
            <h1>MEMBER</h1>
            <h1>SCHOOLS</h1>
          </div>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mt-4 md:mt-0">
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
        <div className="flex px-4 md:px-8 lg:px-24 py-8 md:py-0">
          <ImageCarouselWithDots images={images} />
        </div>
      </div>
    </>
  );
}

export default MemberSchoolsHero;
