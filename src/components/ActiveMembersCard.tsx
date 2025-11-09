'use client';

import React, { useState, useEffect } from 'react'

type Props = {
  logo?: string;
  schoolName?: string;
  description?: string;
  buttonText?: string;
  photoDirectory?: string;
  photos?: string[];
}

const ActiveMembersCard = ({ 
  logo,
  schoolName = 'SCHOOL NAME',
  description = 'description here description here description here description here description here description here ',
  buttonText = 'Read More',
  photoDirectory = '',
  photos = []
}: Props) => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(-1);
  const [isHovering, setIsHovering] = useState(false);
  const [filteredPhotos, setFilteredPhotos] = useState<string[]>([]);
  const [hasFinished, setHasFinished] = useState(false);

  // Filter out the logo from photos array and add logo at the end
  useEffect(() => {
    if (photos.length > 0 && logo) {
      const filtered = photos.filter(photo => photo !== logo);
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

  return (
    <div className='w-full max-w-[396px] h-[466px] bg-white relative overflow-hidden'>
      <div 
        className='h-full p-8 pb-20'
        style={{
          scrollbarWidth: 'thin',
        }}
      >
        {/* Logo/Image Container with hover carousel */}
        <div 
          className="w-full h-72 relative overflow-hidden mb-3 cursor-pointer bg-white"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Logo - shown when currentPhotoIndex is -1 */}
          {logo && (
            <img 
              src={logo} 
              alt={schoolName}
              className="absolute inset-0 w-full h-full object-contain"
              style={{
                opacity: currentPhotoIndex === -1 ? 1 : 0,
                transition: 'opacity 1000ms ease-in-out',
                pointerEvents: currentPhotoIndex === -1 ? 'auto' : 'none'
              }}
            />
          )}
          
          {/* Carousel photos */}
          {filteredPhotos.length > 0 && filteredPhotos.map((photo, index) => (
            <img 
              key={index}
              src={photo} 
              alt={`${schoolName} photo ${index + 1}`}
              className="absolute inset-0 w-full h-full object-contain"
              style={{
                opacity: currentPhotoIndex === index ? 1 : 0,
                transition: 'opacity 1000ms ease-in-out',
                pointerEvents: currentPhotoIndex === index ? 'auto' : 'none'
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
        <p className="w-full text-left text-zinc-900 text-sm font-normal font-['Bona_Nova'] leading-relaxed mb-8 break-words whitespace-normal">
          {description}
        </p>
      </div>
      
      {/* Gradient overlay at bottom of card */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-[30%] pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, white)'
        }}
      />
      <div 
        className="absolute bottom-0 left-0 right-0 h-[5%] bg-white"
      />
      
      {/* Read More Button - Absolute positioned at bottom */}
      <button className="absolute bottom-2 left-4 text-pink-500 text-lg font-normal font-['Bona_Nova'] hover:underline transition-all z-10">
        {buttonText}
      </button>
    </div>
  )
}

export default ActiveMembersCard