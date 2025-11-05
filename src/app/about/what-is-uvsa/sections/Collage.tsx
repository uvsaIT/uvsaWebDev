function Collage() {
    return(
        <div className='pt-40 justify-center items-center flex flex-col text-center text-black'>
            <h2 className=' text-5xl font-bold'>WE ARE UVSA SOCAL!</h2>
            <p className='pt-8 text-2xl lg:w-5xl'>
                Committed to leadership development, cultural awareness, civic engagement, and 
                community service, UVSA is comprised entirely of unpaid volunteers including 
                students, alumni, professionals, educators, and community leaders.
            </p>
            <p className='pt-8 text-2xl lg:w-5xl'>
                Through collaborative programming, mentorship, and cultural initiatives, we proudly 
                serve 13 Vietnamese Student Associations across Southern California, empowering campus 
                leaders and strengthening inter-school connections. Beyond the students, we extend our 
                reach into the community fostering unity, amplifying Vietnamese-American voices, and 
                creating spaces where our culture can thrive.
            </p>

            {/* Div box placeholders */}
            <div className='relative flex py-48 justify-center items-center'>
                <div className='w-96 h-72 translate-x-100 -translate-y-26 -rotate-6 bg-zinc-500 z-0' />
                <div className='w-142.5 h-96 absolute -translate-x-10 bg-zinc-300 z-10' />
                <div className='w-64 h-96 absolute origin-top-left translate-x-102 translate-y-30 rotate-[13deg] bg-zinc-400 z-20' />
                <div className='w-80 h-96 absolute origin-top-left -translate-x-124.5 -translate-y-1 rotate-[-10deg] bg-zinc-400 z-20' />
            </div>
        </div>
    )
}

export default Collage;