import Link from "next/link";
import React from "react";

type Props = {};

const About = (props: Props) => {
	return (
		<div className='flex flex-col items-center justify-center m-6 h-screen'>
			<h1 className='mb-8 text-xl'>**temporary nav for about page</h1>
			<ul>
				{[
					"constituent-schools-and-iccs",
					"mission-bylaws",
					"teams",
					"what-is-uvsa",
				].map((name, index) => (
					<li
						key={index}
						className='cursor-pointer mb-4 text-blue-600'
					>
						<Link href={`/about/${name}`}>{name}</Link>
					</li>
				))}
			</ul>
		</div>
	);
};

export default About;
