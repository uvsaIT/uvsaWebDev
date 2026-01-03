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
        bgSrc="/images/about/webdev-team/webdev-banner.jpg"
        focalX={50}
        focalY={30}
      />

      {/* Wrapper for vertical spacing */}
      <div className="flex flex-col gap-12 md:gap-48 pb-[500px]">
        <HomeAbout />
        <HomeStats 
          bgSrc="/images/homepage/home-banner.jpg"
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
 