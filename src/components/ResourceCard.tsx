import React from "react";
import Link from "next/link";

type Props = {
  title: string;
  description?: string;
  href?: string;
  className?: string;
};

function ResourceCard({ title, description, href, className = "" }: Props) {
  return (
    <div
      className={`relative w-full max-w-[1240px] min-h-[213px] bg-zinc-300 overflow-hidden mx-auto px-6 md:px-[72px] py-12 ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h2 className="text-black text-2xl md:text-4xl font-bold font-['Inter'] mb-4">
            {title}
          </h2>

          {description && (
            <p className="text-black text-lg md:text-2xl font-normal font-['Inter'] max-w-[1044px]">
              {description}
            </p>
          )}
        </div>

        {href ? (
          <Link href={href} aria-label={`Go to ${title}`} className="flex-shrink-0">
            <div
              className="w-12 h-12 bg-zinc-400 rounded-full cursor-pointer hover:bg-zinc-500 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-500"
            />
          </Link>
        ) : (
          <div
            className="flex-shrink-0 w-12 h-12 bg-zinc-400 rounded-full opacity-50"
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
}

export default ResourceCard;
