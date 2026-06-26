/**
 * Define la estructura de la respuesta completa de la API para un Pokémon.
 */
export interface PokemonDetail {
    id: number;
    name: string;
    sprites: {
        front_default: string;
    };
    types: PokemonType[];
    abilities: PokemonAbility[];
    base_experience: number;
}

/**
 * Representa el tipo asociado a un Pokémon dentro de la respuesta detallada.
 */
export interface PokemonType {
    type: {
        name: string;
    };
}

/**
 * Representa una habilidad del Pokémon dentro de la respuesta detallada.
 */
export interface PokemonAbility {
    ability: {
        name: string;
    };
}