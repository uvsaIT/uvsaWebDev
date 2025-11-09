import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Bona_Nova, Bona_Nova_SC } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bonaNova = Bona_Nova({
	variable: "--bona-nova",
	subsets: ["latin"],
	weight: ["400", "700"],
});

const bonaNovaSC = Bona_Nova_SC({
	variable: "--bona-nova-sc",
	subsets: ["latin"],
	weight: ["400", "700"],
});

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

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body
				className={`${geistSans.variable} ${geistMono.variable} ${bonaNova.variable} ${bonaNovaSC.variable} antialiased`}
			>
				<Navbar />
				{children}
				<Footer />
			</body>
		</html>
	);
}
