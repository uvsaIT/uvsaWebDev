"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import React from "react";
const PdfViewer = dynamic(() => import("@/components/PdfViewer"), {
	ssr: false,
});

const Bylaws = () => {
	return (
		<section className='flex items-start mx-[7rem] gap-2 mb-[11rem]'>
			<div className='flex-1 flex flex-col items-center justify-center'>
				<h1 className='font-bona-nova-sc font-bold text-[96px] text-[#9C0400]'>
					BYLAWS
				</h1>
				<p className='max-w-[540px] text-center mb-[3rem]'>
					Founded in 1982, the Bylaws of UVSA have undergone major
					changes in the years 2000 and then again in 2016 as the
					result of significant event affecting the organization.
				</p>
				<Image
					src='/images/ui/flower.png'
					width={100}
					height={100}
					alt='Pink flower'
				/>
				<a
					className='text-[20px] text-[#D75B82] mb-4 hover:underline cursor-pointer'
					href='/pdfs/Bylaws of UVSA.pdf'
					target='_blank'
				>
					Printable Version (Current - 2025)
				</a>
				<a
					className='text-[20px] text-[#D75B82] mb-4 hover:underline cursor-pointer'
					href='https://docs.google.com/document/d/1AB6u2afsVavpYHhFYAcnRgNVjlUJfur5PJVDh10lxbo/edit?tab=t.0'
					target='_blank'
				>
					Original ByLaws (1982)
				</a>
				<a
					className='text-[20px] text-[#D75B82] mb-4 hover:underline cursor-pointer'
					href='https://docs.google.com/document/d/1-caBf_fnT2PdcBML8Ig-gnlNy3bZpsMG4j-d56rnu60/edit?tab=t.0'
					target='_blank'
				>
					Updated ByLaws (2000)
				</a>
			</div>
			<div className='flex-1 flex items-center justify-center'>
				<PdfViewer />
			</div>
		</section>
	);
};

export default Bylaws;
