<script lang="ts">
	import type { PageProps } from './$types';
	import { enhance } from '$app/forms';

	let { data, form }: PageProps = $props();
</script>

<h1>To-do</h1>

{#if data.todo.done}
	<p>This to-do is done</p>
{/if}

<form
	method="POST"
	action="?/save"
	use:enhance={() => async ({ update }) => {
		await update({ reset: false });
	}}
>
	<textarea name="text" rows="5" cols="50" required value={data.todo.text}></textarea>
	<br />
	<button type="submit">Save</button>
	{#if form?.saved}<span>Saved</span>{/if}
	{#if form?.error}<span>{form.error}</span>{/if}
</form>

{#if !data.todo.done}
	<form method="POST" action="?/done">
		<button type="submit">done</button>
	</form>
{/if}

<p><a href="/todos">Back to to-dos</a></p>