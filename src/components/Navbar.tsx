import Link from "next/link";
import React from "react";
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuIndicator,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
	NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
import Image from "next/image";
import { NavItem } from "@/types/navItem";
import { Button } from "./ui/button";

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

<<<<<<< HEAD
const Navbar = (props: Props) => {
  return (
    <nav className="w-full h-12 bg-zinc-400 flex justify-between sticky top-0 z-50">
      <div className="flex items-center justify-center gap-16 p-3">
        <div className="w-20 h-8 bg-zinc-500" />
        <Link
          href="/support"
          className="text-black text-2xl font-normal font-['Inter'] cursor-pointer"
        >
          Support Us
        </Link>
        <Link
          href="/about"
          className="text-black text-2xl font-normal font-['Inter'] cursor-pointer"
        >
          About
        </Link>
        <Link
          href="/events"
          className="text-black text-2xl font-normal font-['Inter'] cursor-pointer"
        >
          Events
        </Link>
        <Link
          href="/resources"
          className="text-black text-2xl font-normal font-['Inter'] cursor-pointer"
        >
          Resources
        </Link>
        <Link
          href="/tet-fest"
          className="text-black text-2xl font-normal font-['Inter'] cursor-pointer"
        >
          Tet Fest
        </Link>
      </div>
      <div className="flex items-center justify-center px-5 py-3">
        <div className="text-black text-2xl font-normal font-['Inter']">
          Search
        </div>
      </div>
    </nav>
  );
=======
const Navbar = () => {
	return (
		<header className='flex items-center justify-between w-full h-20 sticky top-0 z-50 bg-background'>
			{/* Logo */}
			<Link href='/' className='flex items-center ml-[100px]'>
				<Image
					src='/uvsa-logo.png'
					alt='UVSA logo'
					width={130}
					height={70}
				/>
			</Link>

			{/* Nav Items */}
			<NavigationMenu viewport={false}>
				<NavigationMenuList>
					{navItems.map(({ title, link, subItems }, index) => (
						<NavigationMenuItem key={index}>
							{subItems?.length ? (
								<>
									<NavigationMenuTrigger className='bg-transparent text-black font-bona-nova-sc text-xl font-bold cursor-pointer'>
										{title}
									</NavigationMenuTrigger>
									<NavigationMenuContent>
										{subItems?.map(
											({ title, link }, index) => (
												<NavigationMenuLink
													asChild
													key={index}
												>
													<Link href={link}>
														<div className='font-medium'>
															{title}
														</div>
													</Link>
												</NavigationMenuLink>
											)
										)}
									</NavigationMenuContent>
								</>
							) : (
								<NavigationMenuLink
									asChild
									className='!bg-transparent'
								>
									<Link href={link}>
										<div className='text-black font-bona-nova-sc text-xl font-bold bg-transparent'>
											{title}
										</div>
									</Link>
								</NavigationMenuLink>
							)}
						</NavigationMenuItem>
					))}
				</NavigationMenuList>
			</NavigationMenu>

			{/* Get Involved */}
			<div className='w-40 h-11 px-5 py-2.5 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-pink-500 text-pink-500 hover:bg-pink-500 hover:text-background transition-colors duration-300 inline-flex justify-center items-center gap-3.5 mr-[100px] cursor-pointer text-xl'>
				Get Involved
			</div>
		</header>
	);
>>>>>>> 29c933b666aafd68cbb4ff53468b70613c50e93d
};

export default Navbar;
