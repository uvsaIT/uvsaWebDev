import React from "react";
import { Events } from "@/types/events";

interface UpcomingEventsCardProps {
    upcomingevents: Events;
}

const UpcomingEventsCard: React.FC<UpcomingEventsCardProps> = ({upcomingevents}) => {
    return (
        <div className="flex flex-row gap-6 items-center">
            {/* Date Card */}
            <div className="w-44 h-44 bg-zinc-300 flex-shrink-0 flex items-center justify-center">
                <div className="flex flex-col items-center text-center">
                    <div className="text-black text-6xl font-bold font-['Inter'] leading-none">
                        {upcomingevents.day}
                    </div>
                    <div className="text-black text-2xl font-normal font-['Inter'] leading-none mt-1">
                        {upcomingevents.month}
                    </div>
                    <div className="text-black text-2xl font-normal font-['Inter'] leading-none">
                        {upcomingevents.year}
                    </div>
                </div>
            </div>

            {/* Event Details */}
            <div className="flex flex-col gap-2 flex-1">
                <div className="text-black text-3xl font-bold font-['Inter']">
                    {upcomingevents.title}
                </div>
                <div className="text-black text-2xl font-normal font-['Inter']">
                    {upcomingevents.organizer}
                </div>
                <div className="text-black text-xl font-normal font-['Inter'] max-w-[640px]">
                    {upcomingevents.description}
                </div>
            </div>

            {/* Learn More Button */}
            <a
                href={upcomingevents.link}
                className="px-4 py-2 bg-neutral-600 rounded-[3px] flex justify-center items-center hover:bg-neutral-700 transition text-white text-sm font-medium font-['Inter'] flex-shrink-0"
            >
                Learn More →
            </a>
        </div>
    );
};

export default UpcomingEventsCard;