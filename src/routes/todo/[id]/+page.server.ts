import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { db, EJSON } from '#lib/mongo';

export const load: PageServerLoad = async ({ locals, params }) => {
	if (!locals.user) redirect(303, '/');

	let _id;
	try {
		_id = EJSON.deserialize({ $oid: params.id });
	} catch {
		error(404, 'To-do not found');
	}

	const todo = await db.collection('todos').findOne({ _id, user_id: locals.user.id });
	if (!todo) error(404, 'To-do not found');

	return EJSON.serialize({ todo });
};

export const actions = {
	save: async ({ request, locals, params }) => {
		if (!locals.user) redirect(303, '/');
		const text = (await request.formData()).get('text')?.toString().trim();
		if (!text) return fail(400, { error: 'Text is required' });
		const result = await db
			.collection('todos')
			.updateOne(
				{ _id: EJSON.deserialize({ $oid: params.id }), user_id: locals.user.id },
				{ $set: { text } }
			);
		if (result.matchedCount === 0) error(404, 'To-do not found');
		return { saved: true };
	},

	done: async ({ locals, params }) => {
		if (!locals.user) redirect(303, '/');
		await db
			.collection('todos')
			.updateOne(
				{ _id: EJSON.deserialize({ $oid: params.id }), user_id: locals.user.id },
				{ $set: { done: true } }
			);
		redirect(303, '/todos');
	}
} satisfies Actions;