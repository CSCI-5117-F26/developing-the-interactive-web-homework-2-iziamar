<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1>to-dos that are done</h1>

<ul>
	{#each data.todos as todo (todo._id.$oid)}
		<li>
			<a class="preview" href="/todo/{todo._id.$oid}"><s>{todo.text}</s></a>
		</li>
	{/each}
</ul>

<p><a href="/todos">Let's go back to to-dos</a></p>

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