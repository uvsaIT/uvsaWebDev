import React from "react";
import Link from "next/link";

const Card = ({ image, text, link }) => {
  return (
    <Link
      href={link}
      className="
        relative h-[500px] overflow-hidden group
        flex-[1] hover:flex-[2]
        transition-[flex-grow] duration-700 ease-out
        cursor-pointer
      "
    >
      {/* Background image */}
      <div
        className="
          absolute inset-0 bg-cover bg-center
          transition-transform duration-700 ease-out
          group-hover:scale-105
        "
        style={{ backgroundImage: `url('${image}')` }}
      />

      {/* Gradient overlay */}
      <div
        className="
          absolute inset-0
          transition-transform duration-700 ease-out
          group-hover:translate-y-40
        "
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, #F19516 100%)'
        }}
      />

      {/* Centered text */}
      <div
        className="
          absolute inset-0
          flex items-center justify-center
          text-white text-3xl font-bold
          transition-transform duration-700 ease-out
          group-hover:translate-y-40
          font-['Bona_Nova_SC']
        "
      >
        {text}
      </div>
    </Link>
  );
};

const HomeDirectory = () => {
  return (
    <div className="mt-16">
      {/* need to change all the card images here */}
      <div className="flex w-full h-[500px]">
        <Card
          image="/images/about/general-staff/Tet Festival.jpg"
          text="Project Lead"
          link="/events"
        />
        <Card
          image="/images/about/general-staff/Tet Festival.jpg"
          text="Tết Festival"
          link="/events"
        />
        <Card
          image="/images/about/general-staff/Tet Festival.jpg"
          text="School Events"
          link="/events"
        />
      </div>
    </div>
  );
};

export default HomeDirectory;