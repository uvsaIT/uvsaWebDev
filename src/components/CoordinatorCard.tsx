"use client";

import React, { useState } from "react";
import Image from "next/image";

type CoordinatorCardProps = {
  name: string;
  roleShort: string;
  roleFull: string;
  email: string;
  photo: string;
  description: string;
};

function CoordinatorCard({
  name,
  roleShort,
  roleFull,
  email,
  photo,
  description,
}: CoordinatorCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="group [perspective:1100px] w-44 sm:w-48 md:w-52 h-72 sm:h-76 md:h-80 cursor-pointer"
      onClick={() => setIsFlipped((prev) => !prev)}
    >
      {/* Flip Card Wrapper */}
      <div
        className={`
          relative w-full h-full transition-transform duration-700
          [transform-style:preserve-3d]
          ${isFlipped ? "[transform:rotateY(180deg)]" : ""}
        `}
      >
        {/* Front Card*/}
        <div
          className="
            absolute inset-0 w-full h-full overflow-hidden
            [backface-visibility:hidden]
            shadow-[0px_1.78px_5.33px_rgba(0,0,0,0.25)]
            rounded-tl-[44px] rounded-br-[44px]
          "
        >
          {/* Image */}
          <Image
            src={photo}
            alt={name}
            fill
            sizes="208px"
            className="object-cover"
          />

          {/* Amber gradient */}
          <div
            className="absolute bottom-0 left-0 w-full h-[45%] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(241,149,22,0) 0%, rgba(241,149,22,1) 60%)",
            }}
          />

          {/* Text */}
          <div className="absolute bottom-2 left-3 right-3 text-white font-['Bona_Nova']">
            <p className="text-base sm:text-lg font-bold leading-tight">{name}</p>
            <p className="text-sm sm:text-base md:text-lg font-normal leading-tight">{roleShort}</p>
            <p className="text-xs sm:text-sm italic leading-tight">{email}</p>
          </div>
        </div>

        {/* Back Card */}
        <div
          className="
            absolute top-0 left-0 w-full h-full
            bg-amber-500 overflow-hidden
            rounded-tl-[44px] rounded-br-[44px]
            p-3 sm:p-4 md:p-6 flex items-center justify-center
            [backface-visibility:hidden]
            [transform:rotateY(180deg)]
            shadow-[0px_2px_6px_rgba(0,0,0,0.25)]
          "
        >
          <div className="w-full max-w-[180px] sm:max-w-[192px] mx-auto text-white font-['Bona_Nova'] text-sm sm:text-base leading-snug text-left px-1">

            {/* Full Title */}
            <p className="font-bold mb-2 sm:mb-3 text-sm sm:text-base">{roleFull}</p>

            {/* Description */}
            <p className="font-normal whitespace-pre-line text-xs sm:text-[0.8rem]">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoordinatorCard;
