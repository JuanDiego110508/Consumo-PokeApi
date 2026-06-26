import { PokemonListItem } from './pokemon-list-item';

/**
 * Modelo de la respuesta paginada del endpoint principal de la PokeAPI.
 */
export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}