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
		subItems: [
			{ title: "Make a Donation", link: "/support/donation" },
			{ title: "Become a Sponsor", link: "/support/become-sponsor" },
			{ title: "Sponors/Donors Display", link: "/support/sponsors" },
		],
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
				title: "Constituent Schools",
				link: "/about/constituent-schools-and-iccs",
			},
			{ title: "BOD Directory", link: "/about/teams" },
			{ title: "E-Board Directory", link: "/about/e-board" },
			{ title: "General Staff Directory", link: "/about/general-staff" },
		],
	},
	{
		title: "Events",
		link: "/events",
	},
	{
		title: "Resources",
		link: "/resources",
		subItems: [
			{ title: "Alumni Network", link: "/events/alumni-network" },
			{ title: "Newsletter", link: "/events/newsletter" },
			{ title: "Forms", link: "/events/forms" },
			{ title: "Contact Us", link: "/events/contact" },
		],
	},
];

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
};

export default Navbar;
