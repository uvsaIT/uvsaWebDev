import ImageCollage from "@/components/ImageCollage";
import Image from "next/image";

function Collage() {
    return(
        <div className='relative lg:w-full justify-center items-center flex flex-col text-center text-black'>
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
            <h2 className='mt-104 text-3xl lg:text-5xl font-bold text-[#587432] font-["Bona_Nova_SC"]'>WE ARE UVSA SOCAL!</h2>
            <p className='mt-8 text-md lg:text-xl lg:w-[883px]'>
                Committed to leadership development, cultural awareness, civic engagement, and 
                community service, UVSA is comprised entirely of unpaid volunteers including 
                students, alumni, professionals, educators, and community leaders.
            </p>
            <p className='mt-8 text-md lg:text-xl lg:w-[883px]'>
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