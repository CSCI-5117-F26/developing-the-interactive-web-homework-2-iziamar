<script lang="ts">
	import AuthForm from '#lib/components/AuthForm.svelte';
</script>

<section class="splash">
	<div class="card">
		<h1>Amara's Magical To-Do List</h1>
		<AuthForm />
	</div>
</section>

<style>
	.splash {
		display: flex;
		justify-content: center;
		align-items: center;
		min-height: 40rem;
		background:	#e2e0d8;
	}
	.card {
		min-height: 30rem;
	}
	h1 {
		text-align: center;
		font-size: 2rem;
		margin-bottom: 2rem;
	}
</style>