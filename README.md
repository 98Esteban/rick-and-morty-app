# Rick and Morty Character Explorer

Aplicacion frontend desarrollada con **React 18**, **GraphQL** y **React Router DOM** que permite explorar los personajes del universo de Rick and Morty consumiendo la API oficial de GraphQL.

## Demo

![React](https://img.shields.io/badge/React-18-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-blue?logo=typescript)
![GraphQL](https://img.shields.io/badge/GraphQL-Apollo_Client-E10098?logo=graphql)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-06B6D4?logo=tailwindcss)

---

## Requisitos Previos

- **Node.js** 16 o superior
- **npm** 8 o superior (viene incluido con Node.js)

## Instalacion y Ejecucion

```bash
# 1. Clonar el repositorio
git clone https://github.com/98Esteban/rick-and-morty-app.git

# 2. Entrar al directorio del proyecto
cd rick-and-morty-app

# 3. Instalar dependencias
npm install

# 4. Iniciar la aplicacion en modo desarrollo
npm start
```

La aplicacion se abrira automaticamente en [http://localhost:3000](http://localhost:3000).

## Scripts Disponibles

| Comando | Descripcion |
|---------|-------------|
| `npm start` | Inicia el servidor de desarrollo en `localhost:3000` |
| `npm test` | Ejecuta los tests con Jest y React Testing Library |
| `npm run build` | Genera el build optimizado de produccion en `/build` |

## Tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar sin modo watch (una sola vez)
npm test -- --watchAll=false

# Ejecutar con output detallado
npm test -- --watchAll=false --verbose
```

**4 suites de tests con 22 tests en total:**

| Suite | Tests | Cobertura |
|-------|-------|-----------|
| `CharacterCard.test.tsx` | 5 | Renderizado, link al detalle, favorito, soft-delete |
| `CommentSection.test.tsx` | 6 | Formulario, crear, listar y eliminar comentarios |
| `Header.test.tsx` | 5 | Titulo, busqueda, favoritos badge, navegacion |
| `Filters.test.tsx` | 7 | Campos de filtro, sort A-Z/Z-A, limpiar filtros |

---

## Tecnologias Utilizadas

| Tecnologia | Version | Proposito |
|------------|---------|-----------|
| [React](https://react.dev/) | 18.2.x | Libreria de UI con hooks |
| [TypeScript](https://www.typescriptlang.org/) | 4.9.x | Tipado estatico (strict mode) |
| [Apollo Client](https://www.apollographql.com/docs/react/) | 3.x | Cliente GraphQL con cache inteligente |
| [GraphQL](https://graphql.org/) | 16.x | Lenguaje de consultas para la API |
| [React Router DOM](https://reactrouter.com/) | 6.x | Enrutamiento del lado del cliente |
| [Tailwind CSS](https://tailwindcss.com/) | 3.x | Framework CSS utility-first |
| [React Testing Library](https://testing-library.com/react) | 14.x | Testing de componentes |

---

## API de Rick and Morty (GraphQL)

La aplicacion consume la API publica de Rick and Morty a traves de su endpoint GraphQL:

**Endpoint:** `https://rickandmortyapi.com/graphql`

**Documentacion oficial:** [https://rickandmortyapi.com/documentation/#graphql](https://rickandmortyapi.com/documentation/#graphql)

### Queries utilizadas

#### Obtener listado de personajes (con paginacion y filtros)

```graphql
query GetCharacters($page: Int, $filter: FilterCharacter) {
  characters(page: $page, filter: $filter) {
    info {
      count
      pages
      next
      prev
    }
    results {
      id
      name
      status
      species
      type
      gender
      image
      origin { name }
      location { name }
      episode { id, name, air_date, episode, created }
      created
    }
  }
}
```

**Variables de filtro disponibles:**

| Variable | Tipo | Ejemplo |
|----------|------|---------|
| `name` | `String` | `"Rick"` |
| `status` | `String` | `"Alive"`, `"Dead"`, `"unknown"` |
| `species` | `String` | `"Human"`, `"Alien"` |
| `gender` | `String` | `"Male"`, `"Female"`, `"Genderless"`, `"unknown"` |

#### Obtener detalle de un personaje

```graphql
query GetCharacter($id: ID!) {
  character(id: $id) {
    id
    name
    status
    species
    type
    gender
    image
    origin { id, name, type, dimension }
    location { id, name, type, dimension }
    episode { id, name, air_date, episode, created }
    created
  }
}
```

---

## Estructura del Proyecto

```
src/
├── components/              # Componentes reutilizables de UI
│   ├── CharacterCard.tsx    # Tarjeta individual de personaje
│   ├── CharacterList.tsx    # Lista con secciones (favoritos / otros)
│   ├── CommentSection.tsx   # Sistema de comentarios
│   ├── FilterModal.tsx      # Modal de filtros y ordenamiento
│   ├── Header.tsx           # Cabecera con busqueda y navegacion
│   ├── Pagination.tsx       # Paginacion numerada
│   ├── index.ts             # Barrel export
│   └── *.test.tsx           # Tests unitarios
├── context/                 # Estado global de la aplicacion
│   └── AppContext.tsx        # Context + useReducer + localStorage
├── graphql/                 # Capa de datos GraphQL
│   ├── client.ts            # Configuracion de Apollo Client
│   └── queries.ts           # Definiciones de queries GraphQL
├── pages/                   # Vistas asociadas a rutas
│   ├── HomePage.tsx          # Listado principal
│   ├── CharacterDetailPage.tsx # Detalle del personaje
│   ├── FavoritesPage.tsx     # Personajes favoritos
│   ├── DeletedPage.tsx       # Papelera (soft-delete)
│   └── index.ts             # Barrel export
├── types/                   # Definiciones de tipos TypeScript
│   └── index.ts
├── App.tsx                  # Configuracion de rutas y providers
├── index.tsx                # Punto de entrada de React
└── index.css                # Estilos globales + Tailwind
```

## Rutas de la Aplicacion

| Ruta | Componente | Descripcion |
|------|-----------|-------------|
| `/` | `HomePage` | Listado de personajes con busqueda, filtros y ordenamiento |
| `/character/:id` | `CharacterDetailPage` | Detalle completo del personaje con comentarios |
| `/favorites` | `FavoritesPage` | Personajes marcados como favoritos |
| `/deleted` | `DeletedPage` | Personajes eliminados (papelera) con opcion de restaurar |

---

## Funcionalidades

### Requisitos Obligatorios

- **Tarjetas de personajes** con nombre, imagen y especie
- **Responsive design** mobile-first con `position`, `Flexbox` y `CSS Grid`
- **Ordenamiento** A-Z y Z-A por nombre (botones en la pagina principal + modal de filtros)
- **Detalle del personaje** navegando con React Router DOM
- **Favoritos** con persistencia en localStorage
- **Comentarios** por personaje con autor y timestamp
- **Estilos** con Tailwind CSS

### Requisitos Opcionales

- **TypeScript** con strict mode habilitado
- **Soft-delete** de personajes con pagina de papelera y opcion de restaurar

### Manejo de Estado

La aplicacion utiliza **React Context + useReducer** para manejar:

| Estado | Descripcion | Persistencia |
|--------|-------------|--------------|
| `favorites` | IDs de personajes favoritos | localStorage |
| `deletedCharacters` | IDs de personajes eliminados (soft-delete) | localStorage |
| `comments` | Comentarios organizados por ID de personaje | localStorage |

---

## Tecnicas CSS Utilizadas

| Tecnica | Donde se usa |
|---------|-------------|
| **position: sticky** | Header fijo al hacer scroll |
| **position: fixed** | Modal de filtros con overlay |
| **position: absolute** | Boton de favorito sobre la imagen, badges |
| **Flexbox** | Layout de tarjetas, header, formularios |
| **CSS Grid** | Info del personaje, episodios, filtros de status/gender |

## Responsive Breakpoints

| Breakpoint | Ancho | Comportamiento |
|------------|-------|---------------|
| Default | < 640px | Layout movil (1 columna, elementos apilados) |
| `sm` | >= 640px | 2 columnas en grid, formularios horizontales |
| `md` | >= 768px | Ajustes de espaciado |
| `lg` | >= 1024px | Layouts expandidos |

---

## Recursos

- [Rick and Morty API - Documentacion](https://rickandmortyapi.com/documentation)
- [Rick and Morty API - GraphQL Playground](https://rickandmortyapi.com/graphql)
- [React 18 - Documentacion](https://react.dev/)
- [Tailwind CSS - Documentacion](https://tailwindcss.com/docs)
- [Apollo Client - Documentacion](https://www.apollographql.com/docs/react/)
