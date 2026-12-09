<script lang="ts">
	import { authClient } from '#lib/auth.client.ts';
</script>

<h1>to-do app</h1>
<button onclick={() => authClient.signIn.social({ provider: 'github' })}>Log in with GitHub</button>
