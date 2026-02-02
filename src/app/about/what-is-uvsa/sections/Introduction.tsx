function Introduction() {
	return (
		<div className='relative mt-24 md:mt-40 lg:mt-52 justify-center items-center flex flex-col text-center text-black px-4'>
			<h1 className='text-4xl sm:text-6xl lg:text-8xl text-[#9C0400] font-bold font-["Bona_Nova_SC"]'>
				WHAT IS UVSA?
			</h1>
			<p className='mt-6 text-base sm:text-lg md:text-xl lg:w-[808px]'>
				{" "}
				<span className='font-bold'>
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
				className='absolute -translate-x-98 -translate-y-45 hidden md:block'
				src='/images/ui/corner-tl.png'
				alt='top left corner design'
			/>
			<img
				className='absolute translate-x-99 translate-y-53 hidden md:block'
				src='/images/ui/corner-br.png'
				alt='bottom right corner design'
			/>
		</div>
	);
}

export default Introduction;
