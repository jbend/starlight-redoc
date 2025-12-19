import type { ViteUserConfig } from "astro";

import type { StarlightRedocConfig } from "..";

export function vitePluginStarlightRedoc(
	config: StarlightRedocConfig,
): VitePlugin {
	const moduleId = "virtual:starlight-redoc-config";
	const resolvedModuleId = `\0${moduleId}`;
	const moduleContent = `export default ${JSON.stringify(config)}`;

	return {
		name: "vite-plugin-starlight-redoc",
		load(id) {
			return id === resolvedModuleId ? moduleContent : undefined;
		},
		resolveId(id) {
			return id === moduleId ? resolvedModuleId : undefined;
		},
	};
}

type VitePlugin = NonNullable<ViteUserConfig["plugins"]>[number];
