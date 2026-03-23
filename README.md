# @softour/global-fe-styles

Shared global front-end styles (tokens, fonts, resets, themes). Solo SCSS fuente; no hay paso de build: el proyecto que lo consuma compila el SASS.

## Uso

Instala el paquete en tu proyecto y en tu `app.scss` (o el entry SCSS que uses) añade:

```scss
@use '@softour/global-fe-styles';
```

El bundler de tu app (Vite, Webpack, etc.) debe tener soporte para SASS para compilar este import.

## Publicar nueva version
- Aplica los cambios
- Sube la version en el package.json
- Check registry apuntando a softour
- npm publish

## Estructura

```
src/
└── styles/
    ├── index.scss   # Entrada principal (agrupa tokens, fonts, resets, themes)
    ├── tokens.scss  # Variables CSS (colores, espaciado, etc.)
    ├── fonts.scss   # Tipografía y utilidades
    ├── resets.scss  # Resets base y estilos de #app
    └── themes.scss  # Temas claro/oscuro y variantes de marca
```

## Publicación

Publica en tu registry privado o enlaza en local:

```bash
# En este repo
npm link

# En tu app
npm link @softour/global-fe-styles
```

Luego en la app, en tu `app.scss`: `@use '@softour/global-fe-styles';`
