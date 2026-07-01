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

  currentPage: number = 1;

  limit: number = 20;

  totalPages: number = 0;

  constructor(private pokemonService: PokemonService) {}

  loadPokemons(): void {
    const offset = (this.currentPage - 1) * this.limit;

    this.loading = true;
    this.error = '';

    this.pokemonService.getPokemons(offset).subscribe({
      next: response => {
        this.pokemons = response.pokemons;
        this.totalPages = Math.ceil(response.total / this.limit);
        this.loading = false;
      },
      error: error => {
        this.error = 'Error al cargar los Pokemon';
        this.loading = false;
        console.error(error);
      }
    });
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadPokemons();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadPokemons();
    }
  }

  ngOnInit(): void {
    this.loadPokemons();
  }

}
