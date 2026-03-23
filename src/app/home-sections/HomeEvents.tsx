import Link from "next/link";

const Card = ({ title, date, eventLink, eventLinkDesc, header, subHeader, description, isUpcoming }:
              { title: string, date: string, eventLink: string, eventLinkDesc: string,
                header: string, subHeader: string, description: string, isUpcoming?: boolean
              }
) => {
    return(
        <div className="w-full max-w-[600px] mx-auto group">
            {/* Title with badge */}
            <div className="flex items-center justify-center gap-3 mb-4 sm:mb-6">
                {isUpcoming && (
                    <span className="px-3 py-1 bg-[#9C0400] text-white text-xs sm:text-sm font-bold rounded-full animate-pulse">
                        UPCOMING
                    </span>
                )}
                <h2 className="text-center text-[#587432] text-xl sm:text-2xl md:text-3xl font-bold font-['Bona_Nova_SC']">
                    {title}
                </h2>
            </div>
            
            {/* Card content with hover effect */}
            <div className="relative transition-transform duration-500 group-hover:-translate-y-2">
                {/* Date circle with glow effect */}
                <div 
                    className={`w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 mx-auto md:mx-0 md:absolute md:left-4 md:top-0 md:-translate-y-4 rounded-full flex flex-col justify-center items-center z-10 mb-4 md:mb-0 shadow-lg transition-all duration-500 ${isUpcoming ? 'animate-pulse-glow' : ''} group-hover:scale-105`}
                    style={{
                        background: 'linear-gradient(135deg, #9C0400 0%, #B5413D 50%, #9C0400 100%)'
                    }}
                >
                    <span className="text-[#FFF9F3] text-3xl sm:text-4xl md:text-5xl font-bold font-['Bona_Nova_SC'] leading-none">
                        {date.substring(0,2)}
                    </span>
                    <span className="text-[#FFF9F3] text-base sm:text-lg md:text-xl font-bold font-['Bona_Nova_SC']">
                        {date.substring(3,6)}
                    </span>
                    <span className="text-[#FFF9F3] text-sm sm:text-base md:text-lg font-medium font-['Bona_Nova_SC'] opacity-80">
                        {date.substring(7)}
                    </span>
                </div>

                {/* Content box with enhanced styling */}
                <div 
                    className="rounded-2xl p-4 sm:p-6 md:pl-52 md:pt-6 md:pb-6 md:pr-6 shadow-md transition-shadow duration-500 group-hover:shadow-xl border border-[#F19516]/20"
                    style={{
                        background: 'linear-gradient(135deg, rgba(241, 149, 22, 0.15) 0%, rgba(241, 149, 22, 0.05) 100%)'
                    }}
                >
                    {/* Button */}
                    <div className="flex justify-center md:justify-end mb-4">
                        <Link 
                            href={eventLink}
                            className="group/btn h-10 sm:h-11 px-4 sm:px-5 py-2 bg-[#FFF9F3] rounded-full outline-[2px] outline-offset-[-2px] outline-[#D75B82] hover:bg-[#D75B82] hover:text-[#FFF9F3] transition-all duration-300 flex justify-center items-center gap-2 cursor-pointer text-[#D75B82] text-sm sm:text-base font-medium btn-glow"
                        >
                            {eventLinkDesc}
                            <svg className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>

                    {/* Event info */}
                    <div className="text-center md:text-left">
                        <div className="text-[#364E63] text-lg sm:text-xl md:text-2xl font-bold font-['Bona_Nova_SC']">
                            {header}
                        </div>
                        <div className="text-[#9C0400] text-sm sm:text-base md:text-lg font-semibold font-['Bona_Nova'] mt-1">
                            {subHeader}
                        </div>
                        <div className="text-[#191919] text-sm sm:text-base font-normal font-['Bona_Nova'] mt-3 leading-relaxed">
                            {description}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const HomeEvents = () => {
    return(
        <div className="w-full px-4 sm:px-6 md:px-8">
            {/* Section header */}
            <div className="text-center mb-8 sm:mb-10 md:mb-12">
                <h2 className="text-[#587432] text-2xl sm:text-3xl md:text-4xl font-bold font-['Bona_Nova_SC']">
                    EVENTS
                </h2>
                <div className="flex items-center justify-center gap-2 mt-3">
                    <div className="w-8 sm:w-12 h-0.5 bg-[#F19516] rounded-full" />
                    <div className="w-2 h-2 bg-[#9C0400] rounded-full" />
                    <div className="w-8 sm:w-12 h-0.5 bg-[#F19516] rounded-full" />
                </div>
            </div>
            
            <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
                <Card 
                    title="NEXT EVENT"
                    date="12-APR-2026"
                    eventLink="https://www.instagram.com/p/DVZC-Y7FIlg/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
                    eventLinkDesc="Learn More"
                    header='UCR VCN: "Những Lời Không Nói – The Unspoken Words"'
                    subHeader="UCR VSA Vietnamese Culture Night"
                    description="THE COUNTDOWN STARTS NOW!! 🌸✨ VCN 37 is officially on the way so be ready to SAVE THE DATE!!"
                    isUpcoming={true}
                />
                
                <Card 
                    title="PAST EVENT"
                    date="21-MAR-2026"
                    eventLink="/events"
                    eventLinkDesc="See All Events"
                    header="Gettin Hot"
                    subHeader="CSUSM VSA External"
                    description="Get ready to style up your feed with a wonderland at CSUSM’s tripped out “Gettin Hot” 🔥, our hot sauce eating competition external!"
                    isUpcoming={false}
                />
            </div>
        </div>
    );
};

export default HomeEvents;