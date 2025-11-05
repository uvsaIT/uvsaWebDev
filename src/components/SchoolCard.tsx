import React from "react";
import { SchoolProfile } from "@/types/schoolProfile";
import Image from "next/image";

interface SchoolProfileCardProps {
    profile: SchoolProfile;
};

const SchoolCard: React.FC<SchoolProfileCardProps> = ({profile}) => {
    return(
        <div className="mx-7 w-81.25 text-center bg-white text-black shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)]">
            <div className="flex flex-col justify-center items-center py-12.5">
                <Image
                    src={profile.image}
                    alt={profile.alt}
                    width={150}
                    height={150}
                />
                <h2 className='pt-6 text-4xl font-bold'>
                    {profile.name}
                </h2>
                <p className='pt-6 text-xl w-[80%] h-40 mx-auto'>{profile.description}</p>
                <a href={profile.href}>
                    <p className="text-xl text-[#D75B82] pt-6 mx-auto">{profile.link}</p>
                </a>
            </div>
        </div>
    )
}

export default SchoolCard;