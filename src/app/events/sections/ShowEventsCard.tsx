import React from "react";
import Image from "next/image";

interface ShowEventsCardProps {
    title: string;
    imageSrc: string;
    titleClassName?: string;
}

const ShowEventsCard: React.FC<ShowEventsCardProps> = ({ title, imageSrc, titleClassName }) => {
    return (
        <div data-property-1="Default" className="w-96 h-80 relative shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)] inline-flex justify-center items-center gap-2.5 overflow-hidden">
            <Image
                src={imageSrc}
                alt=""
                fill
                className="object-cover"
            />
            <div className="w-96 h-80 left-0 top-0 absolute bg-gradient-to-b from-amber-500/0 via-amber-500/40 to-amber-500/80 blur-[0.50px]"></div>
            <div className={titleClassName || "text-center text-white text-4xl font-bold font-['Bona_Nova_SC'] relative z-10"}>{title}</div>
        </div>
    );
};

export default ShowEventsCard;