"use client";
import React, { useState } from "react";
import PastEventsCard from "./PastEventsCard";
import { PastEvents } from '@/types/pastevents';

const pastEventsData: PastEvents[] = [
     {
        // MOST RECENT EVENT AT THE TOP HERE
        name: "CSUSM Gettin Hot",
        date: "march 21, 2026",
        imageSrc: "/images/past-events-pics/CSUSM Gettin Hot 2024.jpg"
    },   
    {
        name: "CSULB Lip Sync",
        date: "march 14, 2026",
        imageSrc: "/images/past-events-pics/CSULB Lip Sync 2025.jpg"
    },
    {
        name: "UCSB Pho King",
        date: "february 21, 2026",
        imageSrc: "/images/past-events-pics/UCSB Pho King 2025.jpg"
    },
    {
        name: "UVSA Tết Festival",
        date: "febuary 13-15, 2026",
        imageSrc: "/images/past-events-pics/Tet Fest 2024.jpg"
    },
    {
        name: "UCSD Wild N' Culture",
        date: "febuary 7, 2026",
        imageSrc: "/images/past-events-pics/UCSD Wild n Culture 2025.jpg"
    },
    {
        name: "USC Finding Yeu",
        date: "january 31, 2026",
        imageSrc: "/images/past-events-pics/USC Finding Yeu 2025.jpg"
    },
    {
        name: "UCR Viet Idol",
        date: "january 25, 2026",
        imageSrc: "/images/past-events-pics/UCR Viet Idol 2025.jpg"
    },
    {
        name: "UCI Rose Pageant",
        date: "january 17, 2026",
        imageSrc: "/images/past-events-pics/UCI RP 2025.jpg"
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
                <a href="https://uvsa.smugmug.com/" target="_blank" rel="noopener noreferrer" className="text-[#D75B82] text-xl md:text-2xl font-normal font-['Bona_Nova'] leading-6 hover:font-semibold hover:underline transition-colors cursor-pointer">
                    View All
                </a>
            </div>
        </div>
    );
}

export default ShowPastEvents;
