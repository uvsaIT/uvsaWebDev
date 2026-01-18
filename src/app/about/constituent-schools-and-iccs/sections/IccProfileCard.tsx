import React from "react";
import { ICCProfile } from "@/types/iccprofile";

interface ICCProfileCardProps {
    iccprofile: ICCProfile;
}

const ICCProfileCard: React.FC<ICCProfileCardProps> = ({ iccprofile }) => {
  return (
    <div className="inline-flex flex-col justify-start items-center gap-2 overflow-hidden">
      {/* Name*/}
      <div className="w-56 h-56 bg-zinc-300 rounded-full overflow-hidden">
        <img
        src={iccprofile.imageURL}
        alt={iccprofile.name}
        className="w-full h-full object-cover object-center"
        />
      </div>
    
      <div className="self-stretch text-center justify-start text-black text-3xl font-bold font-['Inter']">
        {iccprofile.name}
      </div>
    
      <div className="self-stretch text-center justify-start text-black text-2xl font-normal font-['Inter']">
        {iccprofile.school}
      </div>

      <div className="self-stretch text-center justify-start text-black text-2xl font-normal italic font-['Inter']">
        {iccprofile.email}
      </div>
    </div>
  );
};

export default ICCProfileCard;