import ProfileCard from "../../../../components/ProfileCard";
import Banner from "@/components/Banner";
import RequestCard from "@/components/RequestCard";
import NoteFromCoordCard from "@/components/NoteFromCoordCard";
import { Profile } from "../../../../types/profile";

const mediaTeamProfiles: Profile[] = [
	{
		name: "MARTIN PHAM",
		position: "Photographer",
		schoolAndMajor: "Computer Science @ UCLA",
		year: "Nth yr",
		imageUrl: "/images/about/media-team/Martin Pham.jpg",
		dreamJob: "____ @ ____"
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
		name: "YVONNE TA",
		position: "Photographer",
		schoolAndMajor: "Major @ School",
		year: "Nth yr",
		imageUrl: "/images/about/media-team/Yvonne_Ta.jpg",
		dreamJob: "___ @ ___"
	},
	{
		name: "BRANDON DUONG",
		position: "Photographer",
		schoolAndMajor: "Business Accountancy @ CSULB",
		year: "3rd yr",
		imageUrl: "/images/about/media-team/Brandon Duong.jpg",
		dreamJob: "Assurance Partner @ Deloitte"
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

export default function MediaTeamPage() {
	return (
		<div className='bg-orange-50 overflow-hidden scroll-smooth pb-30'>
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
						Hello World! We&apos;re the Website Development Team. We make sure that the UVSA digital space reflects the heart of our community. From updating event pages
						to making sure everything runs smoothly behind the scenes, we create with purpose and pride. We&apos;re dedicated to helping students, alumni, and partners
						find what they need, feel welcomed, and stay engaged with all that we have to offer throughout the year! Our team immerses ourselves in culture while building
						technical skill for our career. <br /><br />
						This website was built from from scratch with a dedicated team who worked endlessly meeting with clients, brainstorming designs,
						and eventually developing it with pure code! Our team is split into 2 sub-teams: designers who create the look, and developers who make the look come to life. We&apos;ll run into
						issues here and there but we&apos;re always determined to fix those bugs. Read more about our original case study on Medium!<br /><br />
						For any inquires, fill out the IT Request form below or contact{' '}
						<a href="mailto:it@uvsa.org" className="text-pink-500">
							it@uvsa.org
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
					buttonText="Fill Out Form →"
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
						<a
							href="https://uvsa.smugmug.com/"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-block px-6 py-3 rounded-md outline outline-2 outline-pink-500 text-pink-500 font-['Bona_Nova'] font-medium text-base hover:bg-pink-500
							transition hover:bg-pink-500 hover:text-white"
						>
							Event Gallery →
						</a>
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
					schoolAndMajor="Major @ School, year"
					image="/images/about/media-team/Victor Dao.jpg"
					dreamJob="___ @ ___"
					message="Thank you so much for visiting our page! Before this year, the Website Development team was made up of
					no more than five members and lacked real coding opportunities for students. Seeing this gap, I was motivated to introduce a new
					career pathway into UVSA with a project that would allow Computer Science-focused students to lead and gain experience with. I've been
					incredibly lucky to work with such a wonderful team whose dedications have created a meaningful project that will help many others in the future!
					Each team member is driven, passionate, and is the main reason why this project was able to come together. To get in touch with any of the team members,
					please don't hesitate to contact it@uvsa.org to get connected."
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

			<div className='max-w-[1440px] mx-auto py-20 px-4'>
				{/* Row 1: 2 members */}
				<div className='flex justify-center gap-x-12 gap-y-12 mb-12'>
					{mediaTeamProfiles.slice(0, 2).map((profile, index) => (
						<ProfileCard key={index} profile={profile} />
					))}
				</div>

				{/* Row 2: 3 members */}
				<div className='flex justify-center gap-x-12 gap-y-12 mb-12'>
					{mediaTeamProfiles.slice(2, 5).map((profile, index) => (
						<ProfileCard key={index + 2} profile={profile} />
					))}
				</div>

				{/* Row 3: 2 members */}
				<div className='flex justify-center gap-x-12 gap-y-12'>
					{mediaTeamProfiles.slice(5, 7).map((profile, index) => (
						<ProfileCard key={index + 5} profile={profile} />
					))}
				</div>
			</div>

		</div>
	);
}
