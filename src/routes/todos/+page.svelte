<script lang="ts">
	import type { PageProps } from './$types';
	import TodoCard from '#lib/components/TodoCard.svelte';

	let { data, form }: PageProps = $props();
</script>

<TodoCard todos={data.todos} errorMessage={form?.error} />