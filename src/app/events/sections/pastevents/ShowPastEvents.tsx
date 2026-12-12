"use client";
import React, { useState } from "react";
import PastEventsCard from "./PastEventsCard";
import { PastEvents } from '@/types/pastevents';
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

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
        <section className="relative w-full mt-12 md:mt-24 lg:mt-48 mb-12 md:mb-24 lg:mb-48 py-12 md:py-20 overflow-hidden bg-gradient-to-b from-transparent via-[#FCE9D6]/80 to-transparent">
            {/* Decorative cloud swirls - desktop only */}
            <Image
                src="/images/ui/left-clouds.png"
                alt=""
                width={318}
                height={368}
                className="hidden lg:block absolute left-0 top-6 w-48 xl:w-64 h-auto opacity-70 pointer-events-none z-0"
            />
            <Image
                src="/images/ui/right-clouds.png"
                alt=""
                width={297}
                height={255}
                className="hidden lg:block absolute right-0 bottom-6 w-48 xl:w-64 h-auto opacity-70 pointer-events-none z-0"
            />

        <div className="relative z-10 w-full max-w-[1284px] mx-auto px-4">
            {/* Title with lotus dividers */}
            <div className="flex items-center justify-center gap-3 md:gap-5 mb-8 md:mb-12">
                <span className="hidden sm:block h-px w-12 md:w-24 bg-[#D75B82]/50" />
                <Image src="/images/ui/flower.png" alt="" width={40} height={40} className="w-7 md:w-10 h-auto" />
                <h2 className="text-center text-[#587432] text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC']">
                    PAST EVENTS
                </h2>
                <Image src="/images/ui/flower.png" alt="" width={40} height={40} className="w-7 md:w-10 h-auto" />
                <span className="hidden sm:block h-px w-12 md:w-24 bg-[#D75B82]/50" />
            </div>

            {/* Carousel Container */}
            <div className="flex items-center gap-2 md:gap-4">
                {/* Left Arrow */}
                <button
                    onClick={handlePrevious}
                    disabled={isPrevDisabled}
                    className="flex-shrink-0 text-[#364E63] hover:text-slate-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                    <ChevronLeft className="w-8 h-8 md:w-10 md:h-10" />
                </button>

                {/* Cards Container */}
                <div className="overflow-hidden flex-1 min-w-0">
                    <div
                        className="flex transition-transform duration-500 ease-in-out"
                        style={{ transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)` }}
                    >
                        {pastEventsData.map((event, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 px-2 md:px-4"
                                style={{ width: `${100 / itemsPerPage}%` }}
                            >
                                <PastEventsCard pastevents={event} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Arrow */}
                <button
                    onClick={handleNext}
                    disabled={isNextDisabled}
                    className="flex-shrink-0 text-[#364E63] hover:text-slate-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                    <ChevronRight className="w-8 h-8 md:w-10 md:h-10" />
                </button>
            </div>

            {/* View All Button */}
            <div className="text-center mt-8 md:mt-12">
                <a href="https://uvsa.smugmug.com/" target="_blank" rel="noopener noreferrer" className="text-[#D75B82] text-xl md:text-2xl font-normal font-['Bona_Nova'] leading-6 hover:font-semibold hover:underline transition-colors cursor-pointer">
                    View All
                </a>
            </div>
        </div>
        </section>
    );
}

export default ShowPastEvents;
