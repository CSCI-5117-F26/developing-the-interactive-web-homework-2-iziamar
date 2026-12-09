<script lang="ts">
	import type { PageProps } from './$types';
	import { enhance } from '$app/forms';

	let { data, form }: PageProps = $props();
</script>

<main class="page">
	<article class="todo-card" aria-labelledby="todo-title">
		<header class="card-header">
			<h1 id="todo-title">To-do</h1>
			{#if data.todo.done}
				<p class="status">Completed</p>
			{/if}
		</header>

		<form id="todo-edit-form" class="pure-form pure-form-stacked edit-form" method="POST" action="?/save"
			use:enhance={() => async ({ update }) => {
				await update({ reset: false });
			}}
		>
			<label for="todo-text">Details</label>
			<textarea id="todo-text" name="text" rows="4" required value={data.todo.text}></textarea>
		</form>

		<div class="actions">
			<button class="pure-button save-button" type="submit" form="todo-edit-form">Save changes</button>
			{#if !data.todo.done}
				<form class="complete-form" method="POST" action="?/done">
					<button class="pure-button complete-button" type="submit">Mark as done</button>
				</form>
			{/if}
		</div>
		{#if form?.saved}<p class="saved" role="status">Saved</p>{/if}
		{#if form?.error}<p class="error" role="alert">{form.error}</p>{/if}

		<a class="back-link" href="/todos">Back to to-do list</a>
	</article>
</main>

<style>
	.page {
		min-height: calc(100vh - 4rem);
		padding: 2rem;
		background: #035f09;
	}

	.todo-card {
		box-sizing: border-box;
		width: 100%;
		max-width: 50rem;
		min-height: 35rem;
		margin: 0 auto;
		padding: clamp(1.5rem, 5vw, 3rem);
		border-radius: 1rem;
		background: #e2e0d8;
	}

	.card-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	h1 {
		margin: 0;
		color: #a32332;
		font-size: 2rem;
	}

	.status {
		margin: 0;
		padding: 0.35rem 0.75rem;
		border-radius: 999px;
		background: #246044;
		color: white;
		font-size: 0.9rem;
	}

	.edit-form textarea {
		box-sizing: border-box;
		width: 100%;
		min-height: 10rem;
		padding: 1rem;
		background: white;
		resize: vertical;
	}

	.actions {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-top: 1rem;
	}

	.save-button {
		background: #246044;
		color: white;
	}

	.complete-button {
		background: #a32332;
		color: white;
	}

	.saved {
		color: #246044;
	}

	.back-link {
		display: inline-block;
		margin-top: 2rem;
		color: #246044;
	}
</style>