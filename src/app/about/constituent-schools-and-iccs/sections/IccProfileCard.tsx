import React from "react";
import { ICCProfile } from "@/types/iccprofile";

interface ICCProfileCardProps {
    iccprofile: ICCProfile;
}

const ICCProfileCard: React.FC<ICCProfileCardProps> = ({ iccprofile }) => {
  return (
    <div className="inline-flex flex-col justify-start items-center gap-1 sm:gap-2 overflow-hidden">
      {/* Image */}
      <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 bg-zinc-300 rounded-full overflow-hidden">
        <img
        src={iccprofile.imageURL}
        alt={iccprofile.name}
        className="w-full h-full object-cover object-center"
        />
      </div>
    
      <div className="self-stretch text-center justify-start text-black text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold">
        {iccprofile.name}
      </div>
    
      <div className="self-stretch text-center justify-start text-black text-sm sm:text-base md:text-lg lg:text-xl font-normal">
        {iccprofile.school}
      </div>

      <div className="self-stretch text-center justify-start text-black text-sm sm:text-base md:text-lg lg:text-xl font-normal italic">
        {iccprofile.email}
      </div>
    </div>
  );
};

export default ICCProfileCard;