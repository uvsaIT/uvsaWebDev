import React from 'react';
import { Profile } from '../types/profile';

interface ProfileCardProps {
  profile: Profile;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile }) => {
  return (
    <div className="inline-flex flex-col justify-start items-center gap-2 overflow-hidden">
      
      {/* Profile Picture */}
      <div className="w-60 h-60 bg-zinc-300 rounded-[300px] overflow-hidden">
        <img
          src={profile.imageUrl}
          alt={profile.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Name */}
      <div className="text-center text-black text-3xl font-bold font-['Inter']">
        {profile.name}
      </div>
      
      {/* Position */}
      <div className="w-44 text-center text-black text-3xl font-normal font-['Inter']">
        {profile.position}
      </div>
      
      {/* Contact */}
      {profile.contact && (
        <div className="text-center text-black text-3xl font-normal font-['Inter']">
          {profile.contact}
        </div>
      )}
      
    </div>
  );
};

export default ProfileCard;