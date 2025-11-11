import React from "react";
import MemberSchoolsHero from "./sections/MemberSchoolsHero";
import ActiveMembers from "./sections/ActiveMembers";
import MeetOurICCs from "./sections/MeetOurICCs";
import HowToJoin from "./sections/HowToJoin";

type Props = {};

function ConstituentSchools(props: Props) {
	return (
		<div className='bg-orange-50'>
			<MemberSchoolsHero />
			<ActiveMembers />
			<MeetOurICCs />
			<HowToJoin />
		</div>
	);
}

export default ConstituentSchools;
