import type { Metadata, Viewport } from "next";
import { Bona_Nova, Bona_Nova_SC } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bonaNova = Bona_Nova({
	variable: "--font-bona-nova",
	subsets: ["latin"],
	weight: ["400", "700"],
});

const bonaNovaSC = Bona_Nova_SC({
	variable: "--font-bona-nova-sc",
	subsets: ["latin"],
	weight: ["400", "700"],
});

export const metadata: Metadata = {
	title: "UVSA",
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	minimumScale: 0.5,
	maximumScale: 3,
	userScalable: true,
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body
				className={`${bonaNova.className} ${bonaNova.variable} ${bonaNovaSC.variable} antialiased`}
			>
				<Navbar />
				{children}
				<Footer />
			</body>
		</html>
	);
}
