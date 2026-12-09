<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { authClient } from '#lib/auth.client';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	let { data, children }: LayoutProps = $props();

	async function log_out() {
		await authClient.signOut();
		await goto(resolve('/'), { invalidateAll: true });
	}

</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{#if data.user}
	<p>Signed in as {data.user.name} | <button onclick={log_out}>Log out</button></p>
{/if}

{@render children()}