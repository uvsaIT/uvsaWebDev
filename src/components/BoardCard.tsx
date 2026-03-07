"use client";

import React, { useState } from "react";
import Image from "next/image";

type BoardCardProps = {
  name: string;
  roleShort: string;
  roleFull: string;
  email: string;
  imgSrc: string;
  description: string;
};

function BoardCard({
  name,
  roleShort,
  roleFull,
  email,
  imgSrc,
  description,
}: BoardCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="group [perspective:1100px] w-52 sm:w-60 h-80 sm:h-89 cursor-pointer"
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className={`
          relative w-full h-full
          transition-transform duration-700
          [transform-style:preserve-3d]
          ${flipped ? "[transform:rotateY(180deg)]" : ""}
        `}
      >
        {/* Front Card */}
        <div
          className="
            absolute inset-0
            overflow-hidden
            [backface-visibility:hidden]
            rounded-tl-[50px] rounded-br-[50px]
            shadow-[0px_2px_6px_rgba(0,0,0,0.25)]
          "
        >
          <Image
            src={imgSrc}
            alt={name}
            fill
            sizes="240px"
            className="object-cover"
            priority={false}
          />

          {/* Red gradient */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(156,4,0,0) 40%, rgba(156,4,0,1) 85%)",
            }}
          />

          {/* Text */}
          <div className="absolute bottom-2 left-3 right-3 text-white font-['Bona_Nova'] text-[15px] sm:text-[17px]">
            <p className="font-bold leading-tight text-sm sm:text-base">{name}</p>
            <p className="leading-tight text-xs sm:text-sm">{roleShort}</p>
            <p className="leading-tight italic text-xs sm:text-sm">{email}</p>
          </div>
        </div>

        {/* Back Card */}
        <div
          className="
            absolute inset-0
            rounded-tl-[50px] rounded-br-[50px]
            bg-[#9C0400]
            overflow-hidden p-5
            [backface-visibility:hidden]
            [transform:rotateY(180deg)]
            shadow-[0px_2px_6px_rgba(0,0,0,0.25)]
            flex items-center justify-center
          "
        >
          <div className="text-white font-['Bona_Nova'] text-sm sm:text-base leading-snug text-left px-2 sm:px-4">
            <p className="font-bold mb-2 text-sm sm:text-base">{roleFull}</p>

            <p className="whitespace-pre-line text-xs sm:text-sm">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BoardCard;