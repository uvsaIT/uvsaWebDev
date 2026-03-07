import React from "react";
import ShowEventsCard from "./ShowEventsCard";
import Image from "next/image";

function ShowEvents() {
    return (
        <div className="w-full max-w-[1341px] mx-auto mt-12 md:mt-24 px-4 relative">
            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12 relative z-10">
               {/* Card 1 - Project LEAD */}
                <div className="flex justify-center">
                    <ShowEventsCard
                        title="Project LEAD"
                        imageSrc="/images/show-events-pics/projectlead.png"
                        link="/events/project-lead"
                    />
                </div>

                {/* Card 2 - Tết Festival */}
                <div className="flex justify-center">
                    <ShowEventsCard
                        title="Tết Festival"
                        imageSrc="/images/show-events-pics/Tet Festival.jpg"
                        titleClassName="text-center text-white text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC'] relative z-10"
                        link="https://tetfestival.org/"
                    />
                </div>

                {/* Card 3 - School Events */}
                <div className="flex justify-center">
                    <ShowEventsCard
                        title="School Events"
                        imageSrc="/images/show-events-pics/USC 1.jpg"
                    />
                </div>
            </div>

            {/* Decorative images - hidden on mobile, shown on larger screens */}
            <div className="hidden lg:block">
                {/* Decorative image - bottom right */}
                <Image
                    className="absolute w-52 h-52 right-0 bottom-0"
                    src="/images/ui/corner-br.png"
                    alt=""
                    width={208}
                    height={208}
                />

                {/* Decorative image - top left */}
                <Image
                    className="absolute w-52 h-52 left-0 top-0 transform"
                    src="/images/ui/corner-tl.png"
                    alt=""
                    width={208}
                    height={208}
                />
            </div>
        </div>
    );
};

export default ShowEvents;
