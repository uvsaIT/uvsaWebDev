import ProfileCard from "../../../../components/ProfileCard";
import { Profile } from "../../../../types/profile";
import Banner from "@/components/Banner";
import RequestCard from "@/components/RequestCard";
import NoteFromCoordCard from "@/components/NoteFromCoordCard";

const webDevProfiles: Profile[] = [
	{
		name: "JAMES NGUYEN",
		position: "Advisor",
		schoolAndMajor: "Cognitive Science @ USC",
		year: "2025 Alum",
		imageUrl: "/images/uvsa-logo.png",
	},
	{
		name: "DAGNY PARAYAO",
		position: "Designer",
		schoolAndMajor: "Computer Science @ UCLA",
		year: "2025 Alum",
		imageUrl: "/images/uvsa-logo.png",
	},
	{
		name: "DIANA LEE",
		position: "Designer",
		schoolAndMajor: "Statistics and Data Science @ UCSB",
		year: "4th year",
		imageUrl: "/images/uvsa-logo.png",
	},
	{
		name: "JASMINE TRINH",
		position: "Designer",
		schoolAndMajor: "Computer Science @ UCR",
		year: "3rd year",
		imageUrl: "/images/about/webdev-team/JasmineTrinh.jpg",
		dreamJob: "UI/UX Designer"
	},
	{
		name: "KAILEE KAOCHAROEN",
		position: "Designer + Developer",
		schoolAndMajor: "Computer Science @ UCI",
		year: "3rd year",
		imageUrl: "/images/about/webdev-team/KaileeKaocharoen.jpg",
		dreamJob: "Product Management @ Pinterest"
	},
	{
		name: "AMY NGUYEN",
		position: "Developer",
		schoolAndMajor: "Management Information Systems @ CSUSM",
		year: "4th year",
		imageUrl: "/images/about/webdev-team/AmyNguyen.jpg",
	},
	{
		name: "BRANDON TRAN",
		position: "Developer",
		schoolAndMajor: "Computer Science @ UCI",
		year: "3rd year",
		imageUrl: "/images/uvsa-logo.png",
	},
	{
		name: "CARSON DAVIS",
		position: "Developer",
		schoolAndMajor: "Software Engineering @ UCI",
		year: "4th year",
		imageUrl: "/images/about/webdev-team/CarsonDavis.jpg",
		dreamJob: "Software Engineer @ Google"
	},
	{
		name: "DYLAN DO",
		position: "Developer",
		schoolAndMajor: "Molecular Science & SWE @ UC Berkeley",
		year: "Alum",
		imageUrl: "/images/about/webdev-team/DylanDo.jpg",
		dreamJob: "Data Scientist/ML Engineer in the Entertainment Industry"
	},
	{
		name: "JASON NGUYEN",
		position: "Developer",
		schoolAndMajor: "Computer Science @ UCI",
		year: "2nd year",
		imageUrl: "/images/about/webdev-team/JasonNguyen.jpg",
		dreamJob: "Software Engineer @ Google"
	},
	{
		name: "MATTHEW NGUYEN",
		position: "Developer",
		schoolAndMajor: "Computer Science @ UCI",
		year: "3rd year",
		imageUrl: "/images/about/webdev-team/MatthewNguyen.jpg",
	},
	{
		name: "NHAN NGUYEN",
		position: "Developer",
		schoolAndMajor: "Computer Science @ CSULB",
		year: "3rd year",
		imageUrl: "/images/about/webdev-team/NhanNguyen.jpg",
		dreamJob: "Data Scientist"
	},
	{
		name: "Rachael Le",
		position: "Developer",
		schoolAndMajor: "Computer Science @ UCI",
		year: "4th year",
		imageUrl: "/images/about/webdev-team/RachaelLe.jpg",
		dreamJob: "Software Developer",
		imagePosition: "50% 60%"
	},
	{
		name: "TRI VU",
		position: "Developer",
		schoolAndMajor: "Computer Science @ Chapman",
		year: "2nd year",
		imageUrl: "/images/uvsa-logo.png",
		dreamJob: "AI Engineer @ NVIDIA"
	},
];

export default function WebDevTeamPage() {
	return (
		<div className='bg-[#FFF5EB] overflow-hidden scroll-smooth pb-30'>
			<Banner
      		title="WEBSITE DEVELOPMENT TEAM"
    		/>

			<section className="mx-auto px-4 py-20 max-w-[984px]">
			<div className="flex flex-col items-center gap-6">
				{/* Section Title */}
				<h2 className="text-center font-['Bona_Nova_SC'] text-3xl md:text-4xl font-bold text-[#587432]">
				WHAT WE DO
				</h2>

				{/* Description */}
				<p className="text-center text-[#191919] text-base md:text-xl font-normal font-['Bona_Nova'] leading-relaxed">
				Hello World! We’re the Website Development Team. We make sure that the UVSA digital space reflects the heart of our community. From updating event pages
				to making sure everything runs smoothly behind the scenes, we create with purpose and pride. We’re dedicated to helping students, alumni, and partners
				find what they need, feel welcomed, and stay engaged with all that we have to offer throughout the year! Our team immerses ourselves in culture while building
				technical skill for our career. <br /><br />
				This website was built from scratch with a dedicated team who worked endlessly meeting with clients, brainstorming designs,
				and eventually developing it with pure code! Our team is split into 2 sub-teams: designers who create the look, and developers who make the look come to life. We’ll run into
				issues here and there but we’re always determined to fix those bugs. Read more about our original case study on Medium!<br /><br />
				For any inquiries, fill out the IT Request form below or contact{' '}
				<a href="mailto:it@uvsa.org" className="text-[#D75B82]">
					it@uvsa.org
				</a>{' '}
				with any questions.
				</p>

			</div>
			</section>

			{/* Request Form */}
			<div className="mx-auto px-4 pt-10 pb-20 max-w-[1000px] flex justify-center">
			 <RequestCard
				title="IT Request Form"
				description="Use this if you have any requests for the System Admin."
				buttonText="Fill Out Form →"
				link="https://docs.google.com/forms/d/e/1FAIpQLSdtXHefgbJ2tsHtn8yIrhFNk2wOUdCc2FH-u2wbWK0ZdsE3PQ/viewform"
				image="/images/ui/ComputerLogo.png"
			/>
			</div>

			{/* Note from Coordinator */}
			<div className="mx-auto px-4 py-24 max-w-[1000px]">
			{/* Title */}
			<h2 className="text-center text-[#587432] text-4xl font-bold font-['Bona_Nova_SC'] mb-10">
				NOTE FROM THE COORDINATOR
			</h2>

			<NoteFromCoordCard
				name="JOCELYN PHAN"
				position="IT/Web Development Coordinator"
				schoolAndMajor="Informatics @ UCI, 2025 Alum"
				image="/images/about/coordinators/Jocelyn.jpg"
				imagePosition="50% 25%"
				dreamJob="Digital Designer @ The Walt Disney Company"
				message="Thank you so much for visiting our page! Before this year, the Website Development team was made up of 
				no more than five members and lacked real coding opportunities for students. Seeing this gap, I was motivated to introduce a new 
				career pathway into UVSA with a project that would allow Computer Science-focused students to lead and gain experience with. I’ve been 
				incredibly lucky to work with such a wonderful team whose dedications have created a meaningful project that will help many others in the future! 
				Each team member is driven, passionate, and is the main reason why this project was able to come together. To get in touch with any of the team members, 
				please don’t hesitate to contact it@uvsa.org to get connected."
			/>
			</div>

			<div className="flex flex-col items-center gap-[25px] pt-24">
			<div className="text-[#587432] text-4xl font-bold font-['Bona_Nova_SC']">
				TEAM MEMBERS
			</div>
			<div className="text-[#364E63] text-3xl font-bold font-['Bona_Nova_SC']">
				2025-2026
			</div>
			</div>
			
			<div className='max-w-[1440px] mx-auto flex flex-wrap justify-center gap-x-12 gap-y-12 py-20 px-4'>
				{webDevProfiles.map((profile, index) => (
					<ProfileCard key={index} profile={profile} />
				))}
			</div>

		</div>
	);
}
