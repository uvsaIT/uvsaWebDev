import React from "react";
import UpcomingEventsCard from '@/app/events/sections/upcomingevents/UpcomingEventsCard';
import { Events } from '@/types/events';

const upcomingEvents: Events[] = [
    {
        day: "18",
        month: "OCT",
        year: "2025",
        title: "SoCal Social",
        organizer: "UVSA Fall Event",
        description: "WHO'S READY TO RACE TO THE FINISH LINE? U-V-S-A! Get ready to rev your engines with UVSA at SoCal Socail: Mario Kart Edition!",
        link: "https://www.instagram.com/p/DPpMuUAASoj/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
    },
    {
        day: "25",
        month: "OCT",
        year: "2025",
        title: "Survey Says",
        organizer: "Chapman VSA External",
        description: "Survey Says is a game show where schools will compete to guess the most popular answers from a survey.",
        link: "https://www.instagram.com/p/DPpMuUAASoj/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
    },
    {
        day: "01",
        month: "NOV",
        year: "2025",
        title: "Back to the Jamprov",
        organizer: "SDSU VSA External",
        description: "Where schools from across SoCal compete in improv with a dash of music and a sprinkle of Vietnamese-American Culture.",
        link: "https://www.instagram.com/p/DPpMuUAASoj/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
    }
]

function OurEvents() {
    return (
        <div className="w-full max-w-[946px] inline-flex flex-col justify-start items-center gap-6 md:gap-12 mx-auto mt-16 md:mt-32 lg:mt-64 px-4">
            <div className="self-stretch text-center justify-start text-[#587432] text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC']">UPCOMING EVENTS</div>
            {upcomingEvents.map((event, index) => (
                <div key={index} className="contents">
                    <UpcomingEventsCard upcomingevents={event} />
                    {index < upcomingEvents.length - 1 && (
                        <div className="self-stretch h-0 outline outline-1 outline-offset-[-0.50px] outline-[#364E63]"></div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default OurEvents
