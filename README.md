# Rubén García Núñez · Portfolio (`Rub3ns1to.github.io`)

Portfolio personal estático diseñado para **GitHub Pages** (`https://rub3ns1to.github.io/`), orientado a un perfil híbrido de **Bases de Datos, Sistemas (ASIR) e Inteligencia Artificial / Big Data**.

Construido con **HTML5, CSS3 y JavaScript vanilla** (sin Node.js ni paso de compilación), con soporte bilingüe (**ES / EN**) y cambio de tema (**Oscuro / Claro**).

---

## Estructura del proyecto

```text
Rub3ns1to.github.io/
├── .nojekyll
├── .gitignore
├── 404.html
├── index.html
├── README.md
└── assets/
    ├── favicon.svg
    ├── css/
    │   └── styles.css
    └── js/
        ├── data.js      # Contenido bilingüe (perfil, proyectos, experiencia, educación, skills)
        └── main.js      # Renderizado, filtros, modal, cambio ES/EN, tema y sync opcional GitHub
```

---

## Cómo publicarlo en GitHub Pages

1. Entra en GitHub con tu cuenta **Rub3ns1to** y crea un repositorio público nuevo llamado exactamente **`Rub3ns1to.github.io`** (sin inicializar con README ni `.gitignore`).
2. Desde esta carpeta, sube el repositorio ya preparado:
   ```powershell
   git push -u origin main
   ```
3. En GitHub, abre **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
4. En 1–2 minutos tu portfolio estará publicado en **`https://rub3ns1to.github.io/`**.

---

## Cómo personalizarlo en 1 minuto

Toda la información editable está centralizada en `assets/js/data.js`:

- **Añadir tu enlace de LinkedIn:**
  Edita `profile.linkedinUrl` en `assets/js/data.js`, por ejemplo:
  ```js
  linkedinUrl: "https://www.linkedin.com/in/tu-usuario/"
  ```
  La tarjeta de LinkedIn aparecerá automáticamente en la sección de Contacto.

- **Usar una foto de perfil local:**
  Copia tu foto en `assets/img/avatar.jpg` y actualiza en `assets/js/data.js`:
  ```js
  avatarPath: "assets/img/avatar.jpg"
  ```
  Mientras esté vacío, el portfolio carga automáticamente tu avatar público de GitHub (con monograma `RGN` de respaldo si no hay conexión).

- **Activar el botón "Descargar CV":**
  Guarda tu PDF en `assets/cv/CV-Ruben-Garcia-Nunez.pdf` y actualiza en `assets/js/data.js`:
  ```js
  cvPdfPath: "assets/cv/CV-Ruben-Garcia-Nunez.pdf"
  ```

- **Añadir nuevos proyectos:**
  Agrega un objeto nuevo al array `projects` en `assets/js/data.js`. Los repositorios públicos adicionales de `github.com/Rub3ns1to` también se muestran automáticamente cuando la API pública de GitHub responde.

---

## Previsualización en local

Puedes abrir `index.html` directamente en el navegador o levantar un servidor estático rápido con Python:

```powershell
python -m http.server 8080
```

Y abrir `http://localhost:8080`.
