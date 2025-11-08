"use client";

import dynamic from "next/dynamic";
import React from "react";
const PdfViewer = dynamic(() => import("@/components/PdfViewer"), {
	ssr: false,
});

type Props = {};

const Bylaws = (props: Props) => {
	return (
		<div>
			<div>ByLaws</div>
			<PdfViewer />
		</div>
	);
};

export default Bylaws;
