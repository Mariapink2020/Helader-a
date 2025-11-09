<script>
	// Define las propiedades que recibira
	export let flavor;
</script>

<a href="/flavors/{flavor.slug}" class="card-link">
	<div class="card">
		<h3>{flavor.name}</h3>
		<p>{flavor.description}</p>
		<p class="price">${flavor.price.toFixed(2)}</p>
		<button>Ver Detalles</button>
	</div>
</a>

<style>
	.card-link {
		text-decoration: none;
		color: inherit;
	}
	.card {
		border: 1px solid #eee;
		padding: 1.5rem;
		border-radius: 8px;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
		transition: transform 0.2s, box-shadow 0.2s;
		background-color: #fff;
		height: 100%;
		display: flex;
		flex-direction: column;
	}
	.card:hover {
		transform: translateY(-5px);
		box-shadow: 0 6px 10px rgba(0, 0, 0, 0.1);
	}
	h3 {
		color: #993333;
		margin-top: 0;
	}
	.price {
		font-weight: bold;
		color: #555;
		font-size: 1.2em;
		margin-top: auto; /* empuja el precio y boton al final */
	}
	button {
		background-color: #993333;
		color: white;
		border: none;
		padding: 0.5rem 1rem;
		margin-top: 1rem;
		border-radius: 4px;
		cursor: pointer;
	}
</style>