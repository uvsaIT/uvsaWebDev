import React from "react";
import ProfileCard from "@/components/ProfileCard";
import { Profile } from "@/types/profile";

type Props = {};

const boardOfDirectors: Profile[] = [
  {
    name: "First and Last Name",
    position: "Position Title",
    contact: "Contact Information",
    imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
  },
  {
    name: "First and Last Name",
    position: "Position Title",
    contact: "Contact Information",
    imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
  },
  {
    name: "First and Last Name",
    position: "Position Title",
    contact: "Contact Information",
    imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
  },
  {
    name: "First and Last Name",
    position: "Position Title",
    contact: "Contact Information",
    imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
  },
  {
    name: "First and Last Name",
    position: "Position Title",
    contact: "Contact Information",
    imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
  },
  {
    name: "First and Last Name",
    position: "Position Title",
    contact: "Contact Information",
    imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
  },
  {
    name: "First and Last Name",
    position: "Position Title",
    contact: "Contact Information",
    imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
  },
  {
    name: "First and Last Name",
    position: "Position Title",
    contact: "Contact Information",
    imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
  },
];

function BoardOfDirectors(props: Props) {
  return (
    <section
      id="board-of-directors"
      className="max-w-[1440px] mx-auto px-4 md:px-10 py-16 scroll-mt-24"
    >
      <h2 className="text-center text-6xl font-bold mb-6">
        Board of Directors
      </h2>

      <p className="mx-auto max-w-[1026px] text-center text-2xl mb-12 leading-relaxed">
        Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus
        ex sapien vitae pellentesque sem placerat. In id cursus mi pretium
        tellus duis convallis. Tempus leo eu aenean sed diam urna tempor.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-12 place-items-center">
        {boardOfDirectors.map((p, i) => (
          <ProfileCard key={i} profile={p} />
        ))}
      </div>
    </section>
  );
}

export default BoardOfDirectors;
