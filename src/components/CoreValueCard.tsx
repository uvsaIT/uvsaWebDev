'use client'
import React from "react";
import { CoreValue } from "@/types/corevalue";
import Image from "next/image";
import Link, { LinkProps } from "next/link";

interface CoreValueCardProps {
    profile: CoreValue;
};

const CoreValueCard: React.FC<CoreValueCardProps> = ({profile}) => {
    const isHashLink = profile.href.startsWith("#");
    
    // Handle behavior for same page redirects
    const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();

        const id = profile.href.slice(1);
        const el = document.getElementById(id);

        if (!el) return;

        el.scrollIntoView({ behavior: "smooth" })
    }
    
    return(
        <div className="mx-7 w-81.25 text-center bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)]">
            <div className="flex flex-col justify-center items-center my-12.5">
                <Image
                    src={profile.image}
                    alt={profile.alt}
                    width={150}
                    height={150}
                />

                <h2 className="mt-6 text-4xl font-bold font-['Bona_Nova_SC'] text-slate-600">
                    {profile.name}
                </h2>

                <p className="mt-6 text-xl w-[80%] h-40 mx-auto">
                    {profile.description}
                </p>

                {/* Links to other pages and links to elements in the same page are handled differently */}
                { isHashLink ? (
                    <Link href={profile.href} onClick={handleHashClick}>
                        <p className="text-xl text-[#D75B82] mx-auto hover:font-bold hover:underline">
                            {profile.link}
                        </p>
                    </Link>
                ) : (
                    <Link href={profile.href}>
                        <p className="text-xl text-[#D75B82] mx-auto hover:font-bold hover:underline">
                            {profile.link}
                        </p>
                    </Link>
                )}
            </div>
        </div>
    );
}

export default CoreValueCard;