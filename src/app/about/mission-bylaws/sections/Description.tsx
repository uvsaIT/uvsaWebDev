import Image from "next/image";
import React from "react";

const uvsaActivites = [
	"Organizing the Tet Festival to celebrate the Vietnamese Lunar New Year",
	"Providing grants to other non-profit organizations servicing the Southern California region",
	"Coordinating the VAHSA and UVSA Leadership Camps to provide access to leadership development for high school and college students",
	"Participating in the Black April Commemoration in remembrance of the Fall of Saigon",
	"Hosting inter-collegiate events such as UVSA Gala, Winter Formal, College Fair, Beach Day and Bonfire, and Friendship Games",
	"UVSA also participates, co-hosts, or sponsors a number of charitable events such as humanitarian relief concerts, charity dinners, International Human Rights Night, candle light vigils for religious freedom in Vietnam, and more.",
];

type Props = {};

const Description = (props: Props) => {
	return (
		<section className='w-full flex items-center justify-center text-[24px]'>
			<div className='relative w-[75%] max-w-[1260px] py-[6rem] m-[3rem] flex flex-col items-center justify-center'>
				<Image
					src='/images/ui/corner-tl.png'
					width={200}
					height={200}
					alt='Corner decorator top left'
					className='absolute top-0 left-0'
				/>
				<p className='text-center max-w-[984px]'>
					The{" "}
					<span className='font-bold'>
						Union of Vietnamese Student Associations
					</span>{" "}
					(UVSA) is a 501(c)(3) non-profit, non-partisan,
					community-based and youth-oriented organization designed to
					provide a united voice for youth and professional leaders
					from across Southern California. UVSA was founded in 1982 as
					a means for the Vietnamese diaspora community to organize
					socially and politically. Committed to leadership
					development, cultural awareness, civic engagement, and
					community service, UVSA is comprised entirely of unpaid
					volunteers including students, alumni, professionals,
					educators, and community leaders.
				</p>
				<br />
				<div className='max-w-[984px]'>
					<p>
						Annual activities and programs that UVSA organize
						include:
					</p>
					<ol className='list-decimal list-outside ml-10'>
						{uvsaActivites.map((act, index) => (
							<li key={index}>{act}</li>
						))}
					</ol>
				</div>
				<Image
					src='/images/ui/corner-br.png'
					width={180}
					height={180}
					alt='Corner decorator bottom right'
					className='absolute bottom-0 right-0'
				/>
			</div>
		</section>
	);
};

export default Description;
