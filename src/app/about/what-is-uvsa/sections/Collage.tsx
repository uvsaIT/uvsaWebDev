import ImageCollage from "@/components/ImageCollage";
import Image from "next/image";

function Collage() {
    return(
        <div className='relative w-full justify-center items-center flex flex-col text-center text-black px-4'>
            {/* Above Image Content */}
            <Image
                src="/images/ui/cloud-l.svg"
                alt=""
                className="absolute top-0 sm:pt-20 md:pt-30 left-0 w-16 sm:w-40 md:w-auto"
                width={320}
                height={384}
            />
            <Image
                src="/images/ui/cloud-r.svg"
                alt=""
                className="absolute top-8 sm:pt-36 md:pt-52 right-0 w-16 sm:w-40 md:w-auto"
                width={320}
                height={240}
            />
            <Image
                src="/images/ui/lanterns.png"
                alt="lanterns"
                className="absolute top-4 sm:top-0 sm:pt-40 md:pt-60 w-12 sm:w-24 md:w-auto"
                width={208}
                height={112}
            />

            {/* Header and Text */}
            <h2 className='mt-16 sm:mt-12 md:mt-80 lg:mt-104 text-3xl sm:text-4xl md:text-5xl font-bold text-[#587432] font-["Bona_Nova_SC"]'>WE ARE UVSA SOCAL!</h2>
            <p className='mt-6 md:mt-8 text-base sm:text-lg md:text-xl lg:w-[883px]'>
                Committed to leadership development, cultural awareness, civic engagement, and
                community service, UVSA is comprised entirely of unpaid volunteers including
                students, alumni, professionals, educators, and community leaders.
            </p>
            <p className='mt-6 md:mt-8 text-base sm:text-lg md:text-xl lg:w-[883px]'>
                Through collaborative programming, mentorship, and cultural initiatives, we proudly
                serve 13 Vietnamese Student Associations across Southern California, empowering campus
                leaders and strengthening inter-school connections. Beyond the students, we extend our
                reach into the community fostering unity, amplifying Vietnamese-American voices, and
                creating spaces where our culture can thrive.
            </p>

            <ImageCollage />
        </div>
    )
}

export default Collage;