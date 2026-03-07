import ImageCollage from "@/components/ImageCollage";
import Image from "next/image";

function Collage() {
    return(
        <div className='relative mt-0 w-full justify-center items-center flex flex-col text-center text-black px-4'>
            {/* Above Image Content */}
            <Image
                src="/images/ui/cloud-l.svg"
                alt=""
                className="absolute top-0 sm:pt-20 md:pt-10 left-0 w-20 sm:w-40 lg:w-60 xl:w-auto"
                width={320}
                height={384}
            />
            <Image
                src="/images/ui/cloud-r.svg"
                alt=""
                className="absolute top-8 pt-5 sm:pt-36 md:pt-20 right-0 w-20 sm:w-40 lg:w-60 xl:w-auto"
                width={320}
                height={240}
            />
            <Image
                src="/images/ui/lanterns.png"
                alt="lanterns"
                className="absolute top-0 mt-20 sm:mt-0 md:mt-35 lg:mt-50 w-12 sm:w-24 md:w-30 lg:w-36 xl:w-auto"
                width={208}
                height={112}
            />

            {/* Header and Text */}
            <h2 className='mt-30 sm:mt-20 md:mt-60 lg:mt-80 xl:mt-104 text-3xl sm:text-4xl md:text-5xl font-bold text-[#587432] font-["Bona_Nova_SC"] z-10'>WE ARE UVSA SOCAL!</h2>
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