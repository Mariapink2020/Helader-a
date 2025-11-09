import { flavors } from '$lib/data/flavors.js';
import { error } from '@sveltejs/kit';

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
	const flavorSlug = params.slug;

	// Busca el sabor correspondiente en los datos
	const flavor = flavors.find((f) => f.slug === flavorSlug);

	if (!flavor) {
		// Si el sabor no existe da un error
		error(404, 'Sabor de helado no encontrado');
	}

	// Devuelve el objeto 'flavor' osea sabor
	return {
		flavor
	};
}