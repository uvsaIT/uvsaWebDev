import Image from "next/image";
import Link from "next/link";

function LearnMore() {
    const tiles = [
        { src: '/images/about/constituent-schools-and-iccs/Banner Photos/banner 1.jpg', title: 'Member Schools', href: '/about/constituent-schools-and-iccs' },
        { src: '/images/about/whatisuvsa/allstaff.jpg', title: 'UVSA Staff', href: '/about/teams' },
        { src: '/images/about/whatisuvsa/value3.jpg', title: 'Our History', href: '/about/mission-bylaws' }, // Change href when history page is added
        { src: '/images/about/constituent-schools-and-iccs/Banner Photos/banner 2.jpg', title: 'Events', href: '/events' },
        { src: '/images/show-events-pics/Tet Festival.jpg', title: 'Alumni Corner', href: '' }, // Add link when page is added
        { src: '/images/home/RightFlags.png', title: 'Why Us?', href: '/support' },
    ];

    return(
        <div className="w-full my-12 md:my-24 lg:my-50 justify-center items-center flex flex-col text-center text-black px-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-['Bona_Nova_SC'] text-[#587432]">LEARN MORE!</h2>
            <p className="pt-6 md:pt-8 text-base sm:text-lg md:text-xl lg:w-5xl">
                Check out more about our organization by visiting our other pages!
            </p>

            <div className="pt-6 md:pt-8 w-full lg:w-[80%] max-w-6xl grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 gap-y-12 md:gap-y-16">
                {tiles.map((item, index) => {
                    return (
                        <Link
                            key={index}
                            href={item.href}
                            className="relative block w-full aspect-[335/295] overflow-hidden shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)] hover:scale-105 duration-300">
                            <Image
                                src={item.src}
                                alt={item.title}
                                fill
                                className="object-cover"
                            />
                            <div 
                                className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_30%,rgba(241,149,22,0.95)_100%)]" 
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