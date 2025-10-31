import React from "react";

type BoardCardProps = {
  name: string;
  role: string;
  email: string;
  imgSrc: string;
};

function BoardCard({ name, role, email, imgSrc }: BoardCardProps) {
  return (
    <div
      className="
        relative h-[280px] w-[200px] overflow-hidden
        rounded-tl-[44.41px] rounded-br-[44.41px] rounded-tr-none rounded-bl-none
        shadow-[0px_2px_6px_rgba(0,0,0,0.25)]
        hover:scale-105 transition-transform duration-300
      "
    >
      {/* Full image */}
      <img
        src={imgSrc}
        alt={name}
        className="absolute inset-0 h-full w-full object-cover"
      />

    {/* Red gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(156,4,0,0) 58%, rgba(156,4,0,1) 100%)",
        }}
      />

      {/* Text on bottom */}
      <div className="absolute bottom-4 left-0 w-full px-4 text-white font-['Bona_Nova']">
        <p className="leading-tight text-sm font-bold">{name}</p>
        <p className="leading-tight text-[13px]">{role}</p>
        <p className="leading-tight text-[12px] italic">{email}</p>
      </div>
    </div>
  );
}

export default BoardCard;
