import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Please provide a pokemon name.");
    return;
  }
  const pokemonName = args[0];
  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const pokemon = await state.pokeapi.fetchPokemon(pokemonName);
    
    // Simple catch mechanic: random roll against base_experience
    // Higher experience = harder to catch
    const threshold = 50; 
    const res = Math.random() * pokemon.base_experience;

    if (res < threshold) {
      console.log(`${pokemonName} was caught!`);
      state.pokedex[pokemonName] = pokemon;
    } else {
      console.log(`${pokemonName} escaped!`);
    }
  } catch (err) {
    console.log(`Error: ${err instanceof Error ? err.message : "Unknown error"}`);
  }
}
