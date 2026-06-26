/**
 * Representa la estructura de datos que usa la vista para mostrar un Pokémon.
 */
export interface Pokemon {
  id: number;
  name: string;
  image: string;
  types: string[];
  abilities: string[];
  baseExperience: number;
}