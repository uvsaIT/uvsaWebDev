import React from 'react';

function EventsDescription() {
    return (
        <div className="w-full bg-[#F19516]/90">
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 p-8 pt-24 md:pt-48 pb-24 md:pb-48 px-4">
                <div className="w-full md:w-auto text-center md:text-left text-[#9C0400] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-['Bona_Nova_SC']">
                    EVENTS
                </div>

                <div className="w-full md:w-[803px] text-center md:text-left text-[#191919] text-lg sm:text-xl md:text-2xl font-normal font-['Bona_Nova']">
                    From UVSA programs to charity events hosted by our Constituent Schools, there&apos;s always something exciting happening throughout the year.
                    Each week brings new chances to connect, lead, and give back to the community. Check out what&apos;s coming up and get involved!
                </div>
            </div>
        </div>
    );
}

export default EventsDescription;

