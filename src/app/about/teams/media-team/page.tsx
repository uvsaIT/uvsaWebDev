import ProfileCard from "../../../../components/ProfileCard";
import { Profile } from "../../../../types/profile";
import Banner from "@/components/Banner";
import RequestCard from "@/components/RequestCard";
import NoteFromCoordCard from "@/components/NoteFromCoordCard";

const mediaTeamProfiles: Profile[] = [
	{
		name: "Brandon Duong",
		position: "Photographer",
		schoolAndMajor: "Business Accountancy @ CSULB",
		year: "3rd year",
		imageUrl: "/images/about/media-team/Brandon Duong.jpg",
	},
    {
		name: "Martin Pham",
		position: "Photographer",
		schoolAndMajor: "Computer Science @ UCLA",
		imageUrl: "/images/uvsa-logo.png",
	},
    {
		name: "PhiVan Nguyen",
		position: "Photographer",
		schoolAndMajor: "Sociology and International Relations @ UCI",
        year: "4th year",
		imageUrl: "/images/about/media-team/Phivan Nguyen.jpg",
        dreamJob: "Wedding Planner"
	},
    {
		name: "Sunny Le",
		position: "Photographer",
		schoolAndMajor: "Buisness @ CSUF",
        year: "1st year",
		imageUrl: "/images/about/media-team/Sunny Le.jpg",
	},
    {
		name: "Yvonne Ta",
		position: "Photographer",
        imageUrl: "/images/uvsa-logo.png",
	},
    {
		name: "Anthony Rodriguez",
		position: "Videographer",
		schoolAndMajor: "Film @ OCC",
        year: "2nd year",
        dreamJob: "Director of Photography @ The Walt Disney Company",
		imageUrl: "/images/about/media-team/Anthony Rodriguez.jpg",
	},
    {
		name: "Tyler Pham",
		position: "Hybrid",
		schoolAndMajor: "Pharmacy Science @ UCI",
        year: "3rd year",
        dreamJob: "Current Job",
		imageUrl: "/images/about/media-team/Tyler Pham.jpg",
	}
];

export default function MediaTeamPage() {
	return (
		<div className='bg-[#FFF5EB] overflow-hidden scroll-smooth pb-30'>
			<Banner
      		title="MEDIA TEAM"
    		/>

			<section className="mx-auto px-4 py-20 max-w-[984px]">
			<div className="flex flex-col items-center gap-6">
				{/* Section Title */}
				<h2 className="text-center font-['Bona_Nova_SC'] text-3xl md:text-4xl font-bold text-[#587432]">
				WHAT WE DO
				</h2>

				{/* Description */}
				<p className="text-center text-[#191919] text-base md:text-xl font-normal font-['Bona_Nova'] leading-relaxed">
				Hello! We’re UVSA’s Media Team. You’ll see us at every internal and external event, capturing moments full of energy, laughter, milestones, and the quiet in-between moments that define our community. 
                We’re in charge of preserving the history of the organization through photos and videos that future generations of leaders can look back on. We take pride in highlighting the people who make our organization 
                thrive, and showcase the growth of UVSA year after year. Behind the lens, we dedicate ourselves to making sure every celebration and achievement is remembered and shared.  <br /><br />
				For any inquires, fill out the Media Request form below or contact media@uvsa.org with any questions.{' '}
				<a href="mailto:media@uvsa.org" className="text-[#D75B82]">
					media@uvsa.org
				</a>{' '}
				with any questions.
				</p>

			</div>
			</section>

			<div className="mx-auto px-4 py-10 max-w-[1000px] flex flex-col items-center gap-6">
            <RequestCard
                title="Media Request Form"
                description="Use this if you have any social media requests."
                buttonText="Fill Out Form →"
                link="https://docs.google.com/forms/d/e/1FAIpQLSe95wsSTe8xi1nLStX9PK5TF_wGJcE4idbK63U7JZICg91gYA/viewform"
                image="/images/ui/picture_icon.png"
            />
            <RequestCard
                title="Event Gallery"
                description="View all photos from past UVSA events here! All rights credited to UVSA Media Team."
                buttonText="View Gallery →"
                link="https://uvsa.smugmug.com/"
            />
            </div>


			{/* Note from Coordinator */}
			<div className="mx-auto px-4 py-24 max-w-[1000px]">
			{/* Title */}
			<h2 className="text-center text-[#587432] text-4xl font-bold font-['Bona_Nova_SC'] mb-10">
				NOTE FROM THE COORDINATOR
			</h2>

			<NoteFromCoordCard
				name="VICTOR DAO"
				position="Media Coordinator"
				schoolAndMajor="CSUF Alum"
				image="/images/about/media-team/Victor Dao.jpg"
				imagePosition="50% 25%"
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
			
			<div className='max-w-[1440px] mx-auto flex flex-wrap justify-center gap-x-12 gap-y-12 py-20 px-4'> {mediaTeamProfiles.map((profile, index) => ( <ProfileCard key={index} profile={profile} /> ))} </div>
		</div>
	);
}
