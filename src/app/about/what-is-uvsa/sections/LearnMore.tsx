import Image from "next/image";

function LearnMore() {
    const tiles = [
        { src: '/images/about/whatisuvsa/ProjectLEADCard.svg', title: 'Member Schools', href: '' },
        { src: '/images/about/whatisuvsa/ProjectLEADCard.svg', title: 'UVSA Staff', href: '' },
        { src: '/images/about/whatisuvsa/ProjectLEADCard.svg', title: 'Our History', href: '' },
        { src: '/images/about/whatisuvsa/ProjectLEADCard.svg', title: 'Events', href: '' },
        { src: '/images/about/whatisuvsa/ProjectLEADCard.svg', title: 'Alumni Corner', href: '' },
        { src: '/images/about/whatisuvsa/ProjectLEADCard.svg', title: 'Support Us', href: '' },
    ];

    return(
        <div className="my-50 justify-center items-center flex flex-col text-center text-black">
            <h2 className="text-5xl font-bold font-['Bona_Nova_SC'] text-[#587432]">LEARN MORE!</h2>
            <p className="pt-8 text-xl lg:w-5xl">
                Check out more about our organization by visiting our other pages!
            </p>

            <div className="pt-8 grid grid-cols-3 gap-8 gap-y-16">
                {tiles.map((item, index) => {
                    return (
                        <a 
                            key={index} 
                            href={item.href} 
                            className="relative shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)] hover:scale-105 duration-300">
                            <Image 
                                src={item.src}
                                alt={item.title}
                                width={335}
                                height={295}
                            />
                            <h3 className="absolute inset-0 grid place-items-center mx-auto text-4xl text-white font-bold font-['Bona_Nova_SC']">{item.title}</h3>
                        </a>
                    );
                })}
            </div>
        </div>
    )
}

export default LearnMore;