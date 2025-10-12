import React from "react";
import EventsDescription from "@/app/events/sections/EventsDescription";
import OurEvents from "@/app/events/sections/UpcomingEvents";
import ShowEvents from "@/app/events/sections/showevents";
import Calendar from "@/app/events/sections/Calendar";

type Props = {};

const Events = (props: Props) => {
	return (
		<>
			<div className='flex flex-col bg-white w-full'>
				<EventsDescription/>
				<ShowEvents/>
				<OurEvents/>
				<Calendar/>
			</div>
		</>
	);
};

export default Events;
