"use client";

import React, { useEffect, useRef, useState } from "react";

type AccordionItem = {
	title: string;
	description: string;
};

type Props = {
	items: AccordionItem[];
};

const Accordion = ({ items }: Props) => {
	const [openIndexes, setOpenIndexes] = useState<number[]>([]);

	const toggle = (index: number) => {
		setOpenIndexes((prev) => (prev.includes(index) ? [] : [index]));
	};

	return (
		<div className='w-full'>
			{items.map((item, index) => {
				const isOpen = openIndexes.includes(index);

				return (
					<AccordionRow
						key={index}
						title={item.title}
						description={item.description}
						open={isOpen}
						onClick={() => toggle(index)}
					/>
				);
			})}
		</div>
	);
};

function AccordionRow({
	title,
	description,
	open,
	onClick,
}: {
	title: string;
	description: string;
	open: boolean;
	onClick: () => void;
}) {
	const contentRef = useRef<HTMLDivElement>(null);
	const [height, setHeight] = useState<number>(0);

	useEffect(() => {
		if (open && contentRef.current) {
			setHeight(contentRef.current.scrollHeight);
		} else {
			setHeight(0);
		}
	}, [open]);

	return (
		<div className='border-b border-gray-300 py-3'>
			<button
				onClick={onClick}
				className='w-full text-left flex justify-between items-center text-[24px] text-[#364E63] font-bold'
			>
				{title}
				<span>{open ? "-" : "+"}</span>
			</button>

			<div
				className='overflow-hidden transition-all duration-300'
				style={{ maxHeight: `${height}px` }}
			>
				<div ref={contentRef} className='text-[20px] mt-2'>
					{description}
				</div>
			</div>
		</div>
	);
}

export default Accordion;
