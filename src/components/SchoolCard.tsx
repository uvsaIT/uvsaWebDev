import React from "react";
import { SchoolProfile } from "@/types/schoolProfile";

interface SchoolProfileCardProps {
    profile: SchoolProfile;
};

const SchoolCard: React.FC<SchoolProfileCardProps> = ({profile}) => {
    return(
        <div className="className='flex flex-col justify-center items-center text-center text-black">
            <img
                className='w-80 rounded-full'
                src={profile.image}
                alt={profile.alt}
            />
            <h2 className='pt-6 text-3xl font-bold'>
                {profile.name}
            </h2>
            <p className='text-xl w-[80%] mx-auto'>{profile.description}</p>
        </div>
    )
}

export default SchoolCard;