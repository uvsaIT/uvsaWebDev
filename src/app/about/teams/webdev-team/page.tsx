import ProfileCard from "../../../../components/ProfileCard";
import { Profile } from "../../../../types/profile";
import Banner from "@/components/Banner";
import RequestCard from "@/components/RequestCard";
import NoteFromCoordCard from "@/components/NoteFromCoordCard";

const webDevProfiles: Profile[] = [
	{
		name: "Test",
		position: "Developer",
		contact: "test@example.com",
		imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
	},
	{
		name: "Test 2",
		position: "Designer",
		contact: "test2@example.com",
		imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
	},
	{
		name: "Test 3",
		position: "Designer",
		contact: "test3@example.com",
		imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
	},
	{
		name: "Test 4",
		position: "Developer",
		contact: "test4@example.com",
		imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
	},
	{
		name: "Test",
		position: "Developer",
		contact: "test@example.com",
		imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
	},
	{
		name: "Test 2",
		position: "Designer",
		contact: "test2@example.com",
		imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
	},
	{
		name: "Test 3",
		position: "Designer",
		contact: "test3@example.com",
		imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
	},
	{
		name: "Test 4",
		position: "Developer",
		contact: "test4@example.com",
		imageUrl: "https://i.imgur.com/Ieu0l33.jpeg",
	},
];

export default function WebDevTeamPage() {
	return (
		<div className='bg-orange-50 overflow-hidden'>
			<Banner
      		title="WEBSITE DEVELOPMENT TEAM"
    		/>

			<section className="mx-auto px-4 py-20 max-w-[984px]">
			<div className="flex flex-col items-center gap-6">
				{/* Section Title */}
				<h2 className="text-center font-['Bona_Nova_SC'] text-3xl md:text-4xl font-bold text-lime-700">
				WHAT WE DO
				</h2>

				{/* Description */}
				<p className="text-center text-zinc-900 text-base md:text-xl font-normal font-['Bona_Nova'] leading-relaxed">
				Hello World! We’re the Website Development Team. We make sure that the UVSA digital space reflects the heart of our community. From updating event pages
				to making sure everything runs smoothly behind the scenes, we create with purpose and pride. We’re dedicated to helping students, alumni, and partners
				find what they need, feel welcomed, and stay engaged with all that we have to offer throughout the year! Our team immerses ourselves in culture while building
				technical skill for our career. <br/><br/>
				This website was built from scratch with a dedicated team who worked endlessly meeting with clients, brainstorming designs,
				and eventually developing it with pure code! Our team is split into 2 sub-teams: designers who create the look, and developers who make the look come to life. We’ll run into
				issues here and there but we’re always determined to fix those bugs. Read more about our original case study on Medium!<br/><br/>
				For any inquiries, fill out the IT Request form below or contact it@uvsa.org with any questions.
				</p>

			</div>
			</section>

			{/* Request Form */}
			<div className="mx-auto px-4 py-20 max-w-[1000px]">
			 <RequestCard
				title="IT Request Form"
				description="Use this if you have any requests for the System Admin."
				buttonText="Fill Out Form -->"
				link="https://docs.google.com/forms/u/0/?tgif=d"
				image="/images/ui/ComputerLogo.png"
			/>
			</div>

			{/* Note from Coordinator */}
			<div className="mx-auto px-4 py-20 max-w-[1000px]">
			{/* Title */}
			<h2 className="text-center text-lime-700 text-4xl font-bold font-['Bona_Nova_SC'] mb-10">
				NOTE FROM THE COORDINATOR
			</h2>

			<NoteFromCoordCard
				name="JOCELYN PHAN"
				position="IT/Web Development Coordinator"
				schoolAndMajor="Informatics @ UCI, 2025 Alum"
				image="/images/about/coordinators/Jocelyn.jpg"
				dreamJob="Digital Designer @ The Walt Disney Company"
				message="Thank you so much for visiting our page! Before this year, the Website Development team was made up of no more than five members and lacked real coding opportunities for students. Seeing this gap, I was motivated to introduce a new career pathway into UVSA with a project that would allow Computer Science-focused students to lead and gain experience with. I’ve been incredibly lucky to work with such a wonderful team whose dedications have created a meaningful project that will help many others in the future! Each team member is driven, passionate, and is the main reason why this project was able to come together. To get in touch with any of the team members, please don’t hesitate to contact it@uvsa.org to get connected."
			/>
			</div>
			

			{/* Profiles Grid */}
			<div className='max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-16 py-20 px-4'>
				{webDevProfiles.map((profile, index) => (
					<ProfileCard key={index} profile={profile} />
				))}
			</div>

		</div>
	);
}
