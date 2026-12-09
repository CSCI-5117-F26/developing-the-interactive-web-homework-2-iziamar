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


<div class="stack">
	<form class="pure-form pure-form-stacked stack" onsubmit={submit}>
		{#if mode === 'signup'}
			<div>
				<label for="auth-name">Name</label>
				<input id="auth-name" class="full" bind:value={name} type="text" required />
			</div>
		{/if}
		<div>
			<label for="auth-email">Email</label>
			<input id="auth-email" class="full" bind:value={email} type="email" required />
		</div>
		<div>
			<label for="auth-password">Password</label>
			<input id="auth-password" class="full" bind:value={password} type="password" required />
		</div>
		{#if error}<p class="error">{error}</p>{/if}
		<button type="submit" class="pure-button pure-button-primary full">
			{mode === 'login' ? 'Log in with email' : 'Sign up with email'}
		</button>
	</form>

	<button type="button" class="pure-button full" onclick={() => authClient.signIn.social({ provider: 'github' })}>
        Log in with GitHub
    </button>

	<p class="signup"\>
		{#if mode === 'login'}
			No account? <button type="button" class="link" onclick={() => (mode = 'signup')}>Sign up</button>
		{:else}
			Already have an account? <button type="button" class="link" onclick={() => (mode = 'login')}>Log in</button>
		{/if}
	</p>
</div>

<style>

	.stack {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.full {
		width: 100%;
		box-sizing: border-box;
	}
	
	.signup {
		margin: 0;
		text-align: center;
	}

    .stack input.full{
        padding: 0.4rem;
    }
	
	.link {
		background: none;
		border: none;
		padding: 0;
		color: #a50404;
		text-decoration: underline;
		cursor: pointer;
	}

    .pure-button {
        background: #a50404;
        color: white;
        padding: 0.6rem;
        cursor: pointer;
    }

</style>