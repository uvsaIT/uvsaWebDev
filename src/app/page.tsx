import Image from "next/image";
import HomeBanner from "./home-sections/HomeBanner";
import HomeAbout from "./home-sections/HomeAbout";

export default function Home() {
  return (
    <><HomeBanner
      bgSrc="/images/about/webdev-team/webdev-banner.jpg" // this needs to be changed to the actual image
      focalX={50} // horizontal position (0–100%)
      focalY={30} // vertical position (0–100%)
    /><HomeAbout /></>
  );
}
