import React from "react";
import Banner from "./sections/Banner";
import Description from "./sections/Description";
import Bylaws from "./sections/Bylaws";
import Policies from "./sections/Policies";
import Image from "next/image";

const MissionByLaws = () => {
	return (
		<div className='text-[24px]'>
			<Banner />
			<Description />
			<div className='relative'>
				<div className='absolute left-0 top-[41%] transform -translate-y-1/2'>
					<Image
						src='/images/ui/left-clouds.png'
						alt='left cloud decoration'
						width={330}
						height={330}
					/>
				</div>
				<div className='absolute right-0 top-[44%] transform -translate-y-1/2'>
					<Image
						src='/images/ui/right-clouds.png'
						alt='right cloud decoration'
						width={300}
						height={300}
					/>
				</div>
				<Bylaws />
				<Policies />
			</div>
		</div>
	);
};

export default MissionByLaws;
