import React from "react";
import Image from "next/image";
import Link from "next/link";

type TeamCardProps = {
  title: React.ReactNode;
  imgSrc?: string;
  alt?: string;
  href?: string;
};

function TeamCard({ title, imgSrc, alt = "", href }: TeamCardProps) {
  const amberGradient =
    "linear-gradient(180deg, rgba(245,158,11,0) 10%, rgba(245,158,11,0.4) 40%, rgba(245,158,11,0.8) 80%)";

  const Card = (
    <div
      className="
    relative w-64 h-56 overflow-hidden
    shadow-[0px_2.657px_5.314px_rgba(0,0,0,0.25)]
    transition-all duration-300
    origin-top-left
    hover:scale-[1.10]
    hover:translate-x-[8px] hover:translate-y-[8px]
    hover:shadow-[0px_4px_14px_rgba(0,0,0,0.28)]
  "
    >
      {/* Background image */}
      {imgSrc ? (
        <Image
          src={imgSrc}
          alt={alt}
          fill
          className="object-cover"
          priority={false}
        />
      ) : (
        <div className="absolute inset-0 bg-neutral-300" />
      )}

      {/* Amber gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: amberGradient }}
      />

      {/* Title */}
      <div className="absolute inset-0 grid place-items-center text-center">
        <p className="text-white text-2xl font-bold font-['Bona_Nova_SC'] leading-snug">
          {title}
        </p>
      </div>
    </div>
  );

  return href ? (
    <Link href={href} className="block">
      {Card}
    </Link>
  ) : (
    Card
  );
}

export default TeamCard;
