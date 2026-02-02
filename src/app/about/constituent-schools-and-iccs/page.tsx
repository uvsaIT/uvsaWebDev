import React from "react";
import MemberSchoolsHero from "./sections/MemberSchoolsHero";
import ActiveMembers from "./sections/ActiveMembers";
import MeetOurICCs from "./sections/MeetOurICCs";
import HowToJoin from "./sections/HowToJoin";

function ConstituentSchools() {
	return (
		<div className='bg-[#FFF9F3] overflow-x-hidden'>
			<MemberSchoolsHero />
			<ActiveMembers />
			<MeetOurICCs />
			<HowToJoin />
		</div>
	);
}

export default ConstituentSchools;
