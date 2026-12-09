<script lang="ts">
	import type { PageProps } from './$types';
	import TodoCard from '#lib/components/TodoCard.svelte';

	let { data }: PageProps = $props();
</script>

<TodoCard todos={data.todos} done />