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

    // Calculate items per page based on screen size
    const getItemsPerPage = () => {
        if (typeof window !== 'undefined') {
            if (window.innerWidth >= 1024) return 3; // lg
            if (window.innerWidth >= 768) return 2; // md
            return 1; // mobile
        }
        return 3;
    };

    const [itemsPerPage, setItemsPerPage] = useState(3);

    // Update itemsPerPage on resize
    React.useEffect(() => {
        const handleResize = () => {
            setItemsPerPage(getItemsPerPage());
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial call

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handlePrevious = () => {
        setCurrentIndex((prev) => Math.max(0, prev - itemsPerPage));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => Math.min(pastEventsData.length - itemsPerPage, prev + itemsPerPage));
    };

    const isPrevDisabled = currentIndex === 0;
    const isNextDisabled = currentIndex >= pastEventsData.length - itemsPerPage;

    return (
        <div className="w-full max-w-[1284px] mx-auto mt-12 md:mt-24 lg:mt-48 mb-12 md:mb-24 lg:mb-48 px-4">
            {/* Title */}
            <div className="text-center text-[#587432] text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC'] mb-8 md:mb-12">
                PAST EVENTS
            </div>

            {/* Carousel Container */}
            <div className="relative">
                {/* Left Arrow */}
                <button
                    onClick={handlePrevious}
                    disabled={isPrevDisabled}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 z-10 w-6 h-8 md:w-8 md:h-10 outline outline-offset-[-2.50px] outline-[3px] md:outline-[5px] outline-[#364E63] hover:outline-slate-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed origin-top-left rotate-180"
                >
                </button>

                {/* Cards Container */}
                <div className="flex justify-center gap-4 md:gap-8 px-8 md:px-12 overflow-hidden">
                    {pastEventsData.slice(currentIndex, currentIndex + itemsPerPage).map((event, index) => (
                        <div key={currentIndex + index} className="flex-1 max-w-sm md:max-w-md lg:max-w-w-96">
                            <PastEventsCard pastevents={event} />
                        </div>
                    ))}
                </div>

                {/* Right Arrow */}
                <button
                    onClick={handleNext}
                    disabled={isNextDisabled}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 z-10 w-6 h-8 md:w-8 md:h-10 outline-[3px] md:outline-[5px] outline-offset-[-2.50px] outline-[#364E63] hover:outline-slate-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                </button>
            </div>

            {/* View All Button */}
            <div className="text-center mt-8 md:mt-12">
                <a href="https://uvsa.smugmug.com/" target="_blank" rel="noopener noreferrer" className="text-[#D75B82] text-xl md:text-2xl font-normal font-['Bona_Nova'] leading-6 hover:text-pink-600 transition-colors cursor-pointer">
                    View All
                </a>
            </div>
        </div>
    );
}

export default ShowPastEvents;
