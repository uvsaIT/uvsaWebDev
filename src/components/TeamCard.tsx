import React from "react";
import Image from "next/image";
import Link from "next/link";

type TeamCardProps = {
  title: React.ReactNode;
  imgSrc?: string;
  alt?: string;
  href?: string;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
};

function TeamCard({
  title,
  imgSrc,
  alt = "",
  href,
  target,
  rel,
}: TeamCardProps) {
  const amberGradient =
    "linear-gradient(180deg, rgba(245,158,11,0) 10%, rgba(245,158,11,0.4) 40%, rgba(245,158,11,0.8) 80%)";

  const Card = (
    <div
      className="
    relative w-40 sm:w-52 md:w-64 h-36 sm:h-48 md:h-56 overflow-hidden
    shadow-[0px_2.657px_5.314px_rgba(0,0,0,0.25)]
    transition-all duration-300
    origin-top-left
    hover:scale-[1.10]
     hover:translate-x-[4px] sm:hover:translate-x-[6px] md:hover:translate-x-[8px] hover:translate-y-[4px] sm:hover:translate-y-[6px] md:hover:translate-y-[8px]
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
      <div className="absolute inset-0 grid place-items-center text-center px-2">
        <p className="text-white text-base sm:text-xl md:text-2xl font-bold font-['Bona_Nova_SC'] leading-snug">
          {title}
        </p>
      </div>
    </div>
  );

  return href ? (
    <Link href={href} className="block" target={target} rel={rel}>
      {Card}
    </Link>
  ) : (
    Card
  );
}

export default TeamCard;
