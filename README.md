# Pokemon RxJS

Aplicación frontend desarrollada con Angular 19 y RxJS para consumir la PokeAPI y mostrar una lista interactiva de Pokémon con información detallada como tipos, habilidades e ID.

## Descripción general

Este proyecto demuestra un patrón común en Angular para trabajar con peticiones HTTP de forma reactiva. En lugar de realizar llamadas de forma tradicional y manual, se aprovecha RxJS para coordinar múltiples solicitudes y transformar la respuesta en datos listos para la vista.

La aplicación realiza lo siguiente:

- Solicita un listado inicial de Pokémon desde la PokeAPI.
- Por cada elemento del listado, obtiene sus detalles completos.
- Combina todas las peticiones mediante operadores de RxJS.
- Renderiza una tarjeta visual por cada Pokémon con su imagen y atributos.

## Tecnologías utilizadas

- Angular 19
- TypeScript
- RxJS 7
- Angular CLI
- HTML y SCSS

## Estructura del proyecto

- src/main.ts: punto de entrada de la aplicación.
- src/app/app.module.ts: módulo raíz que declara los componentes y carga el módulo HTTP.
- src/app/app.component.ts: componente raíz de la interfaz.
- src/app/features/pokemon-list/: módulo visual encargado de mostrar la lista de Pokémon.
- src/app/core/services/pokemon.service.ts: servicio encargado de consumir la API y preparar los datos.
- src/app/models/: interfaces TypeScript que representan las respuestas de la API.

## Flujo de funcionamiento

1. La aplicación inicia en src/main.ts.
2. Se carga AppModule, que declara AppComponent y PokemonListComponent.
3. El componente PokemonListComponent se ejecuta al iniciar.
4. Solicita los datos al servicio PokemonService.
5. El servicio obtiene el listado de Pokémon y luego consulta los detalles de cada uno.
6. El resultado se transforma en un arreglo de objetos con formato listo para renderizar.
7. La plantilla muestra una tarjeta por cada Pokémon.

## Cómo ejecutar el proyecto

Instala las dependencias:

```bash
npm install
```

Inicia el servidor de desarrollo:

```bash
npm start
```

Luego abre tu navegador en:

```text
http://localhost:4200/
```

## Construcción para producción

Para generar una build de producción:

```bash
npm run build
```

## Pruebas

Para ejecutar las pruebas unitarias:

```bash
npm test
```

## Documentación técnica por archivo

### src/main.ts
Punto de entrada de Angular. Aquí se inicializa el navegador y se arranca la aplicación con AppModule.

### src/app/app.module.ts
Define el módulo raíz de la aplicación. Registra los componentes, habilita el módulo de peticiones HTTP y declara el componente principal que se renderiza al iniciar.

### src/app/app.component.ts
Componente raíz de la aplicación. Actualmente actúa como contenedor simple y delega la vista principal al componente de listado de Pokémon.

### src/app/features/pokemon-list/pokemon-list.component.ts
Componente encargado de orquestar el ciclo de carga de datos. En el hook ngOnInit solicita la información al servicio y actualiza los estados de carga y error.

### src/app/features/pokemon-list/pokemon-list.component.html
Plantilla de presentación. Renderiza un mensaje de carga, un mensaje de error y una tarjeta por cada Pokémon obtenido.

### src/app/features/pokemon-list/pokemon-list.component.scss
Estilos visuales del listado. Define la distribución en tarjetas, colores, espaciado y efectos de hover.

### src/app/core/services/pokemon.service.ts
Servicio central del proyecto. Consume la API pública de Pokémon y transforma la respuesta en un modelo más útil para la interfaz.

### src/app/models/pokemon.ts
Representa la estructura de datos que usa la vista para mostrar un Pokémon.

### src/app/models/pokemon-detail.ts
Define la estructura de la respuesta detallada de la API, incluyendo sprites, tipos y habilidades.

### src/app/models/pokemon-list-response.ts
Modelo de la respuesta paginada del endpoint principal de Pokémon.

### src/app/models/pokemon-list-item.ts
Representa cada elemento del listado inicial de la API.

## Notas de arquitectura

El proyecto sigue un enfoque modular y simple:

- El servicio encapsula la lógica de acceso a datos.
- El componente se encarga de la lógica de presentación y ciclo de vida.
- Los modelos definen contratos claros para la información que se maneja.

Este diseño facilita la escalabilidad futura, por ejemplo para agregar paginación, filtros, búsqueda o detalle de Pokémon en una vista aparte.

## Sugerencias de mejora

Aunque el proyecto funciona correctamente, podrían añadirse mejoras como:

- Paginación para cargar más Pokémon.
- Búsqueda por nombre.
- Manejo de estados más robusto con loading skeletons.
- Cacheo de respuestas con RxJS.
- Separación de la lógica de negocio en más servicios o features.

> Este README fue elaborado para documentar el proyecto de forma clara y profesional sin alterar su lógica ni su comportamiento.
