import type { Metadata } from "next";
import { hellip } from "../utils/utils";

const titleSuffix = ` • DevFAQ.pl`;
const maxTitleLength = 60 - titleSuffix.length;
const maxDescriptionLength = 160;

const defaultDescription =
	"DevFAQ.pl — największa baza pytań z programowania tworzona przez społeczność. DevFAQ.pl jest serwisem internetowym służącym do udostępniania i wymiany pytań rekrutacyjnych na stanowiska developerów.";

export const createMetadata = ({
	title = "",
	description = defaultDescription,
}: { title?: string; description?: string } = {}): Metadata => {
	const shortTitle = hellip(title, maxTitleLength);
	const formattedTitle = shortTitle ? `${shortTitle}${titleSuffix}` : "DevFAQ.pl";

	return {
		title: formattedTitle,
		description,
		openGraph: {
			type: "website",
			siteName: "DevFAQ.pl",
			locale: "pl_PL",
			title: formattedTitle,
			description: hellip(description, maxDescriptionLength),
			images: "https://app.devfaq.pl/img/devfaq-cover-facebook.png",
		},
	};
};

export const rootMetadata: Metadata = {
	...createMetadata(),
	manifest: "/manifest.json",
	icons: {
		icon: [
			{ url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
			{ url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
		],
		apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
		other: { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#673ab7" },
	},
	appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "DevFAQ.pl" },
	formatDetection: { telephone: false },
	facebook: { appId: "2005583769700691" },
	other: {
		"msapplication-TileColor": "#673ab7",
		"msapplication-TileImage": "/mstile-144x144.png",
	},
};
