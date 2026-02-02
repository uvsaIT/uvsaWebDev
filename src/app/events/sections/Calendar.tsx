import React from "react";

function Calendar() {
    return (
        <div className="flex flex-col items-center justify-center mt-48 px-4">
            <div className="w-full max-w-4xl aspect-video">
                <iframe 
                    src="https://calendar.google.com/calendar/embed?src=events%40uvsa.org&ctz=America%2FLos_Angeles" 
                    style={{ border: 0 }} 
                    width="100%" 
                    height="100%"
                ></iframe>
            </div>
        </div>
  );
};

export default Calendar;
