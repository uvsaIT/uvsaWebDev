import React from "react";
import EventsDescription from "@/app/events/sections/EventsDescription";
import OurEvents from "@/app/events/sections/upcomingevents/UpcomingEvents";
import ShowEvents from "@/app/events/sections/ShowEvents";
import Calendar from "@/app/events/sections/Calendar";
import ShowPastEvents from "@/app/events/sections/pastevents/ShowPastEvents";

type Props = {};

const Events = (props: Props) => {
	return (
		<>
			<div className='flex flex-col bg-orange-50 w-full'>
				<EventsDescription/>
				<ShowEvents/>
				<OurEvents/>
				<Calendar/>
				<ShowPastEvents/>
			</div>
		</>
	);
};

export default Events;
