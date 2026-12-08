import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { svelteTesting } from '@testing-library/svelte/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter(),
			alias: { $lib: 'src/lib' },
			preprocess: vitePreprocess()
		}),
		svelteTesting()
	],
	server: {
		fs: {
			allow: ['.']
		}
	},
	test: {
		environmentMatchGlobs: [
			['**/*.svelte.test.js', 'jsdom']
		]
	}
});
