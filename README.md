# 🎮 Free2Game — Buscador de juegos free-to-play

Aplicación web para descubrir y filtrar juegos free-to-play, construida con React, TypeScript y Vite. Consume la API pública de [FreeToGame](https://www.freetogame.com) y permite buscar por nombre y filtrar por categoría en tiempo real.

## ✨ Características

- **Búsqueda en tiempo real** por nombre del juego (filtrado en cliente).
- **Filtro por categoría** que vuelve a consultar la API (re-fetch con `useEffect` dependiente).
- **Manejo de estados** de carga y error para una experiencia robusta.
- **Paginación incremental** con botón "Cargar más".
- **Diseño responsivo** con CSS Grid que se adapta a cualquier pantalla.
- **Interfaz oscura** con tarjetas, degradados y animaciones de hover.

## 🛠️ Stack

- **React** — librería de interfaz
- **TypeScript** — tipado estático
- **Vite** — entorno de desarrollo y build
- **CSS** — estilos personalizados (Grid, variables, transiciones)
- **FreeToGame API** — fuente de datos

## 🚀 Cómo ejecutarlo localmente

```bash
# Clonar el repositorio
git clone https://github.com/doxeex/buscador-juegos.git
cd buscador-juegos

# Instalar dependencias
pnpm install

# Levantar el servidor de desarrollo
pnpm dev
```

## 📝 Créditos

Datos proporcionados por [FreeToGame](https://www.freetogame.com). Esta aplicación usa su API de forma gratuita respetando sus términos de uso, que requieren atribución a la fuente.

---

Desarrollado por [Ignacio Aguirre](https://github.com/doxeex)