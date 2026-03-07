/*
This component can be used for the request section on the web dev, media, and pr team pages. 
*/


import React from "react";

interface RequestCardProps {
  title?: string;
  description?: string;
  buttonText?: string;
  link?: string;
  image?: string;
}

const RequestCard: React.FC<RequestCardProps> = ({
  title,
  description,
  buttonText,
  link,
  image,

}) => {
  return (
      <div className="bg-[#FFFFFF] overflow-hidden p-6 w-full max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-6">
  
      {/* Computer Image */}
      {image && (
        <div className="hidden md:block w-20 h-20 relative">
          <img
            src={image}
            alt="Computer"
            className="w-full h-full object-contain"
          />
        </div>
      )}

      {/* Text content */}
      <div className="flex-1 flex flex-col gap-2">
        <h2 className="text-[#587432] text-2xl md:text-3xl font-bold font-['Bona_Nova_SC']">
          {title}
        </h2>
        <p className="text-[#000000] text-base md:text-xl font-normal font-['Bona_Nova']">
          {description}
        </p>
      </div>

      {/* Button */}
      <div>
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded-md outline outline-2 outline-[#D75B82] text-[#D75B82] font-['Bona_Nova'] font-medium text-base hover:bg-[#D75B82] 
            transition hover:bg-[#D75B82] hover:text-white"
          >
            {buttonText}
          </a>
        ) : (
          <button className="inline-block px-6 py-3 rounded-md outline outline-2 outline-[#D75B82] text-[#D75B82] font-['Bona_Nova'] font-medium text-base hover:bg-[#D75B82] 
          transition hover:bg-[#D75B82] hover:text-white">
            {buttonText}
          </button>
        )}
      </div>
    </div>

  );
   
};

export default RequestCard;