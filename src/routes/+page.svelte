<script lang="ts">
	import { authClient } from '#lib/auth.client.ts';

	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	let mode = $state<'login' | 'signup'>('login');
	let name = $state('');
	let email = $state('');
	let password = $state('');
	let error = $state('');

	async function submit(e: SubmitEvent) {
		e.preventDefault();
		error = '';
		const { error: err } =
			mode === 'signup'
				? await authClient.signUp.email({ name, email, password })
				: await authClient.signIn.email({ email, password });
		if (err) {
			error = err.message ?? 'Something went wrong';
			return;
		}

		await goto(resolve('/todos'), { invalidateAll: true });
	}
</script>

<h1>to-do app</h1>
<button onclick={() => authClient.signIn.social({ provider: 'github' })}>Log in with GitHub</button>

<h2>{mode === 'login' ? 'Log in with email' : 'Sign up with email'}</h2>
<form onsubmit={submit}>
	{#if mode === 'signup'}
		<input bind:value={name} type="text" placeholder="Name" required />
	{/if}
	<input bind:value={email} type="email" placeholder="Email" required />
	<input bind:value={password} type="password" placeholder="Password (8+ characters)" required />
	<button type="submit">{mode === 'login' ? 'Log in' : 'Sign up'}</button>
</form>
{#if error}<p>{error}</p>{/if}

{#if mode === 'login'}
	<p><button onclick={() => (mode = 'signup')}>Sign up</button></p>
{:else}
	<p><button onclick={() => (mode = 'login')}>Log in</button></p>
{/if}
