import React from "react";
import UpcomingEventsCard from './UpcomingEventsCard';
import { Events } from '@/types/events';

const upcomingEvents: Events[] = [
    {
        day: "18",
        month: "OCT",
        year: "2025",
        title: "SoCal Social",
        organizer: "UVSA Fall Event",
        description: "WHO’S READY TO RACE TO THE FINISH LINE? U-V-S-A! Get ready to rev your engines with UVSA at SoCal Socail: Mario Kart Edition!",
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

type Props = {}

function OurEvents(props: Props) {
    return (
        <div className="flex flex-col gap-24 p-8 bg-white max-w-7xl mx-auto mt-64">
            <h2 className="text-4xl font-bold font-['Inter'] text-black">
                Upcoming Events
            </h2>
            {upcomingEvents.map((event, index) => (
                <UpcomingEventsCard key={index} upcomingevents={event} />
            ))}
        </div>
    );
};

export default OurEvents