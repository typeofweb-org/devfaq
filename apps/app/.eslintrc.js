module.exports = {
	root: true,
	extends: ["devfaq", "plugin:storybook/recommended"],
	parserOptions: {
		tsconfigRootDir: __dirname,
	},
	ignorePatterns: [".next/", "storybook-static/", "next-env.d.ts"],
	rules: {},
};
