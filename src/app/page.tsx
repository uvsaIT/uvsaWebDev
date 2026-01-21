import Image from "next/image";
import HomeBanner from "./home-sections/HomeBanner";
import HomeAbout from "./home-sections/HomeAbout";
import HomeStats from "./home-sections/HomeStats";
import HomeInitiative from "./home-sections/HomeInitiative";
import HomeSupport from "./home-sections/HomeSupport";
import HomeDirectory from "./home-sections/HomeDirectory";
import HomeEvents from "./home-sections/HomeEvents";
import HomeTestimonials from "./home-sections/HomeTestimonials";

export default function Home() {
  return (
    <>
      <HomeBanner
        bgSrc="/images/shared/staff banner.jpg" // place holder
        focalX={50}
        focalY={30}
      />

        {/* Wrapper for vertical spacing */}
            <div className="flex flex-col gap-12 md:gap-48 pb-80 md:pb-[16rem] lg:pb-[32rem] relative">
              {/* Lotus decoration */}
              <div className="absolute right-4 md:right-20 lg:right-28 top-[50px] md:top-[40px] lg:top-[25px] w-74 md:w-90 lg:w-120 h-auto pointer-events-none z-0 hidden lg:block">
                <Image
                  src="/images/home/lotus.png"
                  alt=""
                  width={320}
                  height={800}
                  className="w-full h-auto"
                  priority={false}
                />
              </div>

        <HomeAbout />
        <HomeStats 
          bgSrc="/images/shared/staff banner.jpg"
          focalX={50}
          focalY={25}
        />
        <HomeInitiative />
        <HomeSupport />
        <HomeEvents />
        <HomeDirectory />
        <HomeTestimonials />
      </div>
    </>
  );
}