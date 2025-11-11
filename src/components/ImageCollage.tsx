import Image from "next/image";

const ImageCollage = () => {
    return (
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
                    className="object-none object-center select-none scale-127 translate-x-9"
                    src='/images/about/whatisuvsa/banquet.jpg' 
                    alt=''
                    fill
                    sizes="360px"
                /> 
            </div>
        </div>
    )
}

export default ImageCollage;