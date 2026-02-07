"use client";

import React from "react";
import { Viewer, Worker, SpecialZoomLevel } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";

const PdfViewer = () => {
	return (
		<Worker workerUrl='https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js'>
			<div className='h-[600px] sm:h-[700px] md:h-[800px] w-full max-w-[650px] border-[12px] sm:border-[16px] md:border-[24px] border-[#364E63] rounded-lg shadow-sm overflow-auto mx-auto'>
				<Viewer
					fileUrl='/pdfs/Bylaws of UVSA.pdf'
					defaultScale={SpecialZoomLevel.PageWidth}
				/>
			</div>
		</Worker>
	);
};

export default PdfViewer;
