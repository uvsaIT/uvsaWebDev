import React from "react";

type Props = {};

const ImageCarousel = (props: Props) => {
	return (
		<>
			<div className='w-[570px] h-[600px] bg-zinc-300 flex items-center justify-between'>
				<div className='w-9 h-9 bg-neutral-400 rounded-full ml-5' />
				<div className='w-9 h-9 bg-neutral-400 rounded-full mr-5' />
			</div>
			<p className='w-[550px] text-center text-lg'>
				Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
				faucibus ex sapien vitae pellentesque sem placerat. In id cursus
				mi pretium tellus duis convallis.{" "}
			</p>
		</>
	);
};

export default ImageCarousel;
