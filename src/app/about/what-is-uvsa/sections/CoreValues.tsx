import CoreValueCard from "@/components/CoreValueCard";
import { CoreValue } from "@/types/corevalue";
import Image from "next/image";

function CoreValues() {
    const valueInfo: CoreValue[] = [
        {
            name: "Leadership",
            image: "/images/about/whatisuvsa/leadership.svg",
            alt: "",
            description: "We represent the diverse and dynamic Vietnamese youth population by encouraging civic engagement and leadership development.",
            href: "#GetInvolved", // Should this redirect to /support or somewhere else?
            link: "Get Involved",
        },
        {
            name: "Culture",
            image: "/images/about/whatisuvsa/culture.svg",
            alt: "",
            description: "We promote awareness of the Vietnamese culture, language, and history by organizing social, cultural, and educational programs.",
            href: "/events",
            link: "Upcoming Events",
        },
        {
            name: "Community",
            image: "/images/about/whatisuvsa/community.svg",
            alt: "",
            description: "We bring together leaders to build unity and solidarity among Vietnamese American youth in Southern California.",
            href: "/about/constituent-schools-and-iccs",
            link: "Member Schools",
        },
    ];

    const bgImages: string[] = ["/images/about/whatisuvsa/value1.jpg", "/images/about/whatisuvsa/value2.jpg", "/images/about/whatisuvsa/value3.jpg"];

    return(
        <div className="relative w-full overflow-hidden mt-20 md:mt-32 lg:mt-40 flex flex-col items-center text-center">
            {/* Background Images */}
            <div className="absolute w-full mt-12 sm:mt-16 md:mt-22">
                <div className="grid grid-cols-3 w-full h-40 sm:h-64 md:h-96">
                    {bgImages.map((src, index) => (
                        <div key={index} className="relative h-full overflow-hidden">
                            {/* Individually scaling each image to match the design is annoying
                                so for now each image will have the same scale (crop) */}
                            <Image
                                src={src}
                                alt=""
                                fill
                                className="scale-x-125 scale-y-[122%]"
                                sizes="36vw"
                            />
                            <div className="absolute inset-0 bg-[#F19516] opacity-45" />
                        </div>
                    ))}
                </div>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-['Bona_Nova_SC'] text-[#587432] z-10">OUR CORE VALUES</h2>
            <div className="pt-16 sm:pt-24 md:pt-40 lg:pt-58 pb-8 md:pb-10 flex flex-col sm:flex-row text-center gap-6 z-10">
                {valueInfo.map((card, index) => (
                    <CoreValueCard key={index} profile={card} />
                ))}
            </div>
        </div>
    )
}

export default CoreValues;
