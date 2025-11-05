function Introduction() {
    return(
        <div className='relative py-52 justify-center items-center flex flex-col text-center text-black'>
            <h1 className='text-8xl font-bold'>WHAT IS UVSA?</h1>
            <p className='pt-8 text-2xl lg:w-3xl'>
                We are a 501(c)(3) non-profit, non-partisan, community-based and youth-oriented 
                organization designed to provide a united voice for youth and professional leaders 
                from across Southern California. UVSA was founded in 1982 as a means for the 
                Vietnamese diaspora community to organize socially and politically. Committed to 
                leadership development, cultural awareness, civic engagement, and community service,
                UVSA is comprised entirely of unpaid volunteers including students, alumni, 
                professionals, educators, and community leaders.
            </p>
            <img className='absolute -translate-x-96 -translate-y-48' src='/whatisuvsa/cornerupperleft.svg' alt='top left corner design' />
            <img className='absolute translate-x-96 translate-y-52' src='/whatisuvsa/cornerbottomright.svg' alt='bottom right corner design' />
        </div>
    )
}

export default Introduction;