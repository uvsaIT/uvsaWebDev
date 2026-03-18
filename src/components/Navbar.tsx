"use client";

import Link from "next/link";
import { useState } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import Image from "next/image";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [teamsOpen, setTeamsOpen] = useState(false);

  const closeAllMenus = () => {
    setMobileMenuOpen(false);
    setAboutOpen(false);
    setTeamsOpen(false);
  };

  return (
    <header className="flex items-center justify-between w-full h-20 sticky top-0 z-50 bg-background px-4 sm:px-6 lg:px-8">
      {/* Logo */}
      <Link 
        href="/" 
        className="flex items-center"
        onClick={closeAllMenus}
      >
        <Image
          src="/uvsa-logo.png"
          alt="UVSA logo"
          width={130}
          height={70}
          className="w-[100px] sm:w-[130px] h-auto"
        />
      </Link>

      {/* Desktop Nav Items */}
      <div className="hidden lg:flex items-center flex-1 justify-center">
        <NavigationMenu viewport={false}>
          <NavigationMenuList className="gap-2">
            {/* Support Us */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild className="!bg-transparent">
                <Link href="https://www.paypal.com/donate/?hosted_button_id=DWK7DMBHYDM3U">
                  <div className="text-black font-bona-nova-sc text-lg xl:text-xl font-bold px-3 py-2 hover:text-[#587432] transition-colors">
                    Support Us
                  </div>
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* About Dropdown */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent text-black font-bona-nova-sc text-lg xl:text-xl font-bold">
                About
              </NavigationMenuTrigger>
              <NavigationMenuContent className="!w-[480px] p-6">
                <div className="grid grid-cols-2 gap-6">
                  {/* Left Column - Main Pages */}
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Learn About Us</p>
                    <NavigationMenuLink asChild>
                      <Link href="/about/what-is-uvsa" className="block p-2 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="font-semibold text-gray-900">What is UVSA</div>
                        <p className="text-sm text-gray-500">Our story and purpose</p>
                      </Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link href="/about/mission-bylaws" className="block p-2 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="font-semibold text-gray-900">Mission & By-Laws</div>
                        <p className="text-sm text-gray-500">Our guidelines and policies</p>
                      </Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link href="/about/constituent-schools-and-iccs" className="block p-2 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="font-semibold text-gray-900">Member Schools</div>
                        <p className="text-sm text-gray-500">Our partner organizations</p>
                      </Link>
                    </NavigationMenuLink>
                  </div>
                  
                  {/* Right Column - Teams */}
                  <div className="space-y-1 border-l border-gray-100 pl-6">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Our Teams</p>
                    <NavigationMenuLink asChild>
                      <Link href="/about/teams" className="block p-2 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="font-semibold text-gray-900">Main Staff</div>
                        <p className="text-sm text-gray-500">Executive board & coordinators</p>
                      </Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link href="/about/teams/webdev-team" className="block p-2 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="font-semibold text-gray-900">Web Dev Team</div>
                        <p className="text-sm text-gray-500">Building our digital presence</p>
                      </Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link href="/about/teams/media-team" className="block p-2 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="font-semibold text-gray-900">Media Team</div>
                        <p className="text-sm text-gray-500">Photos, videos & content</p>
                      </Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link href="/about/teams/pr-team" className="block p-2 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="font-semibold text-gray-900">PR Team</div>
                        <p className="text-sm text-gray-500">Outreach & communications</p>
                      </Link>
                    </NavigationMenuLink>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Events */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild className="!bg-transparent">
                <Link href="/events">
                  <div className="text-black font-bona-nova-sc text-lg xl:text-xl font-bold px-3 py-2 hover:text-[#587432] transition-colors">
                    Events
                  </div>
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* Resources */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild className="!bg-transparent">
                <Link href="/resources">
                  <div className="text-black font-bona-nova-sc text-lg xl:text-xl font-bold px-3 py-2 hover:text-[#587432] transition-colors">
                    Resources
                  </div>
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      {/* Desktop Get Involved Button */}
      <Link
        href="https://docs.google.com/forms/d/e/1FAIpQLSdJ1y62K444EIlluM_vuLRqi3Ttnvg-UhX3qjNBiinU09fEIQ/viewform"
        className="hidden lg:inline-flex w-40 h-11 px-5 py-2.5 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-[#D75B82] text-[#D75B82] hover:bg-[#D75B82] hover:text-background transition-colors duration-300 justify-center items-center cursor-pointer text-xl"
      >
        Get Involved
      </Link>

      {/* Mobile Menu Button */}
      <button
        className="lg:hidden p-2 hover:bg-gray-100 rounded-md transition-colors duration-200"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
      >
        <svg
          className="w-6 h-6 transition-transform duration-300"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {mobileMenuOpen ? (
            <path d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 right-0 bg-background border-b border-gray-200 lg:hidden shadow-lg max-h-[85vh] overflow-y-auto">
          <nav className="flex flex-col py-2">
            {/* Support Us */}
            <Link
              href="https://www.paypal.com/donate/?hosted_button_id=DWK7DMBHYDM3U"
              className="px-6 py-4 text-black font-bona-nova-sc text-lg font-bold hover:bg-gray-50 transition-colors"
              onClick={closeAllMenus}
            >
              Support Us
            </Link>

            {/* About Section */}
            <div className="border-t border-gray-100">
              <button
                onClick={() => setAboutOpen(!aboutOpen)}
                className="w-full px-6 py-4 text-left text-black font-bona-nova-sc text-lg font-bold flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                About
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${aboutOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {aboutOpen && (
                <div className="bg-gray-50/50">
                  {/* About Links */}
                  <Link
                    href="/about/what-is-uvsa"
                    className="block px-8 py-3 text-gray-700 hover:text-[#D75B82] hover:bg-gray-100 transition-colors"
                    onClick={closeAllMenus}
                  >
                    What is UVSA
                  </Link>
                  <Link
                    href="/about/mission-bylaws"
                    className="block px-8 py-3 text-gray-700 hover:text-[#D75B82] hover:bg-gray-100 transition-colors"
                    onClick={closeAllMenus}
                  >
                    Mission & By-Laws
                  </Link>
                  <Link
                    href="/about/constituent-schools-and-iccs"
                    className="block px-8 py-3 text-gray-700 hover:text-[#D75B82] hover:bg-gray-100 transition-colors"
                    onClick={closeAllMenus}
                  >
                    Member Schools
                  </Link>

                  {/* Teams Subsection */}
                  <button
                    onClick={() => setTeamsOpen(!teamsOpen)}
                    className="w-full px-8 py-3 text-left text-gray-700 flex items-center justify-between hover:bg-gray-100 transition-colors"
                  >
                    <span className="font-medium">Our Teams</span>
                    <svg
                      className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${teamsOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {teamsOpen && (
                    <div className="bg-white/50">
                      <Link
                        href="/about/teams"
                        className="block px-10 py-2.5 text-gray-600 text-sm hover:text-[#D75B82] hover:bg-gray-100 transition-colors"
                        onClick={closeAllMenus}
                      >
                        Main Staff
                      </Link>
                      <Link
                        href="/about/teams/webdev-team"
                        className="block px-10 py-2.5 text-gray-600 text-sm hover:text-[#D75B82] hover:bg-gray-100 transition-colors"
                        onClick={closeAllMenus}
                      >
                        Web Dev Team
                      </Link>
                      <Link
                        href="/about/teams/media-team"
                        className="block px-10 py-2.5 text-gray-600 text-sm hover:text-[#D75B82] hover:bg-gray-100 transition-colors"
                        onClick={closeAllMenus}
                      >
                        Media Team
                      </Link>
                      <Link
                        href="/about/teams/pr-team"
                        className="block px-10 py-2.5 text-gray-600 text-sm hover:text-[#D75B82] hover:bg-gray-100 transition-colors"
                        onClick={closeAllMenus}
                      >
                        PR Team
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Events */}
            <Link
              href="/events"
              className="px-6 py-4 text-black font-bona-nova-sc text-lg font-bold border-t border-gray-100 hover:bg-gray-50 transition-colors"
              onClick={closeAllMenus}
            >
              Events
            </Link>

            {/* Resources */}
            <Link
              href="/resources"
              className="px-6 py-4 text-black font-bona-nova-sc text-lg font-bold border-t border-gray-100 hover:bg-gray-50 transition-colors"
              onClick={closeAllMenus}
            >
              Resources
            </Link>

            {/* Get Involved Button */}
            <div className="px-6 py-4 border-t border-gray-100">
              <Link
                href="https://docs.google.com/forms/d/e/1FAIpQLSdJ1y62K444EIlluM_vuLRqi3Ttnvg-UhX3qjNBiinU09fEIQ/viewform"
                className="block w-full text-center px-5 py-3 rounded-lg bg-[#D75B82] text-white font-bona-nova-sc text-lg font-bold hover:bg-pink-600 transition-colors"
                onClick={closeAllMenus}
              >
                Get Involved
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
