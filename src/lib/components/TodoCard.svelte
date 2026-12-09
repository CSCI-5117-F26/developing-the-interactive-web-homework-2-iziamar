<script lang="ts">
	import { enhance } from '$app/forms';

	type Todo = {
		_id: { $oid: string };
		text: string;
	};

	let {
		todos,
		done = false,
		errorMessage
	}: {
		todos: Todo[];
		done?: boolean;
		errorMessage?: string;
	} = $props();

</script>

<main class="page">
	<section class="todo-card" aria-labelledby="todo-card-title">
		<h1 id="todo-card-title">{done ? 'Done' : "To-do's"}</h1>

		{#if !done}
			<form class="pure-form add-form" method="POST" action="?/add" use:enhance>
				<input class="pure-input-1" name="text" placeholder="Add a to-do..." required />
				<button class="pure-button add-button" type="submit">Add</button>
			</form>
		{/if}

		<ul class="todo-list">
			{#each todos as todo (todo._id.$oid)}
				<li class:completed={done}>
					{#if done}
						<input class="todo-checkbox" type="checkbox" checked disabled aria-label={`Completed: ${todo.text}`}/>
					{:else}
						<form class="todo-toggle" method="POST" action="?/done" use:enhance>
							<input type="hidden" name="id" value={todo._id.$oid} />
							<input
								class="todo-checkbox"
								type="checkbox"
								aria-label={`Mark ${todo.text} as done`}
								onchange={(event) => event.currentTarget.form?.requestSubmit()}
							/>
						</form>
					{/if}
					<a class="todo-link" href="/todo/{todo._id.$oid}">{todo.text}</a>
				</li>
			{/each}
		</ul>

	</section>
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

	h1 {
		margin: 0 0 1.5rem;
		color: #a32332;
		font-size: 2rem;
	}

	.add-form {
		display: flex;
		gap: 0.75rem;
	}

	.add-form input {
		flex: 1;
		min-width: 0;
	}

	.add-button {
		background: #246044;
		color: white;
	}

	.todo-list {
		margin: 1.5rem 0 0;
		padding: 0;
		list-style: none;
	}

	.todo-list li {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.85rem 0;
		border-bottom: 1px dashed #99927e;
	}

	.todo-toggle {
		display: flex;
		margin: 0;
	}

	.todo-checkbox {
		width: 1.5rem;
		height: 1.5rem;
		margin: 0;
		accent-color: #246044;
		cursor: pointer;
	}

	.todo-checkbox:disabled {
		cursor: default;
	}

	.todo-link {
		color: #263b30;
		text-decoration: none;
		overflow-wrap: anywhere;
	}

	.todo-link:hover {
		color: #a32332;
		text-decoration: underline;
	}

	.completed .todo-link {
		color: #246044;
		text-decoration: line-through;
	}

</style>
