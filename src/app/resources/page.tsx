import React from "react";

type Props = {}

function Resources(props: Props) {
  return (

    <main className="bg-white text-black">
      <section
        className="flex flex-col justify-center items-center w-full"
        style={{
          backgroundColor: "#D9D9D9",
          height: "611px",
        }}
      >
        <div className="max-w-[1200px] w-full mx-auto text-center">
          <h1
            className="font-bold text-[64px] leading-[100%] mb-8 font-[Inter]"
            style={{
              fontFamily: "Inter, sans-serif",
              height: "77px",
              margin: "0 auto",
            }}
          >
            Resources
          </h1>

          <p
            className="font-normal text-[24px] leading-[100%] mx-auto font-[Inter]"
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
              width: "1026px",
              height: "116px",
              opacity: 1,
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
        className="flex flex-col items-center mt-[98px] space-y-[61px]"
        style={{
          width: "100%",
        }}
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
            className="relative"
            style={{
              backgroundColor: "#D9D9D9",
              width: "1240px",
              height: "213px",
            }}
          >
            <h2
              className="absolute font-bold text-[40px] leading-[100%] whitespace-nowrap font-[Inter]"
              style={{
                fontFamily: "Inter, sans-serif",
                top: "47px",
                left: "72px",
                opacity: 1,
              }}
            >
              {card.title}
            </h2>
            <p
              className="absolute font-normal text-[24px] leading-[100%] font-[Inter] max-w-[1044px]"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
                top: "107px",
                left: "72px",
                opacity: 1,
              }}
            >
              {card.text}
            </p>
            <div
              className="absolute"
              style={{
                backgroundColor: "#BBBBBB",
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                right: "72px",
                top: "81.5px",
              }}
            ></div>
          </div>
        ))}
      </section>
    </main>
  );
};

export default Resources;
