// Still needs action URL for email subscription form, formatting adjustments may be needed

import React from "react";

type Props = {};

const Footer = (props: Props) => {
  return (
    <footer className="w-full h-96 bg-slate-600 flex flex-col justify-center items-center relative">
      {/* Content wrapper */}
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start w-[90%] max-w-[1200px] gap-12">
        {/* Subscribe section */}
        <div className="flex flex-col justify-start items-center gap-6">
          <div className="text-white text-2xl font-bold font-['Bona_Nova_SC'] leading-[56px] text-center">
            Subscribe for More News!
          </div>

          {/* Email form */}
          <form
            action="....."
            method="POST"
            className="w-[380px] h-12 relative bg-white rounded-3xl flex items-center"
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
              className="w-36 h-11 bg-pink-500 rounded-3xl text-white text-base font-normal font-['Bona_Nova_SC'] hover:opacity-90 mr-1"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Follow Us + Contact */}
        <div className="flex justify-start items-start gap-36">
          {/* Follow Us */}
          <div className="flex flex-col justify-start items-start gap-6">
            <div className="text-white text-2xl font-bold font-['Bona_Nova_SC'] leading-9">
              Follow Us
            </div>
            <div className="flex flex-col justify-start items-start gap-6">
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
          <div className="flex flex-col justify-start items-start gap-6">
            <div className="text-white text-2xl font-bold font-['Bona_Nova_SC'] leading-9">
              Contact
            </div>
            <div className="flex flex-col justify-start items-start gap-6">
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
