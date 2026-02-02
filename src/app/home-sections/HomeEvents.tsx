import Link from "next/link";

const Card = ({ parity, title, date, eventLink, eventLinkDesc, header, subHeader, description}:
              { parity: boolean, title: string, date: string, eventLink: string, eventLinkDesc: string,
                header: string, subHeader: string, description: string
              }
) => {
    return(
        <div className={`w-[600px] h-[511px] relative ${parity ? '' : 'mt-100'}`}>
            <h2 className="absolute left-[50%] top-[5%] text-[#587432] text-4xl font-bold font-['Bona_Nova_SC']">{title}</h2>
            <div 
                className="w-[600px] h-96 top-[98px] absolute overflow-hidden"
                style={{
                    background: 'linear-gradient(to bottom, rgba(241, 149, 22, 0.7) 0%, rgba(241, 149, 22, 0.05) 100%)'
                }}
            >
                <div className="w-96 left-[39px] top-[177px] absolute inline-flex flex-col justify-start items-center gap-2">
                    <div className="self-stretch justify-center text-[#364E63] text-3xl font-bold font-['Bona_Nova_SC']">{header}</div>
                    <div className="self-stretch justify-center text-[#191919] text-xl font-bold font-['Bona_Nova']">{subHeader}</div>
                </div>
                <div className="w-[521px] left-[39px] top-[260px] absolute justify-center text-[#191919] text-xl font-normal font-['Bona_Nova']">{description}</div>
                <div data-property-1="Default" className="left-[347px] top-[39px] absolute inline-flex justify-start items-start">
                    <Link 
                        href={eventLink}
                        className="h-12 px-5 py-2.5 bg-[#FFF9F3] rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-[#D75B82] hover:bg-[#D75B82] transition-colors duration-300 flex justify-center items-center gap-3.5 cursor-pointer"
                    >
                        <div className="justify-start text-[#D75B82] hover:text-[#FFF9F3] text-xl font-normal font-['Bona_Nova'] leading-6">{eventLinkDesc}</div>
                    </Link>
                </div>
            </div>
            <div 
                className="w-60 h-60 px-9 py-2 left-[39px] top-0 absolute rounded-[200px] inline-flex flex-col justify-center items-center gap-2.5 overflow-hidden"
                style={{
                    background: 'linear-gradient(to bottom, #9C0400 0%, #B5413D 100%)'
                }}
            >
                <div className="self-stretch text-center justify-center"><span className="text-[#FFF9F3] text-7xl font-bold font-['Bona_Nova_SC']">{date.substring(0,2)}<br/></span><span className="text-[#FFF9F3] text-4xl font-bold font-['Bona_Nova_SC']">{date.substring(3,6)}<br/>{date.substring(7)}</span></div>
            </div>
        </div>
    );
};

const HomeEvents = () => {
    return(
        <div className="relative w-[88%] mx-auto flex flex-col gap-8">
            <div className="mt-10 flex justify-between">
                <Card 
                    parity={true}
                    title="NEXT EVENT"
                    date="18-OCT-2025"
                    eventLink="/events"
                    eventLinkDesc="See More Events →"
                    header="SoCal Social"
                    subHeader="UVSA Fall Event"
                    description="WHO'S READY TO RACE TO THE FINISH LINE? U-V-S-A! Get ready to rev your engines with UVSA at SoCal Social: Mario Kart Edition!"
                />
                
                <Card 
                    parity={false}
                    title="LAST EVENT"
                    date="18-OCT-2025"
                    eventLink="/events"
                    eventLinkDesc="See More Events →"
                    header="SoCal Social"
                    subHeader="UVSA Fall Event"
                    description="WHO'S READY TO RACE TO THE FINISH LINE? U-V-S-A! Get ready to rev your engines with UVSA at SoCal Social: Mario Kart Edition!"
                />
            </div>
        </div>
    );
};

export default HomeEvents;