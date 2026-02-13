import ProfileCard from "../../../../components/ProfileCard";
import Banner from "@/components/Banner";
import RequestCard from "@/components/RequestCard";
import NoteFromCoordCard from "@/components/NoteFromCoordCard";
import { Profile } from "../../../../types/profile";

const mediaTeamProfiles: Profile[] = [
	{
		name: "BRANDON DUONG",
		position: "Photographer",
		schoolAndMajor: "Business Accountancy @ CSULB",
		year: "3rd yr",
		imageUrl: "/images/about/media-team/Brandon Duong.jpg",
		dreamJob: "Assurance Partner @ Deloitte"
	},
	{
		name: "MARTIN PHAM",
		position: "Photographer",
		schoolAndMajor: "Computer Science @ UCLA",
		year: "Nth yr",
		imageUrl: "/images/about/media-team/Martin Pham.jpg",
		dreamJob: "___ @ ___"
	},
	{
		name: "PHIVAN NGUYEN",
		position: "Photographer",
		schoolAndMajor: "Sociology and International Relations @ UCI",
		year: "4th yr",
		imageUrl: "/images/about/media-team/Phivan Nguyen.jpg",
		dreamJob: "Wedding Planner"
	},
	{
		name: "SUNNY LE",
		position: "Photographer",
		schoolAndMajor: "Business @ CSUF",
		year: "1st yr",
		imageUrl: "/images/about/media-team/Sunny Le.jpg",
		dreamJob: "___ @ ___"
	},
	{
		name: "YVONNE TA",
		position: "Photographer",
		schoolAndMajor: "Major @ School",
		year: "Nth yr",
		imageUrl: "/images/about/media-team/Yvonne_Ta.jpg",
		dreamJob: "___ @ ___"
	},
	{
		name: "ANTHONY RODRIGUEZ",
		position: "Videographer",
		schoolAndMajor: "Film @ OCC",
		year: "2nd yr",
		imageUrl: "/images/about/media-team/Anthony Rodriguez.jpg",
		dreamJob: "Director of Photography @ The Walt Disney Company"
	},
	{
		name: "TYLER PHAM",
		position: "Hybrid",
		schoolAndMajor: "Pharmacy Science @ UCI",
		year: "3rd yr",
		imageUrl: "/images/about/media-team/Tyler Pham.jpg",
		dreamJob: "Current Job"
	},
];

const ARROW = "\u2192";

export default function MediaTeamPage() {
	return (
		<div className="bg-orange-50 overflow-hidden scroll-smooth pb-30">
			<Banner
				title="MEDIA TEAM"
			/>

			<section className="mx-auto px-4 py-20 max-w-[984px]">
				<div className="flex flex-col items-center gap-6">
					{/* Section Title */}
					<h2 className="text-center font-['Bona_Nova_SC'] text-3xl md:text-4xl font-bold text-lime-700">
						WHAT WE DO
					</h2>

					{/* Description */}
					<p className="text-center text-zinc-900 text-base md:text-xl font-normal font-['Bona_Nova'] leading-relaxed">
						Hello! We&apos;re UVSA&apos;s Media Team. You&apos;ll see us at every internal and external event, capturing moments full of energy, laughter, milestones, and the quiet
						in-between moments that define our community. We&apos;re in charge of preserving the history of the organization through photos and videos that future generations
						of leaders can look back on. We take pride in highlighting the people who make our organization thrive, and showcase the growth of UVSA year after year. Behind the
						lens, we dedicate ourselves to making sure every celebration and achievement is remembered and shared.<br /><br />
						For any inquires, fill out the Media Request form below or contact{' '}
						<a href="mailto:media@uvsa.org" className="text-pink-500">
							media@uvsa.org
						</a>{' '}
						with any questions.
					</p>
				</div>
			</section>

			{/* Request Form */}
			<div className="mx-auto px-4 pt-10 pb-20 max-w-[1000px] flex justify-center">
				<RequestCard
					title="Media Request Form"
					description="Use this if you have any social media requests."
					buttonText={`Fill Out Form ${ARROW}`}
					link="#"
					image="/images/ui/media.png"
				/>
			</div>

			{/* Event Gallery */}
			<div className="mx-auto px-4 pb-20 max-w-[1000px] flex justify-center">
				<div className="bg-white overflow-hidden p-6 w-full max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-6">
					{/* Text content */}
					<div className="flex-1 flex flex-col gap-2">
						<h2 className="text-lime-700 text-2xl md:text-3xl font-bold font-['Bona_Nova_SC']">
							Event Gallery
						</h2>
						<p className="text-black text-base md:text-xl font-normal font-['Bona_Nova']">
							View all photos from past UVSA events here! All rights credited to UVSA Media Team.
						</p>
					</div>

					{/* Button */}
					<div>
						<a href="https://uvsa.smugmug.com/" target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 rounded-md outline outline-2 outline-pink-500 text-pink-500 font-['Bona_Nova'] font-medium text-base transition hover:bg-pink-500 hover:text-white">{`Event Gallery ${ARROW}`}</a>
					</div>
				</div>
			</div>

			{/* Note from Coordinator */}
			<div className="mx-auto px-4 py-24 max-w-[1000px]">
				{/* Title */}
				<h2 className="text-center text-lime-700 text-4xl font-bold font-['Bona_Nova_SC'] mb-10">
					NOTE FROM THE COORDINATOR
				</h2>

				<NoteFromCoordCard
					name="VICTOR DAO"
					position="Media Coordinator"
					schoolAndMajor="CSUF Alum"
					image="/images/about/media-team/Victor Dao.jpg"
					dreamJob=""
					message="Being part of UVSA has been one of the most rewarding experiences of my creative journey. Through this organization, I've had the honor of working alongside some of the most talented, passionate, and inspiring individuals in the media space (within and beyond SoCal). Each shoot, project, and late-night edit session has reminds me of why I fell in love with a camera in the first place. UVSA gave me the space and support to follow my passion for creating, a safe place to experiment, grow, and believe in the impact of visual storytelling. Surrounding myself with people within this organization gave me the confidence to embrace my desired path as a creative, even if it meant straying away from the traditional university route. I'm endlessly grateful for my team for trusting me to lead them towards a successful season full of growth and unforgettable memories. To get in touch please don't hesitate to contact media@uvsa.org!"
				/>
			</div>

			<div className="flex flex-col items-center gap-[25px] pt-24">
				<div className="text-lime-700 text-4xl font-bold font-['Bona_Nova_SC']">
					TEAM MEMBERS
				</div>
				<div className="text-slate-600 text-3xl font-bold font-['Bona_Nova_SC']">
					2025-2026
				</div>
			</div>

			<div className="max-w-[1440px] mx-auto py-20 px-4">
				{/* Row 1: 2 members */}
				<div className="flex justify-center gap-x-12 gap-y-12 mb-12">
					{mediaTeamProfiles.slice(0, 2).map((profile, index) => (
						<ProfileCard key={index} profile={profile} />
					))}
				</div>

				{/* Row 2: 3 members */}
				<div className="flex justify-center gap-x-12 gap-y-12 mb-12">
					{mediaTeamProfiles.slice(2, 5).map((profile, index) => (
						<ProfileCard key={index + 2} profile={profile} />
					))}
				</div>

				{/* Row 3: 2 members */}
				<div className="flex justify-center gap-x-12 gap-y-12">
					{mediaTeamProfiles.slice(5, 7).map((profile, index) => (
						<ProfileCard key={index + 5} profile={profile} />
					))}
				</div>
			</div>

		</div>
	);
}