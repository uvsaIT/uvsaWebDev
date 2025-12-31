import Introduction from "./sections/Introduction";
import Collage from './sections/Collage';
import CoreValues from "./sections/CoreValues";
import Carousel from "./sections/Carousel";
import GetInvolved from "./sections/GetInvolved";
import LearnMore from "./sections/LearnMore";

export default function WhatIsUVSA() {
	return (
		<div className='w-full flex flex-col justify-center items-center bg-[#FFF9F3] font-["Bona_Nova"] overflow-hidden px-6 lg:px-0'>
			<Introduction />
			<Collage />
			<CoreValues />
			<Carousel />
			<GetInvolved />
			<LearnMore />
		</div>
	);
}
