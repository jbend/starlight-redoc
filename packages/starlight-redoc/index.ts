import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { StarlightPlugin } from "@astrojs/starlight/types";
import type { StarlightRedocConfig } from "./libs/config";
import { StarlightRedocConfigSchema } from "./libs/config";
import { vitePluginStarlightRedoc } from "./libs/vite";

// Get the directory of this file
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export type { StarlightRedocConfig } from "./libs/config";

export default function starlightRedocPlugin(
	userConfig?: StarlightRedocConfig,
): StarlightPlugin {
	const starlightRedocConfig =
		StarlightRedocConfigSchema.safeParse(userConfig);

	// Get absolute path to the component
	const accentSectionPath = join(
		__dirname,
		"components",
		"AccentSection.astro",
	);

	return {
		name: "starlight-plugin-template",
		hooks: {
			"config:setup": async ({
				updateConfig,
				logger,
				addIntegration,
				config: starlightConfig,
			}) => {
				const parsedSuccess = starlightRedocConfig.success;
				if (!parsedSuccess) {
					logger.error(`${starlightRedocConfig.error.message}`);
					return;
				}

				const redocParameter = starlightRedocConfig.data?.redocParameter;

				logger.info(`Reading redoc parameter: ${redocParameter}`);

				updateConfig({
					components: {
						AccentSection: accentSectionPath,
						...starlightConfig.components,
					},
				});

				addIntegration({
					name: "starlight-redoc-integration",
					hooks: {
						"astro:config:setup": ({ updateConfig }) => {
							updateConfig({
								vite: {
									plugins: [
										vitePluginStarlightRedoc(starlightRedocConfig.data),
									],
								},
							});
						},
					},
				});
			},
		},
	};
}
