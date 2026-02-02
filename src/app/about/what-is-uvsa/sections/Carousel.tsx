import OffScreenCarousel from "@/components/OffScreenCarousel";

function Carousel() {
    const images = [
        {
            src: '/images/about/whatisuvsa/allstaff.jpg',
            alt: '',
        },
        {
            src: '/images/about/whatisuvsa/banquet.jpg',
            alt: '',
        },
        {
            src: '/images/about/whatisuvsa/camp.jpg',
            alt: '',
        },
        {
            src: '/images/about/whatisuvsa/david.jpg',
            alt: '',
        },
    ]
    
    return(
        <div className="mt-24 md:mt-40 lg:mt-60 justify-center items-center flex flex-col text-center text-black px-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-['Bona_Nova_SC'] text-[#587432]">WHAT WE DO</h2>
            <p className="mt-6 md:mt-8 mb-8 md:mb-[35px] text-base sm:text-lg md:text-xl lg:w-[860px]">
                UVSA is in charge of hosting a variety of events and programs that celebrate our
                culture and foster leadership skills. Each initiative offers a unique way to give
                back to the community while building bonds with one another. Click through the photos
                below to find out more about what UVSA has to offer!
            </p>

            <OffScreenCarousel images={images}/>
        </div>
    )
}

export default Carousel;