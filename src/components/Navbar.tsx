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
import { NavItem } from "@/types/navItem";

const navItems: NavItem[] = [
  {
    title: "Support Us",
    link: "/support",
  },
  {
    title: "About",
    link: "/about",
    subItems: [
      { title: "What is UVSA", link: "/about/what-is-uvsa" },
      {
        title: "Mission Statement + By-Laws",
        link: "/about/mission-bylaws",
      },
      {
        title: "Member Schools",
        link: "/about/constituent-schools-and-iccs",
      },
      { title: "Main Staff", link: "/about/teams" },
      {
        title: "Website Development Team",
        link: "/about/teams/webdev-team",
      },
      { title: "Media Team", link: "/about/teams/media-team" },
      { title: "PR Team", link: "/about/teams/pr-team" },
    ],
  },
  {
    title: "Events",
    link: "/events",
  },
  {
    title: "Resources",
    link: "/resources",
  },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);

  return (
    <header className="flex items-center justify-between w-full h-20 sticky top-0 z-50 bg-background px-4 sm:px-6 lg:px-8">
      {/* Logo */}
      <Link href="/" className="flex items-center">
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
          <NavigationMenuList>
            {navItems.map(({ title, link, subItems }, index) => (
              <NavigationMenuItem key={index}>
                {subItems?.length ? (
                  <>
                    <NavigationMenuTrigger className="bg-transparent text-black font-bona-nova-sc text-lg sm:text-xl font-bold cursor-pointer">
                      {title}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      {subItems?.map(({ title, link }, index) => (
                        <NavigationMenuLink asChild key={index}>
                          <Link href={link}>
                            <div className="font-medium">{title}</div>
                          </Link>
                        </NavigationMenuLink>
                      ))}
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink asChild className="!bg-transparent">
                    <Link href={link}>
                      <div className="text-black font-bona-nova-sc text-lg sm:text-xl font-bold bg-transparent">
                        {title}
                      </div>
                    </Link>
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      {/* Desktop Get Involved Button */}
      <Link
        href="/get-involved"
        className="hidden lg:inline-flex w-40 h-11 px-5 py-2.5 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-pink-500 text-pink-500 hover:bg-pink-500 hover:text-background transition-colors duration-300 justify-center items-center gap-3.5 cursor-pointer text-xl"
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
          style={{ transform: mobileMenuOpen ? 'rotate(90deg)' : 'rotate(0deg)' }}
        >
          {mobileMenuOpen ? (
            <path d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu with Smooth Animations */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 right-0 bg-background border-b border-gray-200 lg:hidden shadow-lg transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] max-h-screen opacity-100 pointer-events-auto animate-[slideDown_0.3s_ease-out]">
          <nav className="flex flex-col p-4 space-y-3">
            {navItems.map(({ title, link, subItems }, index) => (
              <div
                key={index}
                className="transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] opacity-100 translate-y-0 animate-[fadeInUp_0.3s_ease-out]"
                style={{ animationDelay: `${index * 40 + 80}ms` }}
              >
                {subItems?.length ? (
                  <div>
                    <button
                      onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
                      className="w-full text-left text-black font-bona-nova-sc text-lg font-bold flex items-center justify-between hover:text-lime-700 transition-colors duration-200"
                    >
                      {title}
                      <svg
                        className={`w-4 h-4 transition-transform duration-300 ${aboutDropdownOpen ? 'rotate-180' : ''}`}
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
                    {aboutDropdownOpen && (
                      <div className="mt-2 ml-4 space-y-2 overflow-hidden">
                        {subItems.map(({ title, link }, index) => (
                          <Link
                            key={index}
                            href={link}
                            className="block text-gray-700 hover:text-pink-500 font-medium transition-all duration-250 transform hover:translate-x-0.5"
                            style={{
                              opacity: aboutDropdownOpen ? 1 : 0,
                              transform: aboutDropdownOpen ? 'translateX(0)' : 'translateX(-5px)',
                              transitionDelay: `${index * 35}ms`
                            }}
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setAboutDropdownOpen(false);
                            }}
                          >
                            {title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={link}
                    className="text-black font-bona-nova-sc text-lg font-bold block hover:text-lime-700 transition-colors duration-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {title}
                  </Link>
                )}
              </div>
            ))}
            <Link
              href="/get-involved"
              className="w-full text-center px-5 py-2.5 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-pink-500 text-pink-500 hover:bg-pink-500 hover:text-background transition-all duration-250 font-bona-nova-sc text-lg font-bold hover:scale-[1.01] active:scale-[0.99] animate-[fadeInUp_0.3s_ease-out]"
              style={{ animationDelay: `${navItems.length * 40 + 120}ms` }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Involved
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
