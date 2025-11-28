import React from "react";
import ImageCarouselWithDots from "@/components/ImageCarouselWithDots";

type Props = {};

function MemberSchoolsHero(props: Props) {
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
      <div className="w-full min-h-[60vh] md:min-h-[75vh] lg:min-h-[85vh] bg-[#F19516]/90 flex flex-row">
        <div className="flex justify-center flex-col">
          <div className="ms-24 mb-4 text-8xl font-bold text-[#9C0400]">
            <h1>MEMBER</h1>
            <h1>SCHOOLS</h1>
          </div>
          <p className="ms-24 me-24 text-2xl">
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
        <div className="flex me-24">
          <ImageCarouselWithDots images={images} />
        </div>
      </div>
    </>
  );
}

export default MemberSchoolsHero;
