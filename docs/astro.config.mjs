// @ts-check

import mdx from "@astrojs/mdx";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import starlightRedoc from "starlight-redoc";

// https://astro.build/config
export default defineConfig({
	site: "https://starlight-redoc.github.io",
	base: "/starlight-redoc",
	integrations: [
		starlight({
			title: "Redoc",
			plugins: [
				starlightRedoc({
					redocParameter: "Hello, Redoc!",
				}),
			],
			social: [
				{
					icon: "github",
					label: "GitHub",
					href: "https://github.com/jbend/starlight-redoc",
				},
			],
			sidebar: [
				{
					label: "Start Here",
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: "Overview", slug: "start-here/overview" },
						{ label: "Getting Started", slug: "start-here/getting-started" },
					],
				},
				{
					label: "Demo",
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: "AccentSection", slug: "demo/accent-section" },
					],
				},
			],
		}),
		mdx(),
	],
});
