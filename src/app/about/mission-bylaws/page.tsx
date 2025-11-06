import React from "react";
import Banner from "./sections/Banner";
import Description from "./sections/Description";
import Bylaws from "./sections/Bylaws";
import Policies from "./sections/Policies";

type Props = {};

const MissionByLaws = (props: Props) => {
	return (
		<>
			<Banner />
			<Description />
			<Bylaws />
			<Policies />
		</>
	);
};

export default MissionByLaws;
