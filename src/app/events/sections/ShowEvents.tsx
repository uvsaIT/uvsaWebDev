import React from "react";
import ShowEventsCard from "./ShowEventsCard";

function ShowEvents() {
    return (
        <div className="w-[1341px] h-[492px] relative mx-auto mt-24">
            {/* Card 1 - Project LEAD */}
            <div className="w-96 h-80 left-[73px] top-[73px] absolute shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)]">
                <ShowEventsCard
                    title="Project LEAD"
                    imageSrc="/images/show-events-pics/projectlead.png"
                />
            </div>

            {/* Card 2 - Tết Festival */}
            <div className="w-96 h-80 left-[475px] top-[73px] absolute shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)]">
                <ShowEventsCard
                    title="Tết Festival"
                    imageSrc="/images/show-events-pics/Tet Festival.jpg"
                    titleClassName="text-center text-white text-4xl font-bold font-['Bona_Nova_SC'] relative z-10"
                />
            </div>

            {/* Card 3 - School Events */}
            <div className="w-96 h-80 left-[876px] top-[73px] absolute shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)]">
                <ShowEventsCard
                    title="School Events"
                    imageSrc="/images/show-events-pics/USC 1.jpg"
                />
            </div>

            {/* Decorative image - bottom right */}
            <img
                className="w-52 h-52 left-[1131px] top-[282px] absolute"
                src="/images/ui/corner-br.png"
                alt=""
            />

            {/* Decorative image - top left */}
            <img
                className="transform w-52 h-52 left-[210px] top-[210px]"
                src="/images/ui/corner-tl.png"
                alt=""
            />
        </div>
    );
};

export default ShowEvents;

