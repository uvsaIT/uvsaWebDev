import React from "react";
import EventsDescription from "@/app/events/sections/EventsDescription";
import OurEvents from "@/app/events/sections/UpcomingEvents";
import ShowEvents from "@/app/events/sections/ShowEvents";
import Calendar from "@/app/events/sections/Calendar";

const Events = () => {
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
