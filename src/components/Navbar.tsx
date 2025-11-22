import Link from "next/link";
import React from "react";

type Props = {};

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
};

export default Navbar;
