import React from "react";
import Image from "next/image";
import Link from "next/link";

type TeamCardProps = {
  title: React.ReactNode;
  imgSrc?: string; //  background image
  alt?: string;
  href?: string; // link URL
};

function TeamCard({ title, imgSrc, alt = "", href }: TeamCardProps) {
  const Card = (
    <div
      className="relative h-56 w-64 overflow-hidden"
      style={{
        boxShadow: "0px 2.657px 5.314px 0px rgba(0,0,0,0.25)",
      }}
    >
      {/* Background image (optional) */}
      {imgSrc ? (
        <Image
          src={imgSrc}
          alt={alt}
          fill
          priority={false}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-neutral-300" />
      )}

      {/* Amber gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-amber-500/0 via-amber-500/40 to-amber-500/80" />

      {/* Title */}
      <div className="absolute inset-0 grid place-items-center text-center">
        <div className="text-white text-2xl font-bold font-['Bona_Nova_SC'] leading-snug">
          {title}
        </div>
      </div>
    </div>
  );

  return href ? (
    <Link
      href={href}
      className="block focus:outline-none focus:ring-2 focus:ring-amber-500/60 rounded-sm"
    >
      {Card}
    </Link>
  ) : (
    Card
  );
}

export default TeamCard;
