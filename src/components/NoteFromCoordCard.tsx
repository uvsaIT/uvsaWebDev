/*
This component can be used for the coordinator section on the web dev, media, and pr team pages. 
*/


import React from "react";

interface NoteFromCoordCardProps {
    name: string;
    position: string;
    schoolAndMajor: string;
    image: string;
    dreamJob: string;
    message: string;

}

const NoteFromCoordCard: React.FC<NoteFromCoordCardProps> = ({
  name,
  position,
  schoolAndMajor,
  image,
  dreamJob,
  message,

}) => {
    // Function to parse message and convert emails to links
    const parseMessageWithEmail = (text: string) => {
        const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/gi;
        const parts = text.split(emailRegex);
        
        return parts.map((part, index) => {
        if (part.match(emailRegex)) {
            return (
            <a
                key={index}
                href={`mailto:${part}`}
                className="text-pink-500"
            >
                {part}
            </a>
            );
        }
        return <span key={index}>{part}</span>;
        });
    };
  return (
    <div className="relative p-6 sm:p-8 max-w-6xl mx-auto flex flex-col md:flex-row gap-6 md:gap-8">
        {/* Top-left corner image */}
        <img
            src="/images/ui/corner-tl.png"
            alt="decorative top-left"
            className="absolute -top-3 -left-3 w-24 h-28 origin-top-left"
        />

        {/* Bottom-right corner image */}
        <img
            src="/images/ui/corner-br.png"
            alt="decorative bottom-right"
            className="absolute -bottom-4 -right-4 w-24 h-28"
        />

        {/* Image */}
        <div className="flex justify-center md:justify-start md:flex-shrink-0">
            <img
            src={image}
            alt={name}
            className="w-48 sm:w-56 md:w-60 h-48 sm:h-56 md:h-auto object-cover"
            />
        </div>

        {/* Coordinator Info + Message */}
        <div className="flex-1 flex flex-col gap-2">
            <div className="text-center md:text-left">
            <h3 className="text-red-800 text-2xl sm:text-3xl md:text-3xl font-bold font-['Bona_Nova_SC']">
                {name}
            </h3>
            <p className="text-zinc-900 text-lg sm:text-xl font-normal font-['Bona_Nova']">
                {position}
            </p>
            <p className="text-zinc-900 text-lg sm:text-xl font-normal font-['Bona_Nova']">
                {schoolAndMajor}
            </p>
            <p className="text-zinc-900 text-base sm:text-lg font-bold font-['Bona_Nova']">
                Dream Job: <span className="font-normal">{dreamJob}</span>
            </p>
            </div>

            <p className="text-zinc-900 text-base sm:text-lg font-normal font-['Bona_Nova']">
            {parseMessageWithEmail(message)}
            </p>
        </div>
    </div>
    );
};

export default NoteFromCoordCard;