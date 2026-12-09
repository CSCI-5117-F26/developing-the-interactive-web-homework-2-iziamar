import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { db, EJSON } from '#lib/mongo';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) redirect(303, '/');
	const todos = await db
		.collection('todos')
		.find({ user_id: locals.user.id, done: true })
		.sort({ created_at: -1 })
		.toArray();
	return EJSON.serialize({ todos });
};