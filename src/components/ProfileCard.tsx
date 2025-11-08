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
    <div className="w-full max-w-[360px] h-[600px] relative">
      {/* Card Background */}
      <div className="w-96 h-[475px] absolute top-[87px] left-0 bg-gradient-to-t from-white to-amber-500 overflow-hidden">
        <div className="w-96 absolute top-[165px] left-0 flex flex-col items-center gap-4">
          {/* Name */}
          <div className="text-red-800 text-3xl font-bold text-center font-['Bona_Nova_SC']">
            {profile.name}
          </div>

          {/* Position */}
          <div className="text-zinc-900 text-xl text-center font-['Bona_Nova'] font-style: italic">
            {profile.position} 
          </div>

          {/* School & Major */}
          <div className="w-72 text-center text-xl text-zinc-900 font-['Bona_Nova']">
            {profile.schoolAndMajor} <br />
            <span className="text-zinc-600">{profile.year}</span>
          </div>

          {/* Dream Job - Only render if it exists */}
          {profile.dreamJob && (
            <div className="w-80 text-center text-xl text-zinc-900 font-['Bona_Nova'] mb-6">
              <span className="font-bold">Dream Job</span>: {profile.dreamJob}
            </div>
          )}
        </div>
      </div>

      {/* Profile Image */}
      <img
        className="w-64 h-64 absolute left-[64px] rounded-full object-cover top-[-30px]"
        style={{ objectPosition: profile.imagePosition || '50% 30%' }}
        src={profile.imageUrl}
        alt={profile.name}
      />
    </div>
  );
};


export default ProfileCard;