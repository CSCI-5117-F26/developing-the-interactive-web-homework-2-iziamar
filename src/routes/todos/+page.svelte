<script lang="ts">
	import type { PageProps } from './$types';
	import { enhance } from '$app/forms';

	let { data, form }: PageProps = $props();
</script>

<h1>To-dos</h1>

<form method="POST" action="?/add" use:enhance>
	<input name="text" placeholder="New to-do" required />
	<button type="submit">Add</button>
</form>
{#if form?.error}<p>{form.error}</p>{/if}

<ul>
	{#each data.todos as todo (todo._id.$oid)}
		<li>
			<form method="POST" action="?/done" use:enhance style="display: inline">
				<input type="hidden" name="id" value={todo._id.$oid} />
				<button type="submit">Done</button>
			</form>
			<a class="preview" href="/todo/{todo._id.$oid}">{todo.text}</a>
		</li>
	{/each}
</ul>

<p><a href="/done">done to-dos</a></p>

<style>
	.preview {
		display: inline-block;
		max-width: 30em;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		vertical-align: bottom;
	}
</style>