import SchoolCard from "@/components/SchoolCard";
import { SchoolProfile } from "@/types/schoolProfile";

export default function WhatIsUVSA() {
	{
		/* Asset Placeholder */
	}
	const schoolInfo: SchoolProfile[] = [
		{
			name: "School",
			image: "",
			alt: "",
			description: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. ",
		},
		{
			name: "School",
			image: "",
			alt: "",
			description: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. ",
		},
		{
			name: "School",
			image: "",
			alt: "",
			description: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. ",
		},
	];

	return (
		<div className='w-full flex flex-col justify-center items-center bg-white overflow-hidden'>
			{/* Introduction */}
			<div className='pt-24 justify-center items-center flex flex-col text-center text-black'>
				<h1 className='text-6xl font-bold'>What is UVSA?</h1>
				<p className='pt-4 text-2xl lg:w-5xl'>
					Lorem ipsum dolor sit amet consectetur adipiscing elit.
					Quisque faucibus ex sapien vitae pellentesque sem placerat.
					In id cursus mi pretium tellus duis convallis. Tempus leo eu
					aenean sed diam urna tempor. Pulvinar vivamus fringilla
					lacus nec metus bibendum egestas. Iaculis massa nisl
					malesuada lacinia integer nunc posuere.
				</p>
			</div>

			{/* <div className="w-screen h-1 mt-6 bg-black"></div> */}

			{/* We Are & Images*/}
			<div className='pt-12 justify-center items-center flex flex-col text-center text-black'>
				<h1 className=' text-6xl font-bold'>We are UVSA Socal!</h1>
				<p className='pt-4 text-2xl lg:w-5xl'>
					Lorem ipsum dolor sit amet consectetur adipiscing elit.
					Quisque faucibus ex sapien vitae pellentesque sem placerat.
					In id cursus mi pretium tellus duis convallis. Tempus leo eu
					aenean sed diam urna tempor. Pulvinar vivamus fringilla
					lacus nec metus bibendum egestas. Iaculis massa nisl
					malesuada lacinia integer nunc posuere.
				</p>

				{/* Div box placeholders */}
				<div className='relative flex py-48 justify-center items-center'>
					<div className='w-96 h-72 translate-x-100 -translate-y-26 -rotate-6 bg-zinc-500 z-0' />
					<div className='w-142.5 h-96 absolute -translate-x-10 bg-zinc-300 z-10' />
					<div className='w-64 h-96 absolute origin-top-left translate-x-102 translate-y-30 rotate-[13deg] bg-zinc-400 z-20' />
					<div className='w-80 h-96 absolute origin-top-left -translate-x-124.5 -translate-y-1 rotate-[-10deg] bg-zinc-400 z-20' />
				</div>
			</div>

			{/* "Stats Thing" Placeholder */}
			<div className='pt-32 flex text-center'>
				{schoolInfo.map((school, index) => {
					return (
						<SchoolCard key={index} profile={school}/>
					);
				})}
			</div>

			{/* Image Grid */}
			<div className='pt-6 justify-center items-center flex flex-col text-center text-black'>
				<h1 className='pt-12 text-6xl font-bold'>What do we do?</h1>
				<div className='pt-6 grid grid-cols-2 gap-8'>
					<div className='w-lg h-80 bg-zinc-300' />
					<div className='w-lg h-80 bg-zinc-300' />
					<div className='w-lg h-80 bg-zinc-300' />
					<div className='w-lg h-80 bg-zinc-300' />
				</div>
			</div>

			{/* Involvement Section */}
			<div className='py-12 text-black'>
				<h1 className='text-6xl font-bold'>How to get involved?</h1>
			</div>
		</div>
	);
}
