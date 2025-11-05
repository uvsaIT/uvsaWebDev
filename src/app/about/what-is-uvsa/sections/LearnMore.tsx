import Image from "next/image";

function LearnMore() {
    const tiles = [
        { src: '/whatisuvsa/ProjectLEADCard.svg', title: 'Member Schools', href: '' },
        { src: '/whatisuvsa/ProjectLEADCard.svg', title: 'UVSA Staff', href: '' },
        { src: '/whatisuvsa/ProjectLEADCard.svg', title: 'Our History', href: '' },
        { src: '/whatisuvsa/ProjectLEADCard.svg', title: 'Events', href: '' },
        { src: '/whatisuvsa/ProjectLEADCard.svg', title: 'Alumni Corner', href: '' },
        { src: '/whatisuvsa/ProjectLEADCard.svg', title: 'Support Us', href: '' },
    ];

    return(
        <div className="py-48 justify-center items-center flex flex-col text-center text-black">
            <h2 className="text-5xl font-bold">LEARN MORE!</h2>
            <p className="pt-8 text-2xl lg:w-5xl">
                Check out more about our organization by visiting our other pages!
            </p>

            <div className="pt-8 grid grid-cols-3 gap-8 gap-y-16">
                {tiles.map((item, index) => {
                    return (
                        <a key={index} href={item.href} className="relative shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)]">
                            <Image 
                                src={item.src}
                                alt={item.title}
                                width={320}
                                height={288}
                            />
                            <h3 className="absolute inset-0 grid place-items-center mx-auto text-4xl text-white font-bold">{item.title}</h3>
                        </a>
                    );
                })}
            </div>
        </div>
    )
}

export default LearnMore;