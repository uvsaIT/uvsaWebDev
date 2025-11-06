import React from "react";

type Props = {};

const Banner = (props: Props) => {
	return (
		<section className='h-[428px] flex flex-col items-center justify-center text-center bg-[#F19516E5]'>
			<h1 className='font-bold text-[96px] text-[#9C0400]'>
				MISSION STATEMENT
			</h1>
			<p className='max-w-[1240px] font-[400] text-[24px]'>
				The Union of Vietnamese Student Associations of Southern
				California’s mission is to bring together Vietnamese American
				students and young professionals across Southern California to
				build unity, to serve the community, and to advocate for social
				justice issues that affect our community domestically and in
				Vietnam.
			</p>
		</section>
	);
};

export default Banner;
