import React from "react";
import { Events } from "@/types/events";

interface UpcomingEventsCardProps {
    upcomingevents: Events;
}

const UpcomingEventsCard: React.FC<UpcomingEventsCardProps> = ({upcomingevents}) => {
    return (
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center">
            {/* Date Card */}
            <div className="w-36 h-36 sm:w-44 sm:h-44 bg-[#9C0400]/75 flex-shrink-0 flex items-center justify-center">
                <div className="flex flex-col items-center text-center">
                    <div className="text-[#FFF9F3] text-5xl sm:text-6xl md:text-7xl font-bold font-['Bona_Nova_SC'] leading-none">
                        {upcomingevents.day}
                    </div>
                    <div className="text-[#FFF9F3] text-3xl sm:text-4xl font-bold font-['Bona_Nova_SC'] leading-none mt-1">
                        {upcomingevents.month}
                    </div>
                    <div className="text-[#FFF9F3] text-3xl sm:text-4xl font-bold font-['Bona_Nova_SC'] leading-none">
                        {upcomingevents.year}
                    </div>
                </div>
            </div>

            {/* Event Details */}
            <div className="flex flex-col gap-2 flex-1 text-center sm:text-left">
                <div className="text-[#364E63] text-2xl sm:text-3xl font-bold font-['Bona_Nova_SC']">
                    {upcomingevents.title}
                </div>
                <div className="text-[#191919] text-lg sm:text-xl font-bold font-['Bona_Nova']">
                    {upcomingevents.organizer}
                </div>
                <div className="text-[#191919] text-base sm:text-xl font-normal font-['Bona_Nova'] max-w-[640px]">
                    {upcomingevents.description}
                </div>
            </div>

            {/* Learn More Button */}
            <a
                href={upcomingevents.link}
                className="w-36 sm:w-44 h-12 px-5 py-2.5 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-[#D75B82] inline-flex justify-center items-center gap-3.5 flex-shrink-0 text-[#D75B82] hover:bg-[#D75B82] hover:text-white
             transition-all duration-300"
            >
                <span className="text-base sm:text-xl font-normal font-['Bona_Nova'] leading-6">Learn More →</span>
            </a>
        </div>
    );
};

export default UpcomingEventsCard;
