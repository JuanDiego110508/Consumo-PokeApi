import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { PokemonListComponent } from './features/pokemon-list/pokemon-list.component';

/**
 * Módulo raíz de la aplicación Angular.
 * Declara los componentes principales y habilita el uso de peticiones HTTP.
 */
@NgModule({
  declarations: [AppComponent, PokemonListComponent],
  imports: [BrowserModule, HttpClientModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
