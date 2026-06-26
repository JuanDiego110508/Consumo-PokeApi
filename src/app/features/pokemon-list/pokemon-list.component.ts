import { Component, OnInit } from '@angular/core';
import { PokemonService } from '../../core/services/pokemon.service';
import { Pokemon } from '../../models/pokemon';

/**
 * Componente encargado de solicitar y mostrar el listado de Pokémon
 * obtenidos desde el servicio reactivo.
 */
@Component({
  selector: 'app-pokemon-list',
  standalone: false,
  templateUrl: './pokemon-list.component.html',
  styleUrl: './pokemon-list.component.scss'
})
export class PokemonListComponent implements OnInit {

  /** Lista de Pokémon que se renderiza en la vista. */
  pokemons: Pokemon[] = [];

  /** Indica si la petición está en curso. */
  loading: boolean = true;

  /** Mensaje mostrado cuando ocurre un error en la carga. */
  error: string = '';

  constructor(private pokemonService: PokemonService) {}

  /**
   * Al inicializar el componente, solicita los Pokémon al servicio y
   * actualiza el estado de carga o error según corresponda.
   */
  ngOnInit(): void {
    this.pokemonService.getPokemons().subscribe({
      next: response => {
        this.pokemons = response;
        this.loading = false;
      },
      error: error => {
        this.error = 'Error al cargar los Pokemon';
        this.loading = false;
        console.error(error);
      }
    });
  }
}
