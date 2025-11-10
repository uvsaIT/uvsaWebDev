function Introduction() {
    return(
        <div className='relative pt-52 justify-center items-center flex flex-col text-center text-black'>
            <h1 className='text-8xl text-red-800 font-bold font-["Bona_Nova_SC"]'>WHAT IS UVSA?</h1>
            <p className='pt-8 text-2xl lg:w-3xl font-["Bona_Nova"]'>
                The <span className="font-bold">Union of Vietnamese Student Associations</span> (UVSA) is a 
                501(c)(3) non-profit, non-partisan, community-based and youth-oriented organization designed 
                to provide a united voice for youth and professional leaders from across Southern California.
                UVSA was founded in 1982 as a means for the Vietnamese diaspora community to organize socially 
                and politically. Committed to leadership development, cultural awareness, civic engagement, and 
                community service, UVSA is comprised entirely of unpaid volunteers including students, alumni, 
                professionals, educators, and community leaders.
            </p>
            <img className='absolute -translate-x-96 -translate-y-48' src='/images/ui/corner-tl.png' alt='top left corner design' />
            <img className='absolute translate-x-90 translate-y-54' src='/images/ui/corner-br.png' alt='bottom right corner design' />
        </div>
    )
}

export default Introduction;