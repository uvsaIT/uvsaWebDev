import ProfileCard from "../../../../components/ProfileCard";
import { Profile } from "../../../../types/profile";
import Banner from "@/components/Banner";
import RequestCard from "@/components/RequestCard";
import NoteFromCoordCard from "@/components/NoteFromCoordCard";

const coordProfile: Profile = {
    name: "Emily Vu",
    position: "Public Relations Coordinator",
    schoolAndMajor: "Buisness Management @ UCR",
    year: "3rd year",
    dreamJob: "Marketing in the Beauty Industry",
    imageUrl: "/images/uvsa-logo.png",
};

const prTeamProfiles: Profile[] = [
	{
		name: "Amie Truong",
		position: "Photographer",
		schoolAndMajor: "Graphic Design @ CSULB",
		year: "4th year",
		imageUrl: "/images/about/pr-team/Amie Truong.jpg",
	},
    {
		name: "Jay Oliveros",
		position: "Videographer",
		schoolAndMajor: "Film @ OCC",
        year: "2nd year",
		imageUrl: "/images/about/pr-team/Jay Oliveros.jpg",
	},
    {
		name: "Kenneth Tran",
		position: "Photographer",
		imageUrl: "/images/uvsa-logo.png",
	},
    {
		name: "Lily Dang",
		position: "Photographer",
		schoolAndMajor: "Studio Arts/Graphic Design @ CSULB",
		imageUrl: "/images/about/pr-team/Lily Dang.jpg",
	},
    {
		name: "Ngoc Nguyen",
		position: "Videographer",
        schoolAndMajor: "Civil Engineering @ Cypress College",
        year: "1st year",
        imageUrl: "/images/about/pr-team/Ngoc Nguyen.jpg",
        dreamJob: "Content Creator for Team USA @ The Olympics",
	},
    {
		name: "Noelle Nguyen",
		position: "Photographer",
		schoolAndMajor: "Communications @ CSUF",
        year: "3rd year",
        dreamJob: "Assurance Partner @ Deloitte",
		imageUrl: "/images/about/pr-team/Noelle Nguyen.jpg",
	}
];

export default function PrTeamPage() {
	return (
		<div className='bg-[#FFF5EB] overflow-hidden scroll-smooth pb-30'>
			<Banner
      		title="PR TEAM"
    		/>

			<section className="mx-auto px-4 py-20 max-w-[984px]">
			<div className="flex flex-col items-center gap-6">
				{/* Section Title */}
				<h2 className="text-center font-['Bona_Nova_SC'] text-3xl md:text-4xl font-bold text-[#587432]">
				WHAT WE DO
				</h2>

				{/* Description */}
				<p className="text-center text-[#191919] text-base md:text-xl font-normal font-['Bona_Nova'] leading-relaxed">
				Hello! We are the PR & Communications Team. We help keep everyone informed, connected, and engaged through social media. We’re behind the posts you see on your feed, the newsletters in your inbox, and the announcements that help the community stay on the 
                same page. Our responsibility is to make sure UVSA’s voice stays clear across every platform!
                <br /><br />
				We’re always working behind the scenes to keep things running smoothly on the social media side. We design graphics, write witty captions, produce the monthly Non Song Newsletter, and help shape the messaging for campaigns, 
                partnerships, and events. We’re here to help tell UVSA’s story in a way that feels real, relevant, and true to who we are 
                as a community!
                <br /><br />
				For any inquiries, please contact{' '}
				<a href="mailto:public.relations@uvsa.org" className="text-[#D75B82]">
					public.relations@uvsa.org
				</a>{' '}
				with any questions.
				</p>

			</div>
			</section>

			{/* Note from Coordinator */}
			<div className="mx-auto px-4 py-24 max-w-[1000px]">
			{/* Title */}
			<h2 className="text-center text-[#587432] text-4xl font-bold font-['Bona_Nova_SC'] mb-16">
            COORDINATOR
            </h2>

			<ProfileCard profile={coordProfile} />

			</div>

			<div className="flex flex-col items-center gap-[25px] pt-24">
			<div className="text-[#587432] text-4xl font-bold font-['Bona_Nova_SC']">
				TEAM MEMBERS
			</div>
			<div className="text-[#364E63] text-3xl font-bold font-['Bona_Nova_SC']">
				2025-2026
			</div>
			</div>
			
			<div className='max-w-[1440px] mx-auto flex flex-wrap justify-center gap-x-12 gap-y-12 py-20 px-4'> {prTeamProfiles.map((profile, index) => ( <ProfileCard key={index} profile={profile} /> ))} </div>
		</div>
	);
}
