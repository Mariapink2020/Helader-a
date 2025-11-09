
<script>
	import Card from '$lib/components/Card.svelte';
	import { flavors } from '$lib/data/flavors.js';
	import Navbar from '$lib/components/Navbar.svelte';
</script>

<Navbar />

<main>
	<h1>Nuestros Sabores Estrella</h1>
	<p>Descubre el mejor sabor!!!</p>

	<div class="flavor-grid">
		{#each flavors as flavor (flavor.id)}
			<Card {flavor} />
		{/each}
	</div>
</main>

<style>
	main {
		max-width: 1200px;
		margin: 2rem auto;
		padding: 0 1rem;
	}
	h1 {
		color: #4a2323; /* xD */
		text-align: center;
		margin-bottom: 0.5rem;
	}
	p {
		text-align: center;
		margin-bottom: 2rem;
		color: #666;
	}
	.flavor-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 2rem;
	}
</style>