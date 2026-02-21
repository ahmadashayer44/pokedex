import { type Interface, createInterface } from "node:readline";
import { PokeAPI, type Pokemon } from "./pokeapi.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap, commandMapb } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  pokedex: Record<string, Pokemon>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  const state: State = {
    rl,
    pokeapi: new PokeAPI(300000),
    nextLocationsURL: null,
    prevLocationsURL: null,
    pokedex: {},
    commands: {},
  };

  state.commands = {
    help: { name: "help", description: "Help", callback: commandHelp },
    exit: { name: "exit", description: "Exit", callback: commandExit },
    map: { name: "map", description: "Map forward", callback: commandMap },
    mapb: { name: "mapb", description: "Map back", callback: commandMapb },
    explore: { name: "explore", description: "Explore area", callback: commandExplore },
    catch: { name: "catch", description: "Catch Pokemon", callback: commandCatch },
    inspect: { name: "inspect", description: "Inspect Pokemon", callback: commandInspect },
    pokedex: { name: "pokedex", description: "View Pokedex", callback: commandPokedex },
  };

  return state;
}
