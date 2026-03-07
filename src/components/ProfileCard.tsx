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
    <div className="w-full max-w-[320px] sm:max-w-[340px] md:max-w-[360px] h-auto min-h-[550px] sm:min-h-[580px] md:h-[600px] relative mx-auto">
      
      {/* Card Background */}
      <div className="w-full h-[475px] absolute top-[70px] sm:top-[80px] md:top-[87px] left-0 bg-gradient-to-t from-[#FFFFFF] to-[#F19516] overflow-hidden">
        <div className="w-full absolute top-[140px] sm:top-[150px] md:top-[165px] left-0 flex flex-col items-center gap-2 sm:gap-3 md:gap-4 px-2">
          
          {/* Name */}
          <div className="text-[#9C0400] text-2xl sm:text-2xl md:text-3xl font-bold text-center font-['Bona_Nova_SC']">
            {profile.name}
          </div>

          {/* Position */}
          <div className="text-[#191919] text-lg sm:text-xl text-center font-['Bona_Nova'] italic">
            {profile.position}
          </div>

          {/* School & Major - optional */}
          {profile.schoolAndMajor && (
            <div className="w-full max-w-[280px] sm:max-w-[300px] text-center text-base sm:text-lg md:text-xl text-[#191919] font-['Bona_Nova']">
              {profile.schoolAndMajor}
              {/* Year - optional */}
              {profile.year && (
                <>
                  <br />
                  <span className="text-zinc-600">{profile.year}</span>
                </>
              )}
            </div>
          )}

          {/* Dream Job - optional */}
          {profile.dreamJob && (
            <div className="w-full max-w-[280px] sm:max-w-[300px] text-center text-base sm:text-lg md:text-xl text-[#191919] font-['Bona_Nova'] mb-4 sm:mb-6">
              <span className="font-bold">Dream Job</span>: {profile.dreamJob}
            </div>
          )}

        </div>
      </div>

      {/* Profile Image */}
      <img
        className="w-48 sm:w-56 md:w-64 h-48 sm:h-56 md:h-64 absolute left-1/2 -translate-x-1/2 rounded-full object-cover top-[-20px] sm:top-[-25px] md:top-[-30px]"
        style={{ objectPosition: profile.imagePosition || '50% 30%' }}
        src={profile.imageUrl}
        alt={profile.name}
      />
    </div>
  );
};

export default ProfileCard;
