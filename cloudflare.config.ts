import { bindings, defineConfig } from "cf/config";


export default defineConfig(({ mode }) => ({
	worker: {
		name: mode === "preview"
			? "portfolio-preview"
			: "portfolio",
		domains: mode == "preview"
			? ["preview.ncp.dev"]
			: ["ncp.dev", "www.ncp.dev"],
		
		compatibilityDate: "2026-12-17",
		compatibilityFlags: [
			"global_fetch_strictly_public",
		],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		observability: {
			enabled: true,
		},
		env: {
			ASSETS: bindings.assets(),
		},
		workersDev: false,
		previewUrls: false,

	}
}));