// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		interface Locals {
			session?: (typeof import('#lib/auth.server').auth.$Infer.Session)['session'];
			user?: (typeof import('#lib/auth.server').auth.$Infer.Session)['user'];
		}
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
