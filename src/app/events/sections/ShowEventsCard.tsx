import React from "react";
import Image from "next/image";
import Link from "next/link";

interface ShowEventsCardProps {
    title: string;
    imageSrc: string;
    titleClassName?: string;
    link?: string;
}

const ShowEventsCard: React.FC<ShowEventsCardProps> = ({ title, imageSrc, titleClassName, link }) => {
    const content = (
        <div data-property-1="Default" className="w-full lg:flex-1 aspect-square h-full relative shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)] inline-flex justify-center items-center gap-2.5 overflow-hidden hover:scale-105 duration-300">
            <Image
                src={imageSrc}
                alt=""
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#F19516]/0 via-[#F19516]/40 to-[#F19516]/80 blur-[0.50px] transition-opacity duration-500 group-hover:opacity-70"></div>
            <div className={titleClassName || "text-center text-white text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC'] relative z-10 px-4"}>{title}</div>
        </div>
    );

    if (link) {
        return <Link href={link} className="w-full h-full aspect-square lg:flex-1">{content}</Link>;
    }

    return content;
};

export default ShowEventsCard;