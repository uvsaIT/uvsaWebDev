import Image from "next/image";

function Collage() {
    return(
        <div className='relative w-screen justify-center items-center flex flex-col text-center text-black'>
            {/* Above Image Content */}
            <Image 
                src="/images/ui/cloud-l.svg"
                alt=""
                className="absolute inset-y-0 pt-30 left-0"
                width={320}
                height={384}
            />
            <Image 
                src="/images/ui/cloud-r.svg"
                alt=""
                className="absolute inset-y-0 pt-52 right-0"
                width={320}
                height={240}
            />
            <Image 
                src="/images/ui/lanterns.png"
                alt="lanterns"
                className="absolute inset-y-0 pt-60"
                width={208}
                height={112}
            />
            
            {/* Header and Text */}
            <h2 className='mt-104 text-5xl font-bold text-lime-700 font-["Bona_Nova_SC"]'>WE ARE UVSA SOCAL!</h2>
            <p className='mt-8 text-xl lg:w-[883px]'>
                Committed to leadership development, cultural awareness, civic engagement, and 
                community service, UVSA is comprised entirely of unpaid volunteers including 
                students, alumni, professionals, educators, and community leaders.
            </p>
            <p className='mt-8 text-xl lg:w-[883px]'>
                Through collaborative programming, mentorship, and cultural initiatives, we proudly 
                serve 13 Vietnamese Student Associations across Southern California, empowering campus 
                leaders and strengthening inter-school connections. Beyond the students, we extend our 
                reach into the community fostering unity, amplifying Vietnamese-American voices, and 
                creating spaces where our culture can thrive.
            </p>

            <div className='relative flex my-50 justify-center items-center'>
                {/* Top Right */}
                <div className='w-89 h-71 translate-x-106 -translate-y-36 -rotate-6 overflow-hidden z-0'>
                    <Image 
                        className="object-none object-center select-none scale-120 translate-x-9"
                        src="/images/about/whatisuvsa/camp.jpg"
                        alt=""
                        fill
                        sizes="360px"
                    />
                </div>
                
                {/* Center */}
                <div className='w-157 h-113 absolute z-20'>
                    <Image 
                        src='/images/about/whatisuvsa/allstaff.jpg' 
                        alt=''
                        fill
                    /> 
                </div>
                
                {/* Bottom Right */}
                <div className='w-67 h-92 absolute origin-top-left translate-x-117 translate-y-32 rotate-[13deg] overflow-hidden z-10'>
                    <Image 
                        className="scale-118 translate-x-6"
                        src="/images/about/whatisuvsa/friendship.jpg"
                        alt=""
                        fill
                        sizes="270px"
                    />
                </div>
                
                {/* Top Left */}
                <div className='w-71 h-96 absolute origin-top-left -translate-x-114 -translate-y-20 rotate-[-10deg] overflow-hidden z-10'>
                    <Image 
                        className="object-none object-center select-none scale-200"
                        src='/images/about/whatisuvsa/david.jpg' 
                        alt=''
                        fill
                        sizes="284px"
                    /> 
                </div>
            
                {/* Bottom Left */}
                <div className="w-89 h-71 absolute origin-top-left rotate-[-2.28deg] -translate-x-110 translate-y-55 bg-zinc-500 overflow-hidden z-15">
                    <Image 
                        className="object-none object-center select-none scale-127"
                        src='/images/about/whatisuvsa/banquet.jpg' 
                        alt=''
                        fill
                        sizes="360px"
                    /> 
                </div>
            </div>
        </div>
    )
}

export default Collage;