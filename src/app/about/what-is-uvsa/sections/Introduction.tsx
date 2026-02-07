function Introduction() {
	return (
		<section className='w-full flex items-center justify-center mt-24 md:mt-40 lg:mt-52 px-4'>
			<div className='relative w-full max-w-[900px] py-10 md:py-16 px-6 md:px-12 mx-auto'>
				<img
					className='absolute top-0 -left-4 md:-left-6 w-16 md:w-24 z-0 pointer-events-none'
					src='/images/ui/corner-tl.png'
					alt='top left corner design'
				/>
				<h1 className='text-center text-4xl sm:text-6xl lg:text-8xl text-[#9C0400] font-bold font-["Bona_Nova_SC"]'>
					WHAT IS UVSA?
				</h1>
				<p className='mt-6 md:mt-8 text-center text-base sm:text-lg md:text-xl leading-relaxed'>
					The <span className='font-bold'>
						Union of Vietnamese Student Associations
					</span>{" "}
					(UVSA) is a 501(c)(3) non-profit, non-partisan, community-based
					and youth-oriented organization designed to provide a united
					voice for youth and professional leaders from across Southern
					California. UVSA was founded in 1982 as a means for the
					Vietnamese diaspora community to organize socially and
					politically. Committed to leadership development, cultural
					awareness, civic engagement, and community service, UVSA is
					comprised entirely of unpaid volunteers including students,
					alumni, professionals, educators, and community leaders.
				</p>
				<img
					className='absolute bottom-0 -right-4 md:-right-6 w-16 md:w-24 z-0 pointer-events-none'
					src='/images/ui/corner-br.png'
					alt='bottom right corner design'
				/>
			</div>
		</section>
	);
}

export default Introduction;
