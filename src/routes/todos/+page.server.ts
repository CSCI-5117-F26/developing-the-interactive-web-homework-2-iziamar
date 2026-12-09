import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { db, EJSON } from '#lib/mongo';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) redirect(303, '/');
	const todos = await db
		.collection('todos')
		.find({ user_id: locals.user.id, done: false })
		.sort({ created_at: -1 })
		.toArray();
	return EJSON.serialize({ todos });
};

export const actions = {
	
	add: async ({ request, locals }) => {
		if (!locals.user) redirect(303, '/');
		const text = (await request.formData()).get('text')?.toString().trim();
		if (!text) return fail(400, { error: 'Text is required' });
		await db.collection('todos').insertOne({
			user_id: locals.user.id,
			text,
			done: false,
			created_at: new Date()
		});
	},

	done: async ({ request, locals }) => {
		if (!locals.user) redirect(303, '/');
		const id = (await request.formData()).get('id')?.toString();
		let _id;
		try {
			_id = EJSON.deserialize({ $oid: id });
		} catch {
			return fail(400, { error: 'Bad id' });
		}
		await db
			.collection('todos')
			.updateOne({ _id, user_id: locals.user.id }, { $set: { done: true } });
	}
} satisfies Actions;