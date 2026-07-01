import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, forkJoin, switchMap, map } from "rxjs";

import { PokemonListResponse } from "../../models/pokemon-list-response";
import { Pokemon } from "../../models/pokemon";
import { PokemonDetail } from "../../models/pokemon-detail";

/**
 * Servicio responsable de consumir la PokeAPI y transformar la respuesta
 * paginada en una colección de Pokémon lista para renderizar en la interfaz.
 */
@Injectable({
    providedIn: "root"
})
export class PokemonService {
    private readonly apiUrl = "https://pokeapi.co/api/v2/pokemon";

    constructor(private http: HttpClient) {}

    /**
     * Obtiene el listado inicial de Pokémon y luego realiza una petición por
     * cada elemento para recuperar sus detalles completos.
     */
    getPokemons(offset: number = 0): Observable<{pokemons: Pokemon[]; total: number;}> {
        return this.http.get<PokemonListResponse>(`${this.apiUrl}?limit=20&offset=${offset}`).pipe(
            switchMap(response => {
                const request = response.results.map(pokemon => 
                    this.http.get<PokemonDetail>(pokemon.url).pipe(
                        map(detail => ({
                            id: detail.id,
                            name: detail.name,
                            image: detail.sprites.front_default,
                            types: detail.types.map(type => type.type.name),
                            abilities: detail.abilities.map(ability => ability.ability.name),
                            baseExperience: detail.base_experience
                        }))
                    )
                );
                return forkJoin(request).pipe(
                    map(pokemons => ({
                        pokemons,
                        total: response.count
                    }))
                )
            })
        );
    }
}