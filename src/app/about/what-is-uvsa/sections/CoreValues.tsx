import SchoolCard from "@/components/SchoolCard";
import { SchoolProfile } from "@/types/schoolProfile";

function CoreValues() {
    const valueInfo: SchoolProfile[] = [
        {
            name: "Leadership",
            image: "/whatisuvsa/lightbulb.svg",
            alt: "",
            description: "We represent the diverse and dynamic Vietnamese youth population by encouraging civic engagement and leadership development.",
            href: "",
            link: "Get Involved",
        },
        {
            name: "Culture",
            image: "/whatisuvsa/lotus.svg",
            alt: "",
            description: "We promote awareness of the Vietnamese culture, language, and history by organizing social, cultural, and educational programs.",
            href: "",
            link: "Upcoming Events",
        },
        {
            name: "Community",
            image: "/whatisuvsa/snowflake.svg",
            alt: "",
            description: "We bring together leaders to build unity and solidarity among Vietnamese American youth in Southern California.",
            href: "",
            link: "Member Schools",
        },
    ];

    const bgImages: String[] = [""];

    return(
        <div className='relative pt-40 justify-center items-center flex flex-col text-center text-black'>
            <h2 className="text-5xl font-bold">OUR CORE VALUES</h2>
            <div className="relative">
                <div className="flex">
                    
                </div>

                <div className='pt-32 flex text-center'>
                    {valueInfo.map((card, index) => {
                        return (
                            <SchoolCard key={index} profile={card}/>
                        );
                    })}
                </div>
            </div>
        </div>
    )
}

export default CoreValues;