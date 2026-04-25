import React from "react";
import { ICCProfile } from "@/types/iccprofile";

interface ICCProfileCardProps {
    iccprofile: ICCProfile;
}

const ICCProfileCard: React.FC<ICCProfileCardProps> = ({ iccprofile }) => {
  return (
    <div className="inline-flex flex-col justify-start items-center gap-1 sm:gap-2 overflow-hidden">
      {/* Image */}
      <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-52 lg:h-52 bg-zinc-300 rounded-full overflow-hidden">
        <img
        src={iccprofile.imageURL}
        alt={iccprofile.name}
        className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="self-stretch text-center justify-start text-black text-sm sm:text-base md:text-xl lg:text-2xl font-bold">
        {iccprofile.name}
      </div>

      <div className="self-stretch text-center justify-start text-black text-xs sm:text-sm md:text-base lg:text-lg font-normal">
        {iccprofile.school}
      </div>

      <div className="self-stretch text-center justify-start text-black text-xs sm:text-sm md:text-base lg:text-lg font-normal italic">
        {iccprofile.email}
      </div>
    </div>
  );
};

export default ICCProfileCard;
