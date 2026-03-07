"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import React from "react";
const PdfViewer = dynamic(() => import("@/components/PdfViewer"), {
	ssr: false,
});

const Bylaws = () => {
	return (
		<section className='flex flex-col lg:flex-row items-start lg:items-center mx-4 md:mx-[3rem] lg:mx-[7rem] gap-4 mb-8 lg:mb-[11rem]'>
			<div className='flex-1 flex flex-col items-center justify-center text-center px-4'>
				<h1 className='font-bona-nova-sc font-bold text-4xl sm:text-6xl md:text-7xl lg:text-[96px] text-[#9C0400]'>
					BYLAWS
				</h1>
				<p className='max-w-[540px] text-center mb-6 md:mb-[3rem] text-base sm:text-lg md:text-xl'>
					Founded in 1982, the Bylaws of UVSA have undergone major
					changes in the years 2000 and then again in 2016 as the
					result of significant event affecting the organization.
				</p>
				<Image
					src='/images/ui/flower.png'
					width={80}
					height={80}
					alt='Pink flower'
				/>
				<a
					className='text-base sm:text-lg md:text-[20px] text-[#D75B82] mb-4 hover:underline cursor-pointer inline-block'
					href='/pdfs/Bylaws of UVSA.pdf'
					target='_blank'
				>
					Printable Version (Current - 2025)
				</a>
				<a
					className='text-base sm:text-lg md:text-[20px] text-[#D75B82] mb-4 hover:underline cursor-pointer inline-block'
					href='https://docs.google.com/document/d/1AB6u2afsVavpYHhFYAcnRgNVjlUJfur5PJVDh10lxbo/edit?tab=t.0'
					target='_blank'
				>
					Original ByLaws (1982)
				</a>
				<a
					className='text-base sm:text-lg md:text-[20px] text-[#D75B82] mb-4 hover:underline cursor-pointer inline-block'
					href='https://docs.google.com/document/d/1-caBf_fnT2PdcBML8Ig-gnlNy3bZpsMG4j-d56rnu60/edit?tab=t.0'
					target='_blank'
				>
					Updated ByLaws (2000)
				</a>
			</div>
			<div className='flex-1 flex items-center justify-center w-full px-4'>
				<PdfViewer />
			</div>
		</section>
	);
};

export default Bylaws;
