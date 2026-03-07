/*

This component can be used for the coordinator section on the web dev, media, and pr team page.

*/


import React from "react";

interface NoteFromCoordCardProps {
    name: string;
    position: string;
    schoolAndMajor: string;
    image: string;
    imagePosition?: string;
    dreamJob?: string;
    message: string;

}

const NoteFromCoordCard: React.FC<NoteFromCoordCardProps> = ({
  name,
  position,
  schoolAndMajor,
  image,
  imagePosition,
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
                className="text-[#D75B82]"
            >
                {part}
            </a>
            );
        }
        return <span key={index}>{part}</span>;
        });
    };
  return (
    <div className="relative p-4 sm:p-6 md:p-8 max-w-6xl mx-auto flex flex-col md:flex-row gap-4 sm:gap-6 md:gap-8">
        {/* Top-left corner image */}
        <img
            src="/images/ui/corner-tl.png"
            alt="decorative top-left"
            className="absolute -top-3 -left-3 w-16 h-20 sm:w-20 sm:h-24 md:w-24 md:h-28 origin-top-left"
        />

        {/* Bottom-right corner image */}
        <img
            src="/images/ui/corner-br.png"
            alt="decorative bottom-right"
            className="absolute -bottom-4 -right-4 w-16 h-20 sm:w-20 sm:h-24 md:w-24 md:h-28"
        />

        {/* Image */}
        <div className="flex justify-center md:justify-start md:flex-shrink-0 w-full md:w-auto">
            <img
            src={image}
            alt={name}
            className="w-40 sm:w-48 md:w-56 h-40 sm:h-48 md:h-auto object-cover rounded-lg"
            style={{ objectPosition: imagePosition || 'center' }}
            />
        </div>

        {/* Coordinator Info + Message */}
        <div className="flex-1 flex flex-col gap-2">
            <div className="text-center md:text-left">
                <h3 className="text-[#9C0400] text-xl sm:text-2xl md:text-3xl font-bold font-['Bona_Nova_SC']">
                    {name}
                </h3>
                <p className="text-[#191919] text-base sm:text-lg md:text-xl font-normal font-['Bona_Nova']">
                    {position}
                </p>
                <p className="text-[#191919] text-base sm:text-lg md:text-xl font-normal font-['Bona_Nova']">
                    {schoolAndMajor}
                </p>

                {/* Render Dream Job only if it exists */}
                {dreamJob && (
                    <p className="text-[#191919] text-sm sm:text-base md:text-lg font-bold font-['Bona_Nova']">
                        Dream Job: <span className="font-normal">{dreamJob}</span>
                    </p>
                )}
            </div>

            <p className="text-[#191919] text-sm sm:text-base md:text-lg font-normal font-['Bona_Nova']">
                {parseMessageWithEmail(message)}
            </p>
</div>

    </div>
    );
};

export default NoteFromCoordCard;
