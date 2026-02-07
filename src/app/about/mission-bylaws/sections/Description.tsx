import Image from "next/image";
import React from "react";

const uvsaActivites = [
	"Organizing the Tet Festival to celebrate the Vietnamese Lunar New Year",
	"Providing grants to other non-profit organizations servicing the Southern California region",
	"Coordinating the VAHSA and UVSA Leadership Camps to provide access to leadership development for high school and college students",
	"Participating in the Black April Commemoration in remembrance of the Fall of Saigon",
	"Hosting inter-collegiate events such as UVSA Gala, Winter Formal, College Fair, Beach Day and Bonfire, and Friendship Games",
	"UVSA also participates, co-hosts, or sponsors a number of charitable events such as humanitarian relief concerts, charity dinners, International Human Rights Night, candle light vigils for religious freedom in Vietnam, and more.",
];

const Description = () => {
	return (
		<section className='w-full flex items-center justify-center mt-16 md:mt-24 lg:mt-32 mb-16 md:mb-24 lg:mb-32 px-4'>
			<div className='relative w-full max-w-[984px] py-10 md:py-16 px-6 md:px-12 mx-auto'>
				<Image
					src='/images/ui/corner-tl.png'
					width={150}
					height={150}
					alt='Corner decorator top left'
					className='absolute top-0 -left-4 md:-left-6 w-16 md:w-24 z-0 pointer-events-none'
				/>
				<p className='text-center max-w-[900px] mx-auto text-base sm:text-lg md:text-xl mb-6'>
					The{" "}
					<span className='font-bold'>
						Union of Vietnamese Student Associations
					</span>{" "}
					(UVSA) is a 501(c)(3) non-profit, non-partisan,
					community-based and youth-oriented organization designed to
					provide a united voice for youth and professional leaders
					from across Southern California.{" "}
					UVSA was founded in 1982 as a means for the Vietnamese diaspora community to organize
					socially and politically. Committed to leadership
					development, cultural awareness, civic engagement, and
					community service, UVSA is comprised entirely of unpaid
					volunteers including students, alumni, professionals,
					educators, and community leaders.
				</p>
				<div className='max-w-[900px] mx-auto'>
					<p className='text-center mb-3'>
						Annual activities and programs that UVSA organize
						include:
					</p>
					<ol className='list-decimal list-outside ml-6 md:ml-12 text-left space-y-2 inline-block'>
						{uvsaActivites.map((act, index) => (
							<li key={index} className='mb-2'>{act}</li>
						))}
					</ol>
				</div>
				<Image
					src='/images/ui/corner-br.png'
					width={150}
					height={150}
					alt='Corner decorator bottom right'
					className='absolute bottom-0 -right-4 md:-right-6 w-16 md:w-24 z-0 pointer-events-none'
				/>
			</div>
		</section>
	);
};

export default Description;
