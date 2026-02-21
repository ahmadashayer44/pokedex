import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Please provide an area name.");
    return;
  }
  const areaName = args[0];
  console.log(`Exploring ${areaName}...`);

  try {
    const area = await state.pokeapi.fetchLocationArea(areaName);
    console.log("Found Pokemon:");
    for (const encounter of area.pokemon_encounters) {
      console.log(` - ${encounter.pokemon.name}`);
    }
  } catch (err) {
    console.log(`Error: ${err instanceof Error ? err.message : "Unknown error"}`);
  }
}
