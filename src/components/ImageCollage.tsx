import Image from "next/image";

const ImageCollage = () => {
    return (
        <div className='relative flex my-10 md:my-32 lg:my-50 justify-center items-center h-[300px] sm:h-[350px] md:h-[500px] lg:h-[600px] w-full'>
            {/* Top Left - david.jpg */}
            <div className='w-[95px] sm:w-[110px] md:w-71 h-[130px] sm:h-[150px] md:h-96 absolute -translate-x-[130px] sm:-translate-x-[85%] md:-translate-x-114 -translate-y-[45px] sm:-translate-y-12 md:-translate-y-20 rotate-[-10deg] overflow-hidden z-10'>
                <Image
                    className="object-cover select-none"
                    src='/images/about/whatisuvsa/david.jpg'
                    alt=''
                    fill
                    sizes="284px"
                />
            </div>

            {/* Top Right - camp.jpg */}
            <div className='w-[120px] sm:w-[120px] md:w-89 h-[85px] sm:h-[90px] md:h-71 absolute translate-x-[125px] sm:translate-x-[80%] md:translate-x-106 -translate-y-[45px] sm:-translate-y-15 md:-translate-y-36 -rotate-6 overflow-hidden z-10'>
                <Image
                    className="object-cover select-none"
                    src="/images/about/whatisuvsa/camp.jpg"
                    alt=""
                    fill
                    sizes="360px"
                />
            </div>

            {/* Center */}
            <div className='w-[200px] sm:w-[220px] md:w-157 h-[145px] sm:h-[160px] md:h-113 absolute z-20'>
                <Image
                    src='/images/about/whatisuvsa/allstaff.jpg'
                    alt=''
                    fill
                    className="object-cover"
                />
            </div>

            {/* Bottom Left - banquet.jpg */}
            <div className="w-[105px] sm:w-[120px] md:w-89 h-[80px] sm:h-[90px] md:h-71 absolute rotate-[-2.28deg] -translate-x-[130px] sm:-translate-x-[85%] md:-translate-x-110 translate-y-[55px] sm:translate-y-30 md:translate-y-55 overflow-hidden z-10">
                <Image
                    className="object-cover select-none"
                    src='/images/about/whatisuvsa/banquet.jpg'
                    alt=''
                    fill
                    sizes="360px"
                />
            </div>

            {/* Bottom Right - friendship.jpg */}
            <div className='w-[95px] sm:w-[90px] md:w-67 h-[120px] sm:h-[130px] md:h-92 absolute translate-x-[130px] sm:translate-x-[85%] md:translate-x-117 translate-y-[50px] sm:translate-y-15 md:translate-y-32 rotate-[13deg] overflow-hidden z-10'>
                <Image
                    className="object-cover"
                    src="/images/about/whatisuvsa/friendship.jpg"
                    alt=""
                    fill
                    sizes="270px"
                />
            </div>
        </div>
    )
}

export default ImageCollage;