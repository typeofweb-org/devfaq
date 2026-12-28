/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	// Without it, next-mdx-remote is loaded with a separate copy of React and hooks fail
	transpilePackages: ["next-mdx-remote"],
	images: {
		// Every regenerated avatar is a billed transformation on Vercel
		minimumCacheTTL: 60 * 60 * 24 * 31,
		remotePatterns: [
			...["", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => ({
				protocol: "https",
				hostname: `avatars${number}.githubusercontent.com`,
			})),
		],
	},
	turbopack: {
		rules: {
			"*.svg": {
				loaders: ["@svgr/webpack"],
				as: "*.js",
			},
		},
	},
	async rewrites() {
		return [
			{
				source: "/sitemap.xml",
				destination: "/api/sitemap.xml",
			},
		];
	},
	async redirects() {
		return [
			{
				source: "/",
				destination: "/questions/js/1",
				permanent: false,
			},
			{
				source: "/questions",
				destination: "/questions/js/1",
				permanent: false,
			},
			{
				source: "/admin",
				destination: "/admin/pending/1",
				permanent: false,
			},
			{
				source: "/questions/:technology",
				destination: "/questions/:technology/1",
				permanent: false,
			},
			{
				source: "/authors",
				destination: "/autorzy",
				permanent: false,
			},
			{
				source: "/regulations",
				destination: "/regulamin",
				permanent: false,
			},
			{
				source: "/about",
				destination: "/jak-korzystac",
				permanent: false,
			},
			{
				source: "/user",
				destination: "/user/questions/1",
				permanent: false,
			},
			{
				source: "/user/questions",
				destination: "/user/questions/1",
				permanent: false,
			},
		];
	},
};

module.exports = nextConfig;
