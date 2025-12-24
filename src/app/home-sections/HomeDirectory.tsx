import React from "react";

const Card = ({ image, text }) => {
  return (
    <div
      className="
        relative h-[500px] overflow-hidden group
        flex-[1] hover:flex-[2]
        transition-[flex-grow] duration-700 ease-out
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
          bg-gradient-to-b from-amber-500/0 to-amber-500
          transition-transform duration-700 ease-out
          group-hover:translate-y-40
        "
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
    </div>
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
        />
        <Card
          image="/images/about/general-staff/Tet Festival.jpg"
          text="Tết Festival"
        />
        <Card
          image="/images/about/general-staff/Tet Festival.jpg"
          text="School Events"
        />
      </div>
    </div>
  );
};

export default HomeDirectory;
