import React from "react";

type CoordinatorCardProps = {
  name: string;
  role: string;
  email: string;
  photo: string;
};

function CoordinatorCard({ name, role, email, photo }: CoordinatorCardProps) {
  return (
    <div
      className="
        relative w-[200px] h-[280px]
        overflow-hidden shadow-[0px_1.78px_5.33px_rgba(0,0,0,0.25)]
        rounded-tl-[44.41px] rounded-br-[44.41px] rounded-tr-none rounded-bl-none
        hover:scale-105 transition-transform duration-300
      "
    >
      {/* full image */}
      <img
        src={photo}
        alt={name}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* bottom-only gradient (text background) */}
      <div className="absolute bottom-0 left-0 w-full h-[45%] bg-gradient-to-t from-[rgba(241,149,22,1)] to-[rgba(241,149,22,0)] pointer-events-none" />

      {/* text */}
      <div className="absolute bottom-4 left-0 w-full px-4 text-white font-['Bona_Nova']">
        <p className="text-sm font-bold leading-tight">{name}</p>
        <p className="text-[13px] leading-tight">{role}</p>
        <p className="text-[12px] italic leading-tight">{email}</p>
      </div>
    </div>
  );
}

export default CoordinatorCard;
