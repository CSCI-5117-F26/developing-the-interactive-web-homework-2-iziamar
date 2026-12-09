<script lang="ts">
	import 'purecss/build/pure-min.css';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { authClient } from '#lib/auth.client';

	let { user }: { user: { name: string } | null } = $props();

	async function logOut() {
		await authClient.signOut();
		await goto(resolve('/'), { invalidateAll: true });
	}
</script>

<nav class="pure-menu navbar" aria-label="Main navigation">
	<h1> Amara's Magical To-Do's </h1>
	<ul class="pure-menu-list">
		<li class="pure-menu-item"><a class="pure-menu-link" href="/todos">To do</a></li>
		<li class="pure-menu-item"><a class="pure-menu-link" href="/done">Done</a></li>
		{#if user}
			<li class="pure-menu-item">
				<button class="pure-button logout" type="button" onclick={logOut}>Log out</button>
			</li>
		{/if}
	</ul>
</nav>

<style>

	.navbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.5rem 1rem;
        background: #a50404;
        color: white;
	}

    .pure-menu-link{
        color: white;
    }

    .pure-menu-link:hover,
    .pure-menu-link:focus {
        background: #035f09;
        color: #ffffff;
    }

    h1 {
        font-size: 1rem;
    }

	.pure-menu-list {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.logout {
		margin-left: 0.5rem;
	}

    .pure-button {
        background: #035f09;
        color: #ffffff;
    }

</style>