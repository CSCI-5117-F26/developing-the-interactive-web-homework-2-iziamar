import { betterAuth } from "better-auth";
import { db, mongo_client } from "#lib/mongo";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";
import { BETTER_AUTH_SECRET, GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET } from '$app/env/private';
import { BETTER_AUTH_URL } from '$app/env/public';

export const auth = betterAuth({
	secret: BETTER_AUTH_SECRET,
	baseURL: BETTER_AUTH_URL,

	database: mongodbAdapter(db, {
		client: mongo_client
	}),

	advanced: {
		database: {
			joins: true
		}
	},

	plugins: [sveltekitCookies(getRequestEvent)],

  emailAndPassword: { 
    enabled: true, 
  },

	socialProviders: {
		github: {
			clientId: GITHUB_CLIENT_ID,
			clientSecret: GITHUB_CLIENT_SECRET
		}
	},

  account: {
		accountLinking: {
			enabled: true,
			trustedProviders: ['github']
		}
	}

});