import ProfileCard from '../../../components/ProfileCard';
import { Profile } from '../../../types/profile';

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
  }
];

export default function WebDevTeamPage() {
return (
    <div className="bg-white overflow-hidden">
      {/* Top Section */}
      <div className="w-full bg-zinc-300 h-[727px] flex flex-col justify-center items-center text-center">
        <h1 className="text-black text-6xl font-bold font-['Inter'] mb-6">
          Website Development Team
        </h1>
        <p className="w-[1026px] text-2xl font-normal font-['Inter'] text-black">
          Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor.
        </p>
      </div>

      {/* Profiles Grid */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-16 my-20 px-4">
        {webDevProfiles.map((profile, index) => (
          <ProfileCard key={index} profile={profile} />
        ))}
      </div>

      {/* IT Request Form */}
      <div className="w-[1240px] mx-auto bg-zinc-300 h-52 relative mb-24">
        <h2 className="absolute top-12 left-20 text-4xl font-bold font-['Inter']">IT Request Form</h2>
        <p className="absolute top-28 left-20 w-[1044px] text-2xl font-normal font-['Inter']">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <div className="absolute top-20 right-20 w-12 h-12 bg-zinc-400 rounded-full"></div>
      </div>
    </div>
  );
}