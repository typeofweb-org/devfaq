import type { Viewport } from "next";
import { Fira_Sans, Fira_Code } from "next/font/google";
import { AnalyticsWrapper } from "../components/analytics";
import { rootMetadata } from "../lib/metadata";
import { AppProviders } from "../providers/AppProviders";

import "../styles/globals.css";

const firaSans = Fira_Sans({
	weight: ["200", "400", "700"],
	subsets: ["latin", "latin-ext"],
	variable: "--font-fira-sans",
});

const firaCode = Fira_Code({
	weight: "variable",
	subsets: ["latin", "latin-ext"],
	variable: "--font-fira-code",
});

export const metadata = rootMetadata;

export const viewport: Viewport = {
	themeColor: "#673ab7",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html
			lang="pl-PL"
			prefix="og: http://ogp.me/ns# fb: http://ogp.me/ns/fb#"
			itemType="http://schema.org/WebPage"
			className={`${firaSans.variable} ${firaCode.variable} sm:scrollbar-gutter-stable`}
		>
			<body>
				<AppProviders>{children}</AppProviders>
				<AnalyticsWrapper />
			</body>
		</html>
	);
}
