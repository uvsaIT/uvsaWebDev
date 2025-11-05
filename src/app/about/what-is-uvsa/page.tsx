import Introduction from "./sections/Introduction";
import Collage from './sections/Collage';
import CoreValues from "./sections/CoreValues";
import Carousel from "./sections/Carousel";
import GetInvolved from "./sections/GetInvolved";
import LearnMore from "./sections/LearnMore";

export default function WhatIsUVSA() {
	return (
		<div className='w-full flex flex-col justify-center items-center bg-[#FFF9F3] overflow-hidden'>
			<Introduction />
			<Collage />
			<CoreValues />
			<Carousel />
			<GetInvolved />
			<LearnMore />
			{/* Image Grid
			<div className='pt-6 justify-center items-center flex flex-col text-center text-black'>
				<h1 className='pt-12 text-6xl font-bold'>What do we do?</h1>
				<div className='pt-6 grid grid-cols-2 gap-8'>
					<div className='w-lg h-80 bg-zinc-300' />
					<div className='w-lg h-80 bg-zinc-300' />
					<div className='w-lg h-80 bg-zinc-300' />
					<div className='w-lg h-80 bg-zinc-300' />
				</div>
			</div> */}
		</div>
	);
}
