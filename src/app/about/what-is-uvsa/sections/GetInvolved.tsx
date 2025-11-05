
function GetInvolved() {
    return(
        <div className='py-48 text-black flex flex-col justify-center items-center text-center'>
            <h1 className='text-5xl font-bold'>HOW TO GET INVOLVED</h1>
            <h2 className='pt-8 text-2xl lg:w-5xl'>
                There are countless opportunities to get involved with UVSA throughout the year! 
                Whether you’re a student looking to immerse yourself in Vietnamese culture or a 
                community member looking for ways to support us, we welcome everyone to take part 
                in making an impact. 
            </h2>
            <div className="flex pt-8 min-w-screen">
                <div className="w-[50%] h-128 bg-gradient-to-b from-white to-amber-500/75" />
                <div className="w-[50%] h-128 bg-gradient-to-b from-amber-500/75 to-white" />
            </div>
        </div>
    )
}

export default GetInvolved;