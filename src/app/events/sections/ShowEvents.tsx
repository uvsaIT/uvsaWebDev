import React from "react";
import ShowEventsCard from "./ShowEventsCard";
import Image from "next/image";

function ShowEvents() {
    return (
        <div className="w-full mx-auto mt-12 md:mt-24 px-4">
            <div className="relative max-w-[90%] mx-auto">
                {/* Cards Col/Row */}
                <div className="flex flex-col lg:flex-row items-center justify-center mx-auto lg:top-20 gap-8 md:gap-4 relative z-10 max-w-[95%]">
                    {/* Card 1 - Project LEAD */}
                    <ShowEventsCard
                        title="Project LEAD"
                        imageSrc="/images/show-events-pics/projectlead.png"
                        link="/events/project-lead"
                    />

                    {/* Card 2 - Tết Festival */}
                    <ShowEventsCard
                        title="Tết Festival"
                        imageSrc="/images/show-events-pics/Tet Festival.jpg"
                        titleClassName="text-center text-white text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC'] relative z-10"
                        link="https://tetfestival.org/"
                    />

                    {/* Card 3 - School Events */}
                    <ShowEventsCard
                        title="School Events"
                        imageSrc="/images/show-events-pics/USC 1.jpg"
                        link="/"
                    />
                </div>

                {/* Decorative images - hidden on mobile, shown on larger screens */}
                
                {/* Decorative image - top left */}
                <Image
                    className="hidden lg:block absolute top-0 left-0 -translate-x-[15%] w-52 h-52"
                    src="/images/ui/corner-tl.png"
                    alt=""
                    width={208}
                    height={208}
                />

                {/* Decorative image - bottom right */}
                <Image
                    className="hidden lg:block absolute w-52 h-52 bottom-0 right-0 translate-x-[15%] translate-y-[75%]"
                    src="/images/ui/corner-br.png"
                    alt=""
                    width={208}
                    height={208}
                />
            </div>  
        </div>
    );
};

export default ShowEvents;
