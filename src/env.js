import { defineEnvVars } from '@sveltejs/kit/env'

export const variables = defineEnvVars({
	PUBLIC_GA_ID: {
		public: true,
		static: true,
		schema: value => value || undefined,
		description: 'Google Analytics measurement ID; analytics is off when unset'
	}
})
