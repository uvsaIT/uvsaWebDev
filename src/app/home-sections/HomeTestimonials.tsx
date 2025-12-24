import React from "react";

const Card = ({ title, description }: { title: string; description: string }) => {
  return (
    <div className="w-[772px] mx-auto px-10 py-7 bg-stone-50 rounded-tl-[50px] rounded-tr-[1px] rounded-bl-[1px] rounded-br-[50px] shadow-[0px_0px_4px_4px_rgba(241,149,22,0.25)] outline outline-2 outline-offset-[-2px] outline-amber-500 flex flex-col justify-start items-start gap-3 overflow-hidden">
      
      {/* Title */}
      <div className="text-slate-600 text-3xl font-bold font-['Bona_Nova_SC']">
        {title}
      </div>
      
      {/* Description */}
      <div className="text-black text-xl font-normal font-['Bona_Nova']">
        {description}
      </div>
    </div>
  );
};

const HomeTestimonials = () => {
  return (
    <div className="mt-16 flex flex-col gap-6">
        <div className="text-center justify-start text-lime-700 text-4xl font-bold font-['Bona_Nova_SC']">TESTIMONIALS</div>
      <Card
        title="Post Title"
        description="Post Description: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. "
      />
      <Card
        title="Post Title"
        description="Post Description: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. "
      />
      <Card
        title="Post Title"
        description="Post Description: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. "
      />
    </div>
  );
};

export default HomeTestimonials;