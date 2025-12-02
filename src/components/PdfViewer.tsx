"use client";

import React from "react";
import { Viewer, Worker, SpecialZoomLevel } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";

const PdfViewer = () => {
	return (
		<Worker workerUrl='https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js'>
			<div className='h-[800px] w-[650px] border-[24px] border-[#364E63] rounded-lg shadow-sm overflow-auto'>
				<Viewer
					fileUrl='/pdfs/Bylaws of UVSA.pdf'
					defaultScale={SpecialZoomLevel.PageFit}
				/>
			</div>
		</Worker>
	);
};

export default PdfViewer;
