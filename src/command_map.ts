import type { State } from "./state.js";

export async function commandMap(state: State) {
  const data = await state.pokeapi.fetchLocations(state.nextLocationsURL || undefined);
  state.nextLocationsURL = data.next;
  state.prevLocationsURL = data.previous;

  for (const loc of data.results) {
    console.log(loc.name);
  }
}

export async function commandMapb(state: State) {
  if (!state.prevLocationsURL) {
    console.log("you're on the first page");
    return;
  }
  const data = await state.pokeapi.fetchLocations(state.prevLocationsURL);
  state.nextLocationsURL = data.next;
  state.prevLocationsURL = data.previous;

  for (const loc of data.results) {
    console.log(loc.name);
  }
}
