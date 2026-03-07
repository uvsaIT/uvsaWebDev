"use client";

import React, { useState, useEffect, useRef } from "react";

type Props = {
  logo?: string;
  schoolName?: string;
  description?: string;
  buttonText?: string;
  photoDirectory?: string;
  photos?: string[];
  majorEvents?: string[];
  contact?: {
    instagram?: string;
    facebook?: string;
    website?: string;
    email?: string;
  };
};

const ActiveMembersCard = ({
  logo,
  schoolName = "SCHOOL NAME",
  description = "description here description here description here description here description here description here ",
  buttonText = "Read More",
  photoDirectory = "",
  photos = [],
  majorEvents = [],
  contact,
}: Props) => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(-1);
  const [isHovering, setIsHovering] = useState(false);
  const [filteredPhotos, setFilteredPhotos] = useState<string[]>([]);
  const [hasFinished, setHasFinished] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  // Filter out the logo from photos array and add logo at the end
  useEffect(() => {
    if (photos.length > 0 && logo) {
      const filtered = photos.filter((photo) => photo !== logo);
      setFilteredPhotos([...filtered, logo]);
    }
  }, [photos, logo]);

  // Preload images to prevent loading hiccups
  useEffect(() => {
    filteredPhotos.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    if (logo) {
      const img = new Image();
      img.src = logo;
    }
  }, [filteredPhotos, logo]);

  // Measure content height
  useEffect(() => {
    if (contentRef.current) {
      // Use requestAnimationFrame to ensure DOM is fully rendered
      requestAnimationFrame(() => {
        if (contentRef.current) {
          setContentHeight(contentRef.current.scrollHeight);
        }
      });
    }
  }, [description, schoolName, majorEvents, contact, isExpanded]);

  // Start transition immediately on hover
  useEffect(() => {
    if (isHovering && filteredPhotos.length > 0 && !hasFinished) {
      setCurrentPhotoIndex(0);

      const interval = setInterval(() => {
        setCurrentPhotoIndex((prev) => {
          const next = prev + 1;
          if (next >= filteredPhotos.length - 1) {
            setHasFinished(true);
            return filteredPhotos.length - 1;
          }
          return next;
        });
      }, 1500);

      return () => clearInterval(interval);
    } else if (!isHovering) {
      setCurrentPhotoIndex(-1);
      setHasFinished(false);
    }
  }, [isHovering, filteredPhotos.length, hasFinished]);

  const handleCardClick = (e: React.MouseEvent) => {
    // Prevent toggling when clicking on links or inside links
    const target = e.target as HTMLElement;
    const isLink = target.tagName === "A" || target.closest("a");
    if (isLink) {
      return;
    }
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="w-full max-w-[396px] bg-white relative">
      {/* Fixed height container when collapsed */}
      <div
        className="relative overflow-hidden transition-all duration-500 ease-in-out cursor-pointer"
        style={{
          height: isExpanded ? `${contentHeight + 80}px` : "466px",
        }}
        onClick={handleCardClick}
      >
        <div
          ref={contentRef}
          className="pl-8 pr-8 pb-8"
          style={{
            scrollbarWidth: "thin",
          }}
        >
          {/* Logo/Image Container with hover carousel */}
          <div
            className="w-full h-72 relative overflow-hidden mb-3 bg-white"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            {/* Logo - shown when currentPhotoIndex is -1 */}
            {logo && (
              <img
                src={logo}
                alt={schoolName}
                className="absolute inset-0 w-full h-full object-contain pt-4"
                style={{
                  opacity: currentPhotoIndex === -1 ? 1 : 0,
                  transition: "opacity 1000ms ease-in-out",
                  pointerEvents: currentPhotoIndex === -1 ? "auto" : "none",
                }}
              />
            )}

            {/* Carousel photos */}
            {filteredPhotos.length > 0 &&
              filteredPhotos.map((photo, index) => (
                <img
                  key={index}
                  src={photo}
                  alt={`${schoolName} photo ${index + 1}`}
                  className="absolute inset-0 w-full h-full object-contain"
                  style={{
                    opacity: currentPhotoIndex === index ? 1 : 0,
                    transition: "opacity 1000ms ease-in-out",
                    pointerEvents:
                      currentPhotoIndex === index ? "auto" : "none",
                  }}
                />
              ))}

            {/* Placeholder if no images */}
            {!logo && filteredPhotos.length === 0 && (
              <div className="absolute inset-0 w-full h-full bg-gray-300 flex items-center justify-center">
                <span className="text-gray-500">Image</span>
              </div>
            )}
          </div>

          {/* School Name */}
          <h3 className='text-[#364E63] text-xl font-bold font-["Bona_Nova_SC"] text-left uppercase mb-2 leading-tight'>
            {schoolName}
          </h3>

          {/* Description */}
          <p className="w-full text-left text-[#191919] text-[18px] font-normal font-['Bona_Nova'] leading-relaxed mb-4 break-words whitespace-normal">
            {description}
          </p>

          {/* Major Events Section */}
          {majorEvents && majorEvents.length > 0 && (
            <div className="mb-4">
              <h4 className="text-[#191919] text-base font-bold font-['Bona_Nova'] mb-2">
                Major Events
              </h4>
              <ul className="list-none">
                {majorEvents.map((event, index) => (
                  <li
                    key={index}
                    className="text-[#191919] text-md font-normal font-['Bona_Nova'] mb-1"
                  >
                    • {event}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Contact Section */}
          {contact && (
            <div className="mb-4 p-4 -m-2" onClick={(e) => e.stopPropagation()}>
              <h4 className="text-[#191919] text-base font-bold font-['Bona_Nova'] mb-2">
                Contact
              </h4>
              <ul className="list-none">
                {contact.instagram && (
                  <li className="text-md font-normal font-['Bona_Nova'] mb-1 py-0.5">
                    •{" "}
                    <a
                      href={contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#D75B82] underline"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Instagram
                    </a>
                  </li>
                )}
                {contact.facebook && (
                  <li className="text-md font-normal font-['Bona_Nova'] mb-1 py-0.5">
                    •{" "}
                    <a
                      href={contact.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#D75B82] underline"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Facebook
                    </a>
                  </li>
                )}
                {contact.website && (
                  <li className="text-md font-normal font-['Bona_Nova'] mb-1 py-0.5">
                    •{" "}
                    <a
                      href={contact.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#D75B82] underline"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Website
                    </a>
                  </li>
                )}
                {contact.email && (
                  <li className="text-md font-normal font-['Bona_Nova'] mb-1 py-0.5">
                    •{" "}
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-[#D75B82] underline"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Email
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Gradient overlay at bottom of card */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[30%] pointer-events-none transition-opacity duration-500"
          style={{
            background: "linear-gradient(to bottom, transparent, white)",
            opacity: isExpanded ? 0 : 1,
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-[10%] bg-white transition-opacity duration-500"
          style={{
            opacity: isExpanded ? 0 : 1,
          }}
        />

        {/* Read More/Read Less Button - Absolute positioned at bottom */}
        <div className="absolute bottom-2 left-4 text-[#D75B82] text-lg font-normal font-['Bona_Nova'] pointer-events-none">
          {isExpanded ? "Read Less" : buttonText}
        </div>
      </div>
    </div>
  );
};

export default ActiveMembersCard;
