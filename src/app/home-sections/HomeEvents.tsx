import React from "react";
import Link from "next/link";

const Card = ({ parity, title, date, eventLink, eventLinkDesc, header, subHeader, description}:
              { parity: boolean, title: string, date: string, eventLink: string, eventLinkDesc: string,
                header: string, subHeader: string, description: string
              }
) => {
    return(
        <div className={`w-[600px] h-[511px] relative ${parity ? '' : 'mt-100'}`}>
            <h2 className="absolute left-[50%] top-[5%] text-lime-700 text-4xl font-bold font-['Bona_Nova_SC']">{title}</h2>
            <div className="w-[600px] h-96 top-[98px] absolute bg-gradient-to-b from-amber-500/70 to-amber-500/5 overflow-hidden">
                <div className="w-96 left-[39px] top-[177px] absolute inline-flex flex-col justify-start items-center gap-2">
                    <div className="self-stretch justify-center text-slate-600 text-3xl font-bold font-['Bona_Nova_SC']">{header}</div>
                    <div className="self-stretch justify-center text-zinc-900 text-xl font-bold font-['Bona_Nova']">{subHeader}</div>
                </div>
                <div className="w-[521px] left-[39px] top-[260px] absolute justify-center text-zinc-900 text-xl font-normal font-['Bona_Nova']">{description}</div>
                <div data-property-1="Default" className="left-[347px] top-[39px] absolute inline-flex justify-start items-start">
                    <div className="h-12 px-5 py-2.5 bg-orange-50 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-pink-500 flex justify-center items-center gap-3.5">
                        <div className="justify-start text-pink-500 text-xl font-normal font-['Bona_Nova'] leading-6">{eventLinkDesc}</div>
                    </div>
                </div>
            </div>
            <div className="w-60 h-60 px-9 py-2 left-[39px] top-0 absolute bg-gradient-to-b from-rose-700 to-red-800 rounded-[200px] inline-flex flex-col justify-center items-center gap-2.5 overflow-hidden">
                <div className="self-stretch text-center justify-center"><span className="text-orange-50 text-7xl font-bold font-['Bona_Nova_SC']">{date.substring(0,2)}<br/></span><span className="text-orange-50 text-4xl font-bold font-['Bona_Nova_SC']">{date.substring(3,6)}<br/>{date.substring(7)}</span></div>
            </div>
        </div>
    );
};

const HomeEvents = () => {
    return(
        <div className="relative w-[88%] mx-auto flex flex-col gap-8">
            {/* <h2 className="absolute left-0 right-0 mx-auto w-fit text-lime-700 text-4xl font-bold font-['Bona_Nova_SC']">
                UPCOMING EVENTS
            </h2>
            <h2 className="absolute right-8 text-right mt-95     text-lime-700 text-4xl font-bold font-['Bona_Nova_SC']">
                EVENT ARCHIVE
            </h2> */}

            {/* map cards and align elements based on their parity? */}
            <div className="mt-10 flex justify-between">
                <Card 
                    parity={true}
                    title="NEXT EVENT"
                    date="18-OCT-2025" // Replace with a Date object later
                    eventLink="/"
                    eventLinkDesc="See More Events →"
                    header="SoCal Social"
                    subHeader="UVSA Fall Event"
                    description="WHO’S READY TO RACE TO THE FINISH LINE? U-V-S-A! Get ready to rev your engines with UVSA at SoCal Social: Mario Kart Edition!"
                />
                
                <Card 
                    parity={false}
                    title="LAST EVENT"
                    date="18-OCT-2025" // Replace with a Date object later
                    eventLink="/"
                    eventLinkDesc="See More Events →"
                    header="SoCal Social"
                    subHeader="UVSA Fall Event"
                    description="WHO’S READY TO RACE TO THE FINISH LINE? U-V-S-A! Get ready to rev your engines with UVSA at SoCal Social: Mario Kart Edition!"
                />
            </div>
        </div>
    );
};

export default HomeEvents;