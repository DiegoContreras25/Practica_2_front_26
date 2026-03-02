# 🌍 Explorador de Países — Next.js

Aplicación web hecha con **Next.js (App Router) + TypeScript** que consume la API pública **REST Countries** para:

- Listar todos los países en la página principal.
- Buscar países por nombre en tiempo real.
- Navegar a una ruta dinámica con el detalle de cada país.
- Volver a la página principal desde la vista de detalle.

---

## ✅ Requisitos cubiertos

- Enrutado estático y dinámico con Next.js (`/` y `/country/[name]`)
- Componentes reutilizables (`CountryCard`, `CountriesExplorer`)
- Fetching de datos desde API REST
- Manejo de estado para el buscador (cliente)
- Navegación con `Link`
- Estilos con **CSS clásico** (CSS Modules + global)
- Responsive básico + hover en tarjetas

---

## 🧰 Tecnologías

- Next.js (App Router)
- TypeScript
- CSS Modules + `globals.css`
- REST Countries API

---

## 🚀 Cómo ejecutar el proyecto

1. Clona el repositorio:
```bash
git clone <URL_DEL_REPO>
cd <NOMBRE_DEL_PROYECTO>

Instala dependencias:

npm install

Arranca el entorno de desarrollo:

npm run dev

Abre en el navegador:

http://localhost:3000

🏗️ Build (Producción)
npm run build
npm start
🌐 API utilizada

REST Countries API

Listado (con campos específicos):

https://restcountries.com/v3.1/all?fields=name,flags

Detalle por nombre:

https://restcountries.com/v3.1/name/{name}?fields=name,flags,capital,region,subregion,population,languages

Nota: Para el detalle se usa el name.common en minúsculas como slug (/country/spain, /country/japan, etc.).


##Estructura del Proyecto:

src/
  app/
    page.tsx                       # Página principal (/)
    country/
      [name]/
        page.tsx                   # Detalle país (/country/[name])
        loading.tsx                # Loading
        error.tsx                  # Error boundary
        CountryDetail.module.css   # Estilos del detalle
    layout.tsx                     # Layout global
    globals.css                    # Estilos globales

  components/
    CountriesExplorer.tsx          # Buscador + grid de países (Client Component)
    CountriesExplorer.module.css
    CountryCard.tsx                # Tarjeta reutilizable del país
    CountryCard.module.css

  lib/
    restcountries.ts               # Funciones de fetch a la API
    slug.ts                        # helpers para slug encode/decode

  types/
    country.ts                     # Tipos TypeScript


    🧩 Funcionamiento
Página principal (/)

Hace fetch del listado de países (Server Component).

Pasa los datos a CountriesExplorer (Client Component) para poder filtrar en tiempo real.

Renderiza cada país con <CountryCard />.

Detalle de país (/country/[name])

Ruta dinámica obligatoria.

Carga los datos del país seleccionado desde la API.

Muestra: nombre oficial, bandera, capital, región, población e idiomas.

Incluye un botón visible para volver a la página principal.