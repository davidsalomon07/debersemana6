```markdown
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


```
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Reflexión sobre refactorización con custom hooks

Se agregó una pequeña abstracción basada en custom hooks para evitar duplicación de código al consumir la API `jsonplaceholder`:

- `src/hooks/useFetch.js`: hook genérico que centraliza la lógica de `fetch`, maneja `loading`, `error`, cancelación con `AbortController` y retorna una función `fetchData(url, options, store = true)` que devuelve el JSON y opcionalmente guarda el resultado.
- `src/hooks/usePosts.js`: hook específico para cargar la lista de posts usando `useFetch`.
- `src/hooks/usePostDetail.js`: hook encargado de cargar un post por `id` y su autor. Usa `useFetch` para obtener el post y luego el usuario, evitando sobrescribir el estado del post al pedir el usuario.

Ventajas y aprendizajes:

- Reutilización: la lógica de petición y manejo de estados está centralizada en `useFetch`.
- Cancelación: evitar fugas y resultados fuera de tiempo con `AbortController` en efectos.
- Flexibilidad: `fetchData(..., store = false)` permite hacer peticiones auxiliares (ej. obtener usuario) sin sobrescribir el `data` principal.
- Legibilidad: los componentes `ListaPosts` y `DetallePost` ahora son más declarativos y enfocados en la UI.

Cómo probar localmente:

1. Desde `codigo/semana6/conexion-api` instala dependencias e inicia Vite:

```powershell
cd "codigo/semana6/conexion-api"
npm install
npm run dev
```

2. Abrir la aplicación en el navegador que indique Vite y navegar a la lista de posts; hacer clic en un post para ver su detalle.

Subir a GitHub:

1. Inicializa el repo (si aún no está) y haz commit:

```powershell
git init
git add .
git commit -m "feat: add useFetch, usePosts, usePostDetail hooks; refactor components"
```

2. Crea un repo en GitHub y sigue las instrucciones para añadir el remoto y hacer push:

```powershell
git remote add origin https://github.com/<tu-usuario>/<tu-repo>.git
git branch -M main
git push -u origin main
```

