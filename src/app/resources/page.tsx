import ComingSoon from '@/components/ComingSoon';

const Resources = () => {
	return <ComingSoon />;
};

export default Resources;

{/* 
import React from "react";

function Resources() {
  return (

    <main className="bg-white text-black">
      <section
        className="flex flex-col justify-center items-center w-full px-4 py-16 sm:py-20 md:py-24"
        style={{
          backgroundColor: "#D9D9D9",
          minHeight: "400px",
        }}
      >
        <div className="max-w-[1200px] w-full mx-auto text-center">
          <h1
            className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[64px] leading-[100%] mb-4 sm:mb-6 md:mb-8 font-[Inter]"
            style={{
              fontFamily: "Inter, sans-serif",
            }}
          >
            Resources
          </h1>

          <p
            className="font-normal text-base sm:text-lg md:text-xl lg:text-[24px] leading-[100%] mx-auto font-[Inter] px-4"
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
              maxWidth: "1026px",
            }}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
            veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
            commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
            velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
        </div>
      </section>


      <section
        className="flex flex-col items-center py-16 sm:py-20 px-4"
      >
        {[
          {
            title: "Forms",
            text: "Forms on this page are related to accounts receivable and accounts payable, requests for the System Admin of the UVSA website, and social media requests.",
          },
          {
            title: "Gallery Link",
            text: "View all photos from past events here! All rights credited to UVSA Media Team.",
          },
          {
            title: "Contact Us",
            text: "Contact us for questions, forms, or any additional support.",
          },
        ].map((card, i) => (
          <div
            key={i}
            className="relative w-full max-w-[1240px] p-6 sm:p-8 md:p-12"
            style={{
              backgroundColor: "#D9D9D9",
              minHeight: "213px",
            }}
          >
            <h2
              className="font-bold text-2xl sm:text-3xl md:text-4xl font-[Inter] mb-4 sm:mb-6"
              style={{
                fontFamily: "Inter, sans-serif",
              }}
            >
              {card.title}
            </h2>
            <p
              className="font-normal text-base sm:text-lg md:text-xl lg:text-[24px] font-[Inter] pr-12 sm:pr-16 md:pr-20"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
              }}
            >
              {card.text}
            </p>
            <div
              className="absolute top-1/2 -translate-y-1/2 right-4 sm:right-6 md:right-12"
              style={{
                backgroundColor: "#BBBBBB",
                width: "40px",
                height: "40px",
                minWidth: "40px",
                minHeight: "40px",
                borderRadius: "50%",
              }}
            ></div>
          </div>
        ))}
      </section>
    </main>
  );
};

export default Resources;
*/}