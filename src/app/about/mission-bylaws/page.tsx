import ImageCarousel from "@/components/ImageCarousel";
import PolicyCard from "@/components/PolicyCard";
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

const MissionBylaws = (props: Props) => {
	return (
		<>
			{/* Mission Statement */}
			<div className='bg-zinc-300 flex flex-col items-center justify-center gap-10 pt-30 pb-20'>
				<h1 className='font-bold text-7xl'>Mission Statement</h1>
				<div className='w-[800px] text-lg'>
					<p>
						The Union of Vietnamese Student Associations of Southern
						California’s mission is to bring together Vietnamese
						American students and young professionals across
						Southern California to build unity, to serve the
						community, and to advocate for social justice issues
						that affect our community domestically and in Vietnam.
					</p>
					<br />
					<p>
						We are a 501(c)(3) non-profit, non-partisan,
						community-based and youth-oriented organization designed
						to provide a united voice for youth and professional
						leaders from across Southern California. UVSA was
						founded in 1982 as a means for the Vietnamese diaspora
						community to organize socially and politically.
						Committed to leadership development, cultural awareness,
						civic engagement, and community service, UVSA is
						comprised entirely of unpaid volunteers including
						students, alumni, professionals, educators, and
						community leaders.
					</p>
					<br />
					<p>
						Annual activities and programs that UVSA organize
						include
					</p>
					<ol className='list-decimal list-outside ml-8'>
						{uvsaActivites.map((act, index) => (
							<li key={index}>{act}</li>
						))}
					</ol>
				</div>
			</div>
			{/* By Laws & Policies */}
			<div className='flex flex-col items-center justify-center gap-[8rem] pt-[8rem]'>
				{/* By Laws */}
				<div className='flex flex-col items-center justify-center w-[800px] gap-8'>
					<h1 className='font-bold text-7xl'>By Laws</h1>
					<p className='text-center text-lg'>
						Founded in 1982, the Bylaws of UVSA have undergone major
						changes in the years 2000 and then again in 2016 as the
						result of significant events affecting the organization.
					</p>
					<ImageCarousel />
				</div>
				{/* Policies */}
				<div className='flex flex-col items-center justify-center gap-8'>
					<h1 className='font-bold text-7xl'>Policies</h1>
					<p className='text-center text-lg w-[750px]'>
						Lorem ipsum dolor sit amet consectetur adipiscing elit.
						Quisque faucibus ex sapien vitae pellentesque sem
						placerat. In id cursus mi pretium tellus duis convallis.
						Tempus leo eu aenean sed diam urna tempor.{" "}
					</p>
					{[1, 2, 3, 4, 5, 6, 7].map((p, index) => (
						<PolicyCard key={index} />
					))}
				</div>
			</div>
		</>
	);
};

export default MissionBylaws;
