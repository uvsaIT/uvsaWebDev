import React from "react";
import ShowEventsCard from "./ShowEventsCard";
import Image from "next/image";

function ShowEvents() {
    return (
        <div className="w-full max-w-[1341px] mx-auto mt-12 md:mt-24 px-4">
            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
               {/* Card 1 - Project LEAD */}
                <div className="flex justify-center">
                    {/* Wrapper sized to the card so the corner stays anchored to its edge */}
                    <div className="relative w-full max-w-sm">
                        {/* Decorative corner - top left (desktop only) */}
                        <Image
                            className="hidden lg:block absolute -left-14 -top-16 w-40 h-auto z-0 pointer-events-none"
                            src="/images/ui/corner-tl.png"
                            alt=""
                            width={194}
                            height={210}
                        />
                        <div className="relative z-10">
                            <ShowEventsCard
                                title="Project LEAD"
                                imageSrc="/images/home/Project_LEAD_Camp.jpg"
                                link="/events/project-lead"
                            />
                        </div>
                    </div>
                </div>

                {/* Card 2 - Tết Festival */}
                <div className="flex justify-center">
                    <ShowEventsCard
                        title="Tết Festival"
                        imageSrc="/images/home/TetFest_LVN.jpg"
                        titleClassName="text-center text-white text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC'] relative z-10"
                        link="https://tetfestival.org/"
                    />
                </div>

                {/* Card 3 - School Events */}
                <div className="flex justify-center">
                    <div className="relative w-full max-w-sm">
                        {/* Decorative corner - bottom right (desktop only) */}
                        <Image
                            className="hidden lg:block absolute -right-14 -bottom-16 w-40 h-auto z-0 pointer-events-none"
                            src="/images/ui/corner-br.png"
                            alt=""
                            width={194}
                            height={210}
                        />
                        <div className="relative z-10">
                            <ShowEventsCard
                                title="School Events"
                                imageSrc="/images/home/School Event - USC.jpg"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShowEvents;
