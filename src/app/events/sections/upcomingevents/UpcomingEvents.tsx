import React from "react";
import UpcomingEventsCard from '@/app/events/sections/upcomingevents/UpcomingEventsCard';
import { Events } from '@/types/events';

const upcomingEvents: Events[] = [
    {
        day: "12",
        month: "APR",
        year: "2026",
        title: "UCR VCN: \"Những Lời Không Nói – The Unspoken Words\"",
        organizer: "UCR VSA Vietnamese Culture Night",
        description: "THE COUNTDOWN STARTS NOW!! 🌸✨ VCN 37 is officially on the way so be ready to SAVE THE DATE!!",
        link: "https://www.instagram.com/p/DVZC-Y7FIlg/?utm_source=ig_web_button_share_sheet&igsh=MzRlODBiNWFlZA=="
    },
    {
        day: "18",
        month: "APR",
        year: "2026",
        title: "UCSD VCN: “Tình Yêu Thầm Lặng”",
        organizer: "UCSD VSA Vietnamese Culture Night",
        description: "UCSD VSA proudly presents our 29th Annual Vietnamese Culture Night (VCN)—a night of storytelling, culture, and unforgettable performances.",
        link: "https://www.instagram.com/p/DUtroJVEuh9/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
    },
    {
        day: "19",
        month: "APR",
        year: "2026",
        title: "Chapman VCN: “Đừng Quên Bà Nhé – I’ll Never Forget You”",
        organizer: "Chapman VSA Vietnamese Culture Night",
        description: "Chapman VSA Presents: “Đừng Quên Bà Nhé” | “I’ll Never Forget You” for our first ever Vietnamese Culture Night.",
        link: "https://www.instagram.com/p/DVcmw7EkRuL/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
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
