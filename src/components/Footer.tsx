// Still needs action URL for email subscription form, formatting adjustments may be needed

import React from "react";

const Footer = () => {
  return (
    <footer className="w-full min-h-[500px] md:h-96 bg-[#364E63] flex flex-col justify-center items-center relative py-8 px-4">
      {/* Content wrapper */}
      <div className="flex flex-col md:flex-row justify-between items-start w-full max-w-[1200px] gap-8 md:gap-4">
        {/* Subscribe section */}
        <div className="flex flex-col justify-start items-center md:items-start gap-6 w-full md:w-auto">
          <div className="text-white text-2xl font-bold font-['Bona_Nova_SC'] leading-[56px] text-center md:text-left">
            Subscribe for More News!
          </div>

          {/* Email form */}
          <form
            action="....."
            method="POST"
            className="w-full max-w-[380px] h-12 relative bg-white rounded-3xl flex items-center"
          >
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              className="flex-1 px-4 text-gray-700 text-base font-normal font-['Bona_Nova'] bg-transparent outline-none placeholder:text-neutral-300"
            />
            <button
              type="submit"
              className="w-24 sm:w-36 h-11 bg-[#D75B82] rounded-3xl text-white text-sm sm:text-base font-normal font-['Bona_Nova_SC'] hover:opacity-90 mr-1"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Follow Us + Contact */}
        <div className="flex flex-col sm:flex-row justify-start items-start gap-8 sm:gap-12 md:gap-36 w-full md:w-auto">
          {/* Follow Us */}
          <div className="flex flex-col justify-start items-start gap-6 w-full sm:w-auto">
            <div className="text-white text-2xl font-bold font-['Bona_Nova_SC'] leading-9">
              Follow Us
            </div>
            <div className="flex flex-col justify-start items-start gap-4 sm:gap-6">
              <a
                href="https://instagram.com/uvsasocal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:underline"
              >
                Instagram
              </a>
              <a
                href="https://facebook.com/uvsasocal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:underline"
              >
                Facebook
              </a>
              <a
                href="https://youtube.com/@uvsasocal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:underline"
              >
                YouTube
              </a>
              <a
                href="https://linktr.ee/uvsasocal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:underline"
              >
                LinkTree
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col justify-start items-start gap-6 w-full sm:w-auto">
            <div className="text-white text-2xl font-bold font-['Bona_Nova_SC'] leading-9">
              Contact
            </div>
            <div className="flex flex-col justify-start items-start gap-4 sm:gap-6">
              <div className="text-neutral-50 text-base font-normal font-['Bona_Nova_SC'] leading-normal tracking-tight">
                12831 Western Ave,
                <br />
                Garden Grove, CA 92841
              </div>
              <a href="tel:+17143886291" className="text-white hover:underline">
                (714) 388-6291
              </a>
              <a
                href="mailto:contact@uvsa.org"
                className="text-white hover:underline"
              >
                contact@uvsa.org
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="absolute bottom-4 text-orange-50 text-xs font-normal font-['Bona_Nova_SC'] text-center">
        © 2025 UVSA SoCal
      </div>
    </footer>
  );
};

export default Footer;
