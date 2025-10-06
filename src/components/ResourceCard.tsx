import React from "react";
import Link from "next/link";

type Props = {
  title: string;
  description?: string;
  href?: string; // link to page/resource
  className?: string;
};

function ResourceCard({ title, description, href, className = "" }: Props) {
  return (
    <div
      className={`relative w-[1240px] h-52 bg-zinc-300 overflow-hidden mx-auto ${className}`}
    >
      <div className="absolute left-[72px] top-[47px] text-black text-4xl font-bold font-['Inter']">
        {title}
      </div>

      {description && (
        <div className="absolute left-[72px] top-[107px] w-[1044px] text-black text-2xl font-normal font-['Inter']">
          {description}
        </div>
      )}

      {href ? (
        <Link href={href} aria-label={`Go to ${title}`}>
          <div
            className="absolute left-[1156px] top-[87px] w-12 h-12 bg-zinc-400 rounded-full
                       cursor-pointer hover:bg-zinc-500 transition
                       focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-500"
          />
        </Link>
      ) : (
        <div
          className="absolute left-[1156px] top-[87px] w-12 h-12 bg-zinc-400 rounded-full opacity-50"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

export default ResourceCard;
