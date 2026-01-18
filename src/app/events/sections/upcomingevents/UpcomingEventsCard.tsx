import React from "react";
import { Events } from "@/types/events";

interface UpcomingEventsCardProps {
    upcomingevents: Events;
}

const UpcomingEventsCard: React.FC<UpcomingEventsCardProps> = ({upcomingevents}) => {
    return (
        <div className="flex flex-row gap-6 items-center">
            {/* Date Card */}
            <div className="w-44 h-44 bg-red-800/75 flex-shrink-0 flex items-center justify-center">
                <div className="flex flex-col items-center text-center">
                    <div className="text-orange-50 text-7xl font-bold font-['Bona_Nova_SC'] leading-none">
                        {upcomingevents.day}
                    </div>
                    <div className="text-orange-50 text-4xl font-bold font-['Bona_Nova_SC'] leading-none mt-1">
                        {upcomingevents.month}
                    </div>
                    <div className="text-orange-50 text-4xl font-bold font-['Bona_Nova_SC'] leading-none">
                        {upcomingevents.year}
                    </div>
                </div>
            </div>

            {/* Event Details */}
            <div className="flex flex-col gap-2 flex-1">
                <div className="text-slate-600 text-3xl font-bold font-['Bona_Nova_SC']">
                    {upcomingevents.title}
                </div>
                <div className="text-zinc-900 text-xl font-bold font-['Bona_Nova']">
                    {upcomingevents.organizer}
                </div>
                <div className="text-zinc-900 text-xl font-normal font-['Bona_Nova'] max-w-[640px]">
                    {upcomingevents.description}
                </div>
            </div>

            {/* Learn More Button */}
            <a
                href={upcomingevents.link}
                className="w-44 h-12 px-5 py-2.5 rounded-md outline outline-[2.61px] outline-offset-[-2.61px] outline-pink-500 inline-flex justify-center items-center gap-3.5 flex-shrink-0"
            >
                <div className="justify-start">
                    <span className="text-pink-500 text-xl font-normal font-['Bona_Nova'] leading-6">Learn More </span>
                    <span className="text-pink-500 text-xl font-medium font-['Inter'] leading-6">--&gt;</span>
                </div>
            </a>
        </div>
    );
};

export default UpcomingEventsCard;