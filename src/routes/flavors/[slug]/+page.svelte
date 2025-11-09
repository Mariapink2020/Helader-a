<script>
	import Navbar from '$lib/components/Navbar.svelte';
	// El componente recibe los datos devueltos por la funcion load en page
	export let data;
	const flavor = data.flavor;
</script>

<Navbar />

<main>
	<div class="details-container">
		<h1>{flavor.name}</h1>
		<p class="description">{flavor.description}</p>

		<div class="info">
			<span class="price">Precio: ${flavor.price.toFixed(2)}</span>
			<span class="id">ID: #{flavor.id}</span>
		</div>

		<button on:click={() => alert(`Añadido ${flavor.name} al carrito`)}>
			Comprar
		</button>

		<a href="/" class="back-link">← Volver a Sabores</a>
	</div>
</main>

<style>
	main {
		display: flex;
		justify-content: center;
		padding: 2rem;
	}
	.details-container {
		max-width: 600px;
		padding: 2rem;
		border-radius: 12px;
		background-color: #fff;
		box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
		text-align: center;
	}
	h1 {
		color: #993333;
		font-size: 2.5em;
		margin-bottom: 0.5rem;
	}
	.description {
		color: #555;
		margin-bottom: 2rem;
		font-size: 1.1em;
	}
	.info {
		margin-bottom: 2rem;
		display: flex;
		justify-content: space-around;
		border-top: 1px solid #eee;
		border-bottom: 1px solid #eee;
		padding: 1rem 0;
	}
	.price {
		font-weight: bold;
		color: #4a2323;
		font-size: 1.5em;
	}
	.id {
		color: #999;
	}
	button {
		background-color: #4a2323;
		color: white;
		border: none;
		padding: 1rem 2rem;
		font-size: 1.2em;
		border-radius: 8px;
		cursor: pointer;
		transition: background-color 0.2s;
		width: 100%;
	}
	button:hover {
		background-color: #993333;
	}
	.back-link {
		display: inline-block;
		margin-top: 2rem;
		color: #993333;
		text-decoration: none;
	}
</style>