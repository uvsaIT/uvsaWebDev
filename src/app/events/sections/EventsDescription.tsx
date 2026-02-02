import React from 'react';

function EventsDescription() {
    return (
        <div className="w-full bg-amber-500/90">
            <div className="flex flex-row items-center justify-center gap-6 p-8 pt-48 pb-48">
                <div className="w-96 text-left text-red-800 text-8xl font-bold font-['Bona_Nova_SC']">
                    EVENTS
                </div>

                <div className="w-[803px] text-left text-zinc-900 text-2xl font-normal font-['Bona_Nova']">From UVSA programs
                    to charity events hosted by our Constituent Schools, there&apos;s always something exciting happening throughout the year.
                    Each week brings new chances to connect, lead, and give back to the community. Check out what&apos;s coming up and get involved!
                </div>
            </div>
        </div>
    );
}

export default EventsDescription;

