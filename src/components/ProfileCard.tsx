/*

This component is used for the team member sections for the website dev team page, media team page, and pr team page. 

*/

import React from 'react';
import { Profile } from '../types/profile';

interface ProfileCardProps {
  profile: Profile;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile }) => {
 return (
    <div className="w-80 h-[487px] relative">
      {/* Card Background */}
      <div className="w-80 h-96 absolute top-[87px] left-0 bg-gradient-to-t from-white to-amber-500 overflow-hidden">
        <div className="w-80 absolute top-[150px] left-0 flex flex-col items-center gap-3">
          {/* Name */}
          <div className="text-red-800 text-3xl font-bold text-center font-['Bona_Nova_SC']">
            {profile.name}
          </div>

          {/* Position */}
          <div className="text-zinc-900 text-xl text-center font-['Bona_Nova']">
            {profile.position}
          </div>

          {/* School & Major */}
          <div className="w-72 text-center text-xl text-zinc-900 font-['Bona_Nova']">
            {profile.schoolAndMajor} <br />
            <span className="text-zinc-600">{profile.year}</span>
          </div>

          {/* Dream Job */}
          <div className="w-80 text-center text-xl text-zinc-900 font-['Bona_Nova']">
            <span className="font-bold">Dream Job</span>: {profile.dreamJob}
          </div>
        </div>
      </div>

      {/* Profile Image */}
      <img
        className="w-56 h-56 absolute top-0 left-[52px] rounded-full object-cover"
        src={profile.imageUrl}
        alt={profile.name}
      />
    </div>
  );
};


export default ProfileCard;