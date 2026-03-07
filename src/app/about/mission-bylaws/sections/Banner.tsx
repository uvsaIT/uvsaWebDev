import React from "react";

const Banner = () => {
	return (
		<section className='min-h-[350px] md:min-h-[428px] flex flex-col items-center justify-center text-center bg-[#F19516E5] py-12 md:py-16 px-4'>
			<h1 className='font-bona-nova-sc font-bold text-4xl sm:text-6xl md:text-7xl lg:text-[96px] text-[#9C0400]'>
				MISSION STATEMENT
			</h1>
			<p className='max-w-[1240px] font-[400] text-base sm:text-lg md:text-xl mt-6'>
				The{" "}
				<span className='font-bold'>
					Union of Vietnamese Student Associations
				</span>{" "}
				of Southern California's mission is to bring together Vietnamese American
				students and young professionals across Southern California to
				build unity, to serve the community, and to advocate for social
				justice issues that affect our community domestically and in
				Vietnam.
			</p>
		</section>
	);
};

export default Banner;
