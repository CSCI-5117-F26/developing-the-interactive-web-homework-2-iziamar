<script lang="ts">
	import { page } from '$app/state';
</script>

{#if page.status === 404}
	<h1>404 page not found!</h1>
{:else}
	<h1>Something is wrong here ({page.status})</h1>
	<p>{page.error?.message}</p>
{/if}
<p><a href="/todos">Let's go back to the to-dos</a></p>