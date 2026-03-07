import Image from "next/image";
import Link from "next/link";

function LearnMore() {
    const tiles = [
        { src: '/images/about/whatisuvsa/ProjectLEADCard.svg', title: 'Member Schools', href: '/about/constituent-schools-and-iccs' },
        { src: '/images/about/whatisuvsa/ProjectLEADCard.svg', title: 'UVSA Staff', href: '/about/teams' },
        { src: '/images/about/whatisuvsa/ProjectLEADCard.svg', title: 'Our History', href: '/about/mission-bylaws' }, // Change href when history page is added
        { src: '/images/about/whatisuvsa/ProjectLEADCard.svg', title: 'Events', href: '/events' },
        { src: '/images/about/whatisuvsa/ProjectLEADCard.svg', title: 'Alumni Corner', href: '' }, // Add link when page is added
        { src: '/images/about/whatisuvsa/ProjectLEADCard.svg', title: 'Support Us', href: '/support' },
    ];

    return(
        <div className="my-12 md:my-24 lg:my-50 justify-center items-center flex flex-col text-center text-black px-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-['Bona_Nova_SC'] text-[#587432]">LEARN MORE!</h2>
            <p className="pt-6 md:pt-8 text-base sm:text-lg md:text-xl lg:w-5xl">
                Check out more about our organization by visiting our other pages!
            </p>

            <div className="pt-6 md:pt-8 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 gap-y-12 md:gap-y-16">
                {tiles.map((item, index) => {
                    return (
                        <Link
                            key={index}
                            href={item.href}
                            className="relative shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)] hover:scale-105 duration-300">
                            <Image
                                src={item.src}
                                alt={item.title}
                                width={335}
                                height={295}
                                className="w-full h-auto"
                            />
                            <h3 className="absolute inset-0 grid place-items-center mx-auto text-2xl sm:text-3xl md:text-4xl text-white font-bold font-['Bona_Nova_SC']">{item.title}</h3>
                        </Link>
                    );
                })}
            </div>
        </div>
    )
}

export default LearnMore;