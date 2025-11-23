import React from "react";
import Image from "next/image";
import { PastEvents } from "@/types/pastevents";

interface PastEventsCardProps {
    pastevents: PastEvents;
}

const PastEventsCard: React.FC<PastEventsCardProps> = ({pastevents}) => {
    return (
        <div className="w-96 h-72 relative">
            {/* Image and Gradient wrapper */}
            <div className="w-96 h-72 absolute inset-0 overflow-hidden">
                {/* Background Image */}
                <Image
                    src={pastevents.imageSrc}
                    alt={pastevents.name}
                    fill
                    className="object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-bl from-amber-500/0 via-amber-500/50 to-amber-500"></div>
            </div>

            {/* Text Content - Bottom Left */}
            <div className="left-[15px] top-[210px] absolute justify-center z-10">
                <span className="text-white text-3xl font-bold font-['Bona_Nova_SC']">{pastevents.name}<br/></span>
                <span className="text-white text-3xl font-normal font-['Bona_Nova_SC']">{pastevents.date}</span>
            </div>
        </div>
    );
};

export default PastEventsCard;