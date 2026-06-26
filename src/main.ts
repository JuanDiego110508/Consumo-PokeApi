import { platformBrowser } from '@angular/platform-browser';
import { AppModule } from './app/app.module';

/**
 * Punto de entrada de la aplicación Angular.
 * Inicializa el módulo principal y arranca la interfaz en el navegador.
 */
platformBrowser().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true,
})
  .catch(err => console.error(err));
