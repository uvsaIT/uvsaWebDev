import React from "react";
import Banner from "./sections/Banner";
import Description from "./sections/Description";
import Bylaws from "./sections/Bylaws";
import Policies from "./sections/Policies";
import Image from "next/image";

const MissionByLaws = () => {
	return (
		<div className='text-base sm:text-lg md:text-xl'>
			<Banner />
			<Description />

			<div className='relative'>
				<Bylaws />

				{/* Cloud Layer - Hidden on mobile */}
				<div className='relative w-full h-0 justify-between hidden sm:flex'>
					<div className='absolute left-0 top-0 -translate-y-1/2 pointer-events-none z-0'>
						<Image
							src='/images/ui/left-clouds.png'
							alt='left cloud decoration'
							width={250}
							height={250}
						/>
					</div>

					<div className='absolute right-0 top-0 -translate-y-[34%] pointer-events-none z-0'>
						<Image
							src='/images/ui/right-clouds.png'
							alt='right cloud decoration'
							width={250}
							height={250}
						/>
					</div>
				</div>

				<Policies />
			</div>
		</div>
	);
};

export default MissionByLaws;
