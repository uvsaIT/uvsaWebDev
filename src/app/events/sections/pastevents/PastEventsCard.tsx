import React from "react";
import Image from "next/image";
import { PastEvents } from "@/types/pastevents";

interface PastEventsCardProps {
    pastevents: PastEvents;
}

const PastEventsCard: React.FC<PastEventsCardProps> = ({pastevents}) => {
    return (
        <div className="w-full h-48 sm:h-56 md:h-64 lg:h-72 relative overflow-hidden group cursor-pointer">
            {/* Image and Gradient wrapper */}
            <div className="w-full h-full absolute inset-0 overflow-hidden">
                {/* Background Image */}
                <Image
                    src={pastevents.imageSrc}
                    alt={pastevents.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-bl from-[#F19516]/0 via-[#F19516]/80 to-[#F19516] transition-opacity duration-500 group-hover:opacity-70"></div>
            </div>

            {/* Text Content - Bottom Left */}
            <div className="absolute bottom-4 left-4 z-10">
                <span className="text-white text-xl sm:text-2xl md:text-3xl font-bold font-['Bona_Nova_SC'] block">{pastevents.name}</span>
                <span className="text-white text-xl sm:text-2xl md:text-3xl font-normal font-['Bona_Nova_SC']">{pastevents.date}</span>
            </div>
        </div>
    );
};

export default PastEventsCard;
