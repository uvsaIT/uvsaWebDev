"use client";

import Link from "next/link";
import React, { useState } from "react";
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
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "./ui/sheet";
import { Button } from "./ui/button";
import { ChevronRight, ChevronUp, Menu } from "lucide-react";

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
				title: "Mission Statement",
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
			{ title: "History", link: "/about/history" },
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
			{
				title: "Forms",
				link: "/resources/forms",
			},
			{
				title: "Event Gallery",
				link: "/resources/event-gallery",
			},
			{
				title: "Contact",
				link: "/resources/contact",
			},
		],
	},
];

const MobileNavItem = ({ title, link, subItems }: NavItem) => {
	const [isOpen, setIsOpen] = useState(false);

	if (subItems?.length) {
		return (
			<div className='border-b'>
				<div
					className='flex justify-between items-center py-3 px-4 cursor-pointer hover:bg-gray-50 transition-colors duration-150'
					onClick={() => setIsOpen(!isOpen)}
				>
					<span className='font-semibold text-lg'>{title}</span>
					<ChevronUp
						className={`h-4 w-4 transition-transform ${
							isOpen ? "rotate-180" : ""
						}`}
					/>
				</div>

				{isOpen && (
					<div>
						{subItems.map((item, index) => (
							<Link href={item.link} key={index}>
								<div className='w-full py-2 pl-8 pr-4 text-sm font-medium hover:bg-gray-100/90 transition-colors duration-150'>
									{item.title}
								</div>
							</Link>
						))}
					</div>
				)}
			</div>
		);
	}

	return (
		<Link href={link} passHref className='block border-b'>
			<div className='py-3 px-4 font-semibold text-lg hover:bg-gray-50 transition-colors duration-150'>
				{title}
			</div>
		</Link>
	);
};

const Navbar = () => {
	return (
		<header className='flex items-center justify-between w-full h-20 sticky top-0 z-50 bg-background'>
			{/* Logo */}
			<Link
				href='/'
				className='flex items-center ml-[16px] min-[1100px]:ml-[100px]'
			>
				<div className='relative w-[140px] h-[100px] md:w-[150px] md:h-[125px]'>
					<Image
						src='/uvsa-logo.png'
						alt='UVSA logo'
						fill
						className='object-contain'
					/>
				</div>
			</Link>

			{/* Desktop Menu */}
			<NavigationMenu
				viewport={false}
				className='hidden min-[1000px]:flex'
			>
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

			<Link
				href='/get-involved'
				className='mr-[16px] min-[1100px]:mr-[100px]'
			>
				<Button
					variant='ghost'
					className='hidden min-[1000px]:inline-flex w-40 h-11 rounded-md border-2 border-[#D75B82] text-[#D75B82] hover:bg-[#D75B82] hover:text-background transition-colors duration-300 cursor-pointer text-xl'
				>
					Get Involved
				</Button>
			</Link>

			{/* Mobile Menu */}
			<div className='min-[1000px]:hidden mr-[16px]'>
				<Sheet>
					<SheetTrigger asChild>
						<Button
							variant='ghost'
							size='icon-lg'
							className='cursor-pointer hover:bg-transparent'
						>
							<Menu className='size-6' />
						</Button>
					</SheetTrigger>
					<SheetContent className='max-w-xs'>
						<SheetTitle className='sr-only'>
							Navigation Menu
						</SheetTitle>
						<div className='pt-10'>
							{navItems.map((item, index) => (
								<MobileNavItem key={index} {...item} />
							))}

							<Link href='/get-involved' className='block p-4'>
								<Button
									variant='ghost'
									className='w-40 h-11 rounded-md border-2 border-[#D75B82] text-[#D75B82] hover:bg-[#D75B82] hover:text-background transition-colors duration-300 cursor-pointer text-xl'
								>
									Get Involved
								</Button>
							</Link>
						</div>
					</SheetContent>
				</Sheet>
			</div>
		</header>
	);
};

export default Navbar;
