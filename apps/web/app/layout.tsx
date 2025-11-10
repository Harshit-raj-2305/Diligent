import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "../store/Providers";
import { Header } from "../components/Header";

export const metadata: Metadata = {
	title: "Diligent E-commerce",
	description: "Modern E-commerce built with Next.js and Express"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body>
				<Providers>
					<div className="min-h-screen flex flex-col">
						<Header />
						<main className="flex-1 container mx-auto px-4 py-6">
							{children}
						</main>
						<footer className="border-t">
							<div className="container mx-auto px-4 py-6 text-sm text-gray-500">© {new Date().getFullYear()} Diligent</div>
						</footer>
					</div>
				</Providers>
			</body>
		</html>
	);
}


