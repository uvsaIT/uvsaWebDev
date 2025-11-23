"use client";
import React, { useState } from "react";
import PastEventsCard from "./PastEventsCard";
import { PastEvents } from '@/types/pastevents';

const pastEventsData: PastEvents[] = [
    {
        name: "CSUN VCN",
        date: "may 3, 2025",
        imageSrc: "/images/past-events-pics/chiller.png"
    },
    {
        name: "UCR VCN 36",
        date: "april 26, 2025",
        imageSrc: "/images/past-events-pics/chiller.png"
    },
    {
        name: "UCSD VCN 28",
        date: "april 19, 2025",
        imageSrc: "/images/past-events-pics/chiller.png"
    },
    {
        name: "UCI VCN 25",
        date: "april 12, 2025",
        imageSrc: "/images/past-events-pics/chiller.png"
    },
    {
        name: "UCSB VCN 15",
        date: "march 29, 2025",
        imageSrc: "/images/past-events-pics/chiller.png"
    },
    {
        name: "SDSU VCN 20",
        date: "march 22, 2025",
        imageSrc: "/images/past-events-pics/chiller.png"
    },
    {
        name: "CSUF VCN",
        date: "march 15, 2025",
        imageSrc: "/images/past-events-pics/chiller.png"
    },
    {
        name: "CPP VCN 18",
        date: "march 8, 2025",
        imageSrc: "/images/past-events-pics/chiller.png"
    }
];

function ShowPastEvents() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handlePrevious = () => {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => Math.min(pastEventsData.length - 3, prev + 1));
    };

    const isPrevDisabled = currentIndex === 0;
    const isNextDisabled = currentIndex >= pastEventsData.length - 3;
    return (
        <div className="w-[1284px] h-96 relative mx-auto mt-48 mb-48">
            {/* Title */}
            <div className="left-[510px] top-0 absolute text-center justify-start text-lime-700 text-4xl font-bold font-['Bona_Nova_SC']">
                PAST EVENTS
            </div>

            {/* Left Arrow */}
            <button
                onClick={handlePrevious}
                disabled={isPrevDisabled}
                className="w-3 h-6 left-[12px] top-[235px] absolute origin-top-left rotate-180 outline outline-[5px] outline-offset-[-2.50px] outline-slate-600 hover:outline-slate-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
            </button>

            {/* Card 1 */}
            <div className="w-96 h-72 left-[22px] top-[73px] absolute shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)]">
                <PastEventsCard pastevents={pastEventsData[currentIndex]} />
            </div>

            {/* Card 2 */}
            <div className="w-96 h-72 left-[442px] top-[73px] absolute shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)]">
                <PastEventsCard pastevents={pastEventsData[currentIndex + 1]} />
            </div>

            {/* Card 3 */}
            <div className="w-96 h-72 left-[862px] top-[73px] absolute shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)]">
                <PastEventsCard pastevents={pastEventsData[currentIndex + 2]} />
            </div>

            {/* Right Arrow */}
            <button
                onClick={handleNext}
                disabled={isNextDisabled}
                className="w-3 h-6 left-[1272px] top-[210px] absolute outline outline-[5px] outline-offset-[-2.50px] outline-slate-600 hover:outline-slate-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
            </button>

            {/* View All Button */}
            <div className="left-[597px] top-[399px] absolute">
                <a href="https://uvsa.smugmug.com/" target="_blank" rel="noopener noreferrer" className="justify-start text-pink-500 text-2xl font-normal font-['Bona_Nova'] leading-6 hover:text-pink-600 transition-colors cursor-pointer">
                    View All
                </a>
            </div>
        </div>
    );
}

export default ShowPastEvents;
