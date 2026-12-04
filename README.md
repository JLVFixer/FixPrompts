# FixPrompt — Personal AI Prompt Database

**In the GenAI era, every ask, every query, and every search is a prompt.**

The ones that actually work — refined through trial and error, containing your proprietary workflows — those are valuable. And most people store them in scattered notes, buried chat histories, or nowhere at all.

Cloud prompt managers exist, but they require uploading your prompts to someone else's server. Your sensitive instructions and strategies sitting on a platform you don't control.

**FixPrompt** is a private, self-hosted prompt library. Open source. No cloud. No accounts. No data leaving your machine.

> A lightweight, self-hosted web application for storing, searching, and managing your AI prompts across different platforms (ChatGPT, Claude, Perplexity, Gemini, etc.).

![FixPrompt Walkthrough](https://raw.githubusercontent.com/JLVFixer/FixPrompts/main/assets/fixprompt-walkthrough.gif)

> 🇪🇸 [Versión en español](#fixprompt--base-de-datos-personal-de-prompts-para-ia) más abajo.

---

## About This Fork

This is a fork of [bdharavathu/fixprompt](https://github.com/bdharavathu/fixprompt) with the following changes:

### Changes vs. upstream

| Change | Description |
|--------|-------------|
| 🌐 **Bilingual interface** | Full UI translation: **Spanish and English** (menus, modals, toasts, forms, placeholders). Spanish is the default language. The language affects only the interface — prompt content always stays as written. No language flash on page load. |
| ⚙️ **Server-side settings** | Settings are persisted on the backend via `GET/POST /api/settings` into `data/settings.json`. They survive across browsers and devices; `localStorage` is only kept as an offline fallback. |
| 🎨 **Custom color theming** | Pick a **primary** and **secondary** color in Settings; the entire UI palette (buttons, accents, badges, focus rings…) is derived from those two tokens, in both dark and light themes. Includes a WCAG AA contrast warning when the combination is not accessible (dismissible). |
| 🌗 **Dark / Light / System theme** | "System" mode follows your operating system preference (upstream only had a dark/light toggle). The theme is now persisted server-side. |
| 🖼️ **Theme-aware logo** | The header logo swaps automatically: black logo on light theme, white logo on dark theme. The logo itself is the site name. |
| ✨ **UI refinements** | Icon-only, color-coded action buttons with tooltips (download / edit / delete / copy), a compact centered search box, and streamlined modals (redundant Cancel/Close buttons removed). |
| 🇪🇸 **Unicode-safe names** | Prompt filenames and categories fully support Spanish characters: tildes (á é í ó ú), ñ, and other accents. |
| 🗂️ **Sample library included** | 10 sample prompts across 8 categories (analysis, coding, creative, instructions, productivity, writing); ready for first-use seeding. |
| 🏷️ **Rebrand** | Renamed from *siloprompts* to **FixPrompt** across code, config, docs, and assets. |

## Features

- ✏️ **Full CRUD** — Create, edit, delete prompts from the web UI
- 🔍 **Full-text search** with real-time results (`Ctrl+K` / `⌘K` shortcut)
- 📋 **One-click copy** to clipboard
- 🏷️ **Tags** — Cross-category organization with multi-select filtering
- ⭐ **Section-level favorites** — Bookmark specific prompts, not just files
- 🔄 **Sort** — By name, date modified, or size
- 📥 **Import/Export** — Upload and download `.md` prompt files
- 💾 **Backup All / Restore All** — One-click ZIP backup of the whole library; restore with *skip* or *overwrite* modes
- ⚙️ **Settings modal** — Theme, language, and colors with a single explicit Save action
- 🌐 **Bilingual UI** — Spanish (default) and English, switchable in Settings
- 🎨 **Custom color theming** — Primary/secondary color pickers with WCAG AA contrast check
- 🌗 **Dark/Light/System** — Glassmorphism theme, follows OS in system mode
- 🐳 **Docker-ready** with Kubernetes/Helm support
- 🔐 **Secure** — Path traversal protection, XSS escaping
- 💾 **100% local** — Markdown files, git-friendly, no database

## Quick Start

### pip (install from GitHub)

> This fork is **not published on PyPI**. The `fixprompt` name on PyPI does not exist; the old `siloprompts` package there is upstream's pre-rebrand code, without any of this fork's features. Install the fork directly from GitHub instead:

```bash
pip install git+https://github.com/JLVFixer/FixPrompts.git
fixprompt
```

Access at http://localhost:5000

Prompts are stored in `~/.fixprompt/prompts/` and settings in `~/.fixprompt/data/settings.json` by default.

```bash
# Custom port and prompts directory
fixprompt --port 5002 --prompts /path/to/prompts

# Open browser automatically
fixprompt --open

# Show version
fixprompt --version
```

### Docker

```bash
# Build the image from this fork
docker build -t fixprompt .

docker run -d -p 5002:5000 fixprompt
```

Access at http://localhost:5002

Optional: Mount your own prompts and data folders for persistence
```bash
docker run -d -p 5002:5000 -v ./prompts:/app/prompts -v ./data:/app/data fixprompt
```

### Docker Compose

```bash
git clone https://github.com/JLVFixer/FixPrompts.git
cd FixPrompts
docker-compose up -d

# Access at http://localhost:5002
```

The compose file builds the image locally and mounts `./prompts` (read-write) and `./data` (settings persistence), plus read-only mounts of static/templates for live UI edits.

### From Source

```bash
git clone https://github.com/JLVFixer/FixPrompts.git
cd FixPrompts
pip install -e ".[dev,server]"
fixprompt --port 5000 --prompts ./prompts --open
```

## Usage

1. **Browse** prompts by category in the sidebar or filter by tags
2. **Search** using keywords — press `Ctrl+K` (or `⌘K` on macOS) to focus search instantly
3. **Click** a prompt card → view sections → **Copy** with one click
4. **Favorite** individual sections with ☆ for quick access later
5. **Create** new prompts with "+ New Prompt" or **Import** existing `.md` files
6. **Edit** prompts — add, remove, reorder sections, manage tags
7. **Export** any prompt as a `.md` file, or **Backup All** to download the whole library as a ZIP
8. **Restore** a ZIP backup choosing to skip existing prompts or overwrite them
9. **Customize** — open ⚙️ Settings to switch theme (Dark/Light/System), language (Español/English), and brand colors
10. **Sort** prompts by name, date modified, or size
11. **Paste** into ChatGPT, Claude, Gemini, Perplexity, or any AI platform

## Settings

The ⚙️ **Settings** modal (gear button in the header) controls:

| Setting | Options | Storage |
|---------|---------|---------|
| Theme | Dark / Light / System | `data/settings.json` (server-side) |
| Language | Español (default) / English | `data/settings.json` (server-side) |
| Primary color | Any color (color picker) | `data/settings.json` (server-side) |
| Secondary color | Any color (color picker) | `data/settings.json` (server-side) |

- Settings are saved explicitly with the **Save** button and applied instantly on every client that loads the app.
- All UI color tokens are recalculated from the two base colors; if the combination fails WCAG AA contrast, a dismissible warning toast is shown.
- Export/import your settings as JSON from the Settings modal for backup or sharing.
- Language changes the interface only — prompts, categories, and tags keep their original language.

## Adding Prompts

### Via Web UI
Click "+ New Prompt", fill in the title, category, tags, and sections.

### Via Import
Click "↓ Import", select a `.md` file, choose a category, and upload.

### Via File System
Create a `.md` file in `prompts/<category>/` (categories and filenames support tildes and ñ):

```markdown
# My Custom Prompts
Tags: python, debugging

## Prompt Name

​```
Your prompt text here with [PLACEHOLDERS] for variables.
​```

## Another Prompt

​```
Another prompt...
​```
```

## API

```
GET    /api/prompts                      # List all prompts
GET    /api/prompts/<path>               # Get prompt details
POST   /api/prompts                      # Create prompt
PUT    /api/prompts/<path>               # Update prompt
DELETE /api/prompts/<path>               # Delete prompt
GET    /api/prompts/<path>/download      # Download .md file
POST   /api/prompts/import              # Import .md file
GET    /api/categories                   # List categories
GET    /api/tags                         # List tags with counts
GET    /api/search?q=<query>             # Search prompts
GET    /api/settings                     # Get app settings (theme, language, colors)
POST   /api/settings                     # Save app settings (persisted to data/settings.json)
GET    /health                           # Health check
```

## Kubernetes Deployment

```bash
helm install fixprompt ./helm/fixprompt
helm upgrade fixprompt ./helm/fixprompt
```

See `helm/fixprompt/values.yaml` for configuration: replicas, resources, ingress, TLS, persistent volumes.

## Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PROMPTS_DIR` | `~/.fixprompt/prompts` (pip) / `/app/prompts` (Docker) | Prompts storage directory |
| `DATA_DIR` | `~/.fixprompt/data` (pip) / `/app/data` (Docker) | Application data directory (settings live in `DATA_DIR/settings.json`) |
| `SECRET_KEY` | `dev-key-change-in-production` | Flask secret key |

> The port is set with the `--port` CLI flag (default 5000). In Docker the container always listens on 5000 — map it with `-p` or in the compose file.

### CLI Options

```
fixprompt [OPTIONS]

  --port PORT       Port to listen on (default: 5000)
  --host HOST       Host to bind to (default: 127.0.0.1)
  --prompts PATH    Prompts directory path
  --open            Open browser on start
  --version         Show version and exit
```

## Project Structure

```
FixPrompts/
├── src/fixprompt/           # Python package
│   ├── __init__.py            # Package entry point, version
│   ├── manager.py             # PromptManager (prompts + settings persistence)
│   ├── web.py                 # Flask app factory and API routes
│   ├── cli.py                 # CLI entry point
│   ├── __main__.py            # python -m fixprompt support
│   ├── default_prompts/       # Starter prompts (first-run seeding only)
│   ├── templates/             # HTML templates
│   └── static/                # CSS, JS, images (theme logos)
├── prompts/                 # Your prompts (markdown, git-friendly)
├── data/                    # App data (settings.json)
├── logo/                    # Logo assets (black/white/favicon)
├── assets/                  # Screenshots and walkthrough GIF
├── tests/                   # Test suite
├── helm/                    # Kubernetes Helm chart
├── pyproject.toml           # Package metadata
├── Dockerfile               # Container build
└── docker-compose.yml       # Local Docker setup
```

## Technology Stack

- **Backend:** Python 3.11, Flask 3.0, Gunicorn
- **Frontend:** Vanilla JavaScript, HTML5, CSS3
- **Storage:** Markdown files + JSON settings (no database)
- **Container:** Docker, Kubernetes with Helm
- **Package:** pip installable from GitHub (this fork is not published on PyPI)

## Roadmap

- [x] Prompt CRUD from web UI
- [x] Dark/Light mode
- [x] Tags for cross-category organization
- [x] Section-level favorites
- [x] Sort, Import/Export
- [x] ZIP backup/restore of the full library
- [x] Bilingual UI (Spanish/English)
- [x] Server-side settings persistence
- [x] Custom color theming with contrast check
- [ ] Additional languages
- [ ] Usage analytics
- [ ] Browser extension

## License

MIT License. Based on [fixprompt](https://github.com/bdharavathu/fixprompt) by bdharavathu.

---

**Happy Prompting!** 🚀

---

# FixPrompt — Base de Datos Personal de Prompts para IA

**En la era de la IA generativa, cada consulta, cada búsqueda y cada pedido es un prompt.**

Los que realmente funcionan —refinados a fuerza de prueba y error, con tus flujos de trabajo propios— son valiosos. Y la mayoría de la gente los guarda en notas dispersas, historiales de chat enterrados o directamente en ningún lado.

Existen gestores de prompts en la nube, pero exigen subir tus prompts al servidor de otro. Tus instrucciones y estrategias sensibles viviendo en una plataforma que no controlás.

**FixPrompt** es una biblioteca de prompts privada y auto-hospedada. Open source. Sin nube. Sin cuentas. Sin datos que salgan de tu máquina.

> Una aplicación web liviana y auto-hospedada para guardar, buscar y administrar tus prompts de IA en distintas plataformas (ChatGPT, Claude, Perplexity, Gemini, etc.).

![FixPrompt Walkthrough](https://raw.githubusercontent.com/JLVFixer/FixPrompts/main/assets/fixprompt-walkthrough.gif)

> 🇬🇧 [English version](#fixprompt--personal-ai-prompt-database) arriba.

---

## Sobre Este Fork

Este es un fork de [bdharavathu/fixprompt](https://github.com/bdharavathu/fixprompt) con los siguientes cambios:

### Cambios respecto al upstream

| Cambio | Descripción |
|--------|-------------|
| 🌐 **Interfaz bilingüe** | Traducción completa de la UI: **español e inglés** (menús, modales, toasts, formularios, placeholders). El español es el idioma por defecto. El idioma afecta solo la interfaz — el contenido de los prompts siempre queda como lo escribiste. Sin "flash" de inglés al cargar la página. |
| ⚙️ **Configuración en el servidor** | Las preferencias se persisten en el backend vía `GET/POST /api/settings` en `data/settings.json`. Sobreviven entre navegadores y dispositivos; `localStorage` queda solo como fallback offline. |
| 🎨 **Temas de color personalizables** | Elegís un color **primario** y uno **secundario** en Configuración; toda la paleta de la UI (botones, acentos, badges, focus…) se deriva de esos dos tokens, tanto en tema oscuro como claro. Incluye advertencia de contraste WCAG AA cuando la combinación no es accesible (descartable). |
| 🌗 **Tema Oscuro / Claro / Sistema** | El modo "Sistema" sigue la preferencia del sistema operativo (el upstream solo tenía interruptor oscuro/claro). El tema ahora se persiste en el servidor. |
| 🖼️ **Logo según el tema** | El logo del encabezado cambia solo: logo negro en tema claro, logo blanco en tema oscuro. El logo en sí es el nombre del sitio. |
| ✨ **Refinamientos de UI** | Botones de acción solo-icono con colores y tooltips (descargar / editar / eliminar / copiar), buscador compacto y centrado, y modales simplificados (se quitaron botones Cancelar/Cerrar redundantes). |
| 🇪🇸 **Nombres Unicode** | Los nombres de archivo de prompts y categorías soportan totalmente caracteres del español: tildes (á é í ó ú), ñ y demás acentos. |
| 🗂️ **Biblioteca de ejemplos incluida** | 10 prompts de ejemplo en 8 categorías (analysis, coding, creative, instructions, productivity, writing); listos para usar desde el primer arranque. |
| 🏷️ **Rebranding** | Renombrado de *siloprompts* a **FixPrompt** en todo el código, config, docs y assets. |

## Funciones

- ✏️ **CRUD completo** — Crear, editar y eliminar prompts desde la web
- 🔍 **Búsqueda de texto completo** con resultados en tiempo real (atajo `Ctrl+K` / `⌘K`)
- 📋 **Copiar con un clic** al portapapeles
- 🏷️ **Tags** — Organización transversal a categorías con filtrado multi-selección
- ⭐ **Favoritos por sección** — Marcar prompts específicos, no solo archivos
- 🔄 **Ordenar** — Por nombre, fecha de modificación o tamaño
- 📥 **Importar/Exportar** — Subir y descargar archivos `.md` de prompts
- 💾 **Backup Completo / Restaurar Todo** — Backup ZIP de toda la biblioteca con un clic; restauración en modo *omitir existentes* o *sobrescribir*
- ⚙️ **Modal de Configuración** — Tema, idioma y colores con una única acción explícita de guardado
- 🌐 **UI bilingüe** — Español (por defecto) e inglés, intercambiable en Configuración
- 🎨 **Temas de color personalizados** — Selectores de color primario/secundario con chequeo de contraste WCAG AA
- 🌗 **Oscuro/Claro/Sistema** — Tema glassmorphism, sigue al SO en modo sistema
- 🐳 **Listo para Docker** con soporte Kubernetes/Helm
- 🔐 **Seguro** — Protección contra path traversal, escape XSS
- 💾 **100% local** — Archivos Markdown, git-friendly, sin base de datos

## Inicio Rápido

### pip (instalar desde GitHub)

> Este fork **no está publicado en PyPI**. El nombre `fixprompt` no existe en PyPI; el viejo paquete `siloprompts` que sí está publicado es el código pre-rebranding del upstream, sin ninguna de las funciones de este fork. Instalá el fork directamente desde GitHub:

```bash
pip install git+https://github.com/JLVFixer/FixPrompts.git
fixprompt
```

Accedé en http://localhost:5000

Los prompts se guardan en `~/.fixprompt/prompts/` y la configuración en `~/.fixprompt/data/settings.json` por defecto.

```bash
# Puerto y directorio de prompts personalizados
fixprompt --port 5002 --prompts /ruta/a/prompts

# Abrir el navegador automáticamente
fixprompt --open

# Mostrar versión
fixprompt --version
```

### Docker

```bash
# Construir la imagen desde este fork
docker build -t fixprompt .

docker run -d -p 5002:5000 fixprompt
```

Accedé en http://localhost:5002

Opcional: montá tus carpetas de prompts y datos para persistencia
```bash
docker run -d -p 5002:5000 -v ./prompts:/app/prompts -v ./data:/app/data fixprompt
```

### Docker Compose

```bash
git clone https://github.com/JLVFixer/FixPrompts.git
cd FixPrompts
docker-compose up -d

# Accedé en http://localhost:5002
```

El compose construye la imagen localmente y monta `./prompts` (lectura-escritura) y `./data` (persistencia de settings), además de montajes de solo lectura de static/templates para editar la UI en vivo.

### Desde el Código Fuente

```bash
git clone https://github.com/JLVFixer/FixPrompts.git
cd FixPrompts
pip install -e ".[dev,server]"
fixprompt --port 5000 --prompts ./prompts --open
```

## Uso

1. **Navegá** los prompts por categoría en la barra lateral o filtrá por tags
2. **Buscá** por palabras clave — apretá `Ctrl+K` (o `⌘K` en macOS) para ir directo a la búsqueda
3. **Hacé clic** en una tarjeta → mirá las secciones → **Copiá** con un clic
4. **Marcá** secciones individuales con ☆ para acceder rápido más tarde
5. **Creá** prompts nuevos con "+ Nuevo Prompt" o **Importá** archivos `.md` existentes
6. **Editá** prompts — agregá, quitá y reordená secciones, administrá tags
7. **Exportá** cualquier prompt como `.md`, o **Backup Completo** para descargar toda la biblioteca en un ZIP
8. **Restaurá** un backup ZIP eligiendo omitir los prompts existentes o sobrescribirlos
9. **Personalizá** — abrí ⚙️ Configuración para cambiar tema (Oscuro/Claro/Sistema), idioma (Español/English) y colores
10. **Ordená** los prompts por nombre, fecha de modificación o tamaño
11. **Pegá** en ChatGPT, Claude, Gemini, Perplexity o cualquier plataforma de IA

## Configuración

El modal ⚙️ **Configuración** (botón de engranaje en el encabezado) controla:

| Ajuste | Opciones | Almacenamiento |
|--------|----------|----------------|
| Tema | Oscuro / Claro / Sistema | `data/settings.json` (en el servidor) |
| Idioma | Español (por defecto) / English | `data/settings.json` (en el servidor) |
| Color primario | Cualquier color (selector) | `data/settings.json` (en el servidor) |
| Color secundario | Cualquier color (selector) | `data/settings.json` (en el servidor) |

- Los ajustes se guardan explícitamente con el botón **Guardar** y se aplican al instante en cada cliente que carga la app.
- Todos los tokens de color de la UI se recalculan a partir de los dos colores base; si la combinación no pasa el contraste WCAG AA, se muestra un toast de advertencia descartable.
- Exportá/importá tu configuración como JSON desde el modal de Configuración para backup o uso compartido.
- El cambio de idioma afecta solo la interfaz — prompts, categorías y tags mantienen su idioma original.

## Agregar Prompts

### Desde la Web
Clic en "+ Nuevo Prompt", completá título, categoría, tags y secciones.

### Desde Importación
Clic en "↓ Importar", elegí un archivo `.md`, seleccioná una categoría y subilo.

### Desde el Sistema de Archivos
Creá un archivo `.md` en `prompts/<categoría>/` (categorías y nombres soportan tildes y ñ):

```markdown
# Mis Prompts Personalizados
Tags: python, debugging

## Nombre del Prompt

​```
Tu texto de prompt con [PLACEHOLDERS] para variables.
​```

## Otro Prompt

​```
Otro prompt...
​```
```

## API

```
GET    /api/prompts                      # Listar todos los prompts
GET    /api/prompts/<ruta>               # Detalle de un prompt
POST   /api/prompts                      # Crear prompt
PUT    /api/prompts/<ruta>               # Actualizar prompt
DELETE /api/prompts/<ruta>               # Eliminar prompt
GET    /api/prompts/<ruta>/download      # Descargar archivo .md
POST   /api/prompts/import               # Importar archivo .md
GET    /api/categories                   # Listar categorías
GET    /api/tags                         # Listar tags con conteos
GET    /api/search?q=<consulta>          # Buscar prompts
GET    /api/settings                     # Obtener configuración (tema, idioma, colores)
POST   /api/settings                     # Guardar configuración (persistida en data/settings.json)
GET    /health                           # Health check
```

## Despliegue en Kubernetes

```bash
helm install fixprompt ./helm/fixprompt
helm upgrade fixprompt ./helm/fixprompt
```

Mirá `helm/fixprompt/values.yaml` para la configuración: réplicas, recursos, ingress, TLS, volúmenes persistentes.

## Configuración

### Variables de Entorno

| Variable | Por defecto | Descripción |
|----------|-------------|-------------|
| `PROMPTS_DIR` | `~/.fixprompt/prompts` (pip) / `/app/prompts` (Docker) | Directorio de almacenamiento de prompts |
| `DATA_DIR` | `~/.fixprompt/data` (pip) / `/app/data` (Docker) | Directorio de datos de la app (los settings viven en `DATA_DIR/settings.json`) |
| `SECRET_KEY` | `dev-key-change-in-production` | Clave secreta de Flask |

> El puerto se configura con el flag `--port` de la CLI (default 5000). En Docker el contenedor siempre escucha en 5000 — mapealo con `-p` o en el compose.

### Opciones de la CLI

```
fixprompt [OPCIONES]

  --port PORT       Puerto de escucha (default: 5000)
  --host HOST       Host de enlace (default: 127.0.0.1)
  --prompts PATH    Ruta del directorio de prompts
  --open            Abrir el navegador al iniciar
  --version         Mostrar versión y salir
```

## Estructura del Proyecto

```
FixPrompts/
├── src/fixprompt/           # Paquete Python
│   ├── __init__.py            # Punto de entrada del paquete, versión
│   ├── manager.py             # PromptManager (prompts + persistencia de settings)
│   ├── web.py                 # App factory de Flask y rutas de la API
│   ├── cli.py                 # Punto de entrada de la CLI
│   ├── __main__.py            # Soporte python -m fixprompt
│   ├── default_prompts/       # Prompts iniciales (solo siembra del primer arranque)
│   ├── templates/             # Plantillas HTML
│   └── static/                # CSS, JS, imágenes (logos por tema)
├── prompts/                 # Tus prompts (markdown, git-friendly)
├── data/                    # Datos de la app (settings.json)
├── logo/                    # Assets de logo (negro/blanco/favicon)
├── assets/                  # Capturas y GIF de recorrido
├── tests/                   # Suite de tests
├── helm/                    # Helm chart de Kubernetes
├── pyproject.toml           # Metadatos del paquete
├── Dockerfile               # Build del contenedor
└── docker-compose.yml       # Setup Docker local
```

## Stack Tecnológico

- **Backend:** Python 3.11, Flask 3.0, Gunicorn
- **Frontend:** JavaScript vanilla, HTML5, CSS3
- **Almacenamiento:** Archivos Markdown + settings JSON (sin base de datos)
- **Contenedor:** Docker, Kubernetes con Helm
- **Paquete:** instalable vía pip desde GitHub (este fork no está publicado en PyPI)

## Roadmap

- [x] CRUD de prompts desde la web
- [x] Modo Oscuro/Claro
- [x] Tags para organización transversal
- [x] Favoritos por sección
- [x] Ordenar, Importar/Exportar
- [x] Backup/restauración ZIP de toda la biblioteca
- [x] UI bilingüe (español/inglés)
- [x] Persistencia de settings en el servidor
- [x] Temas de color personalizados con chequeo de contraste
- [ ] Más idiomas
- [ ] Analíticas de uso
- [ ] Extensión de navegador

## Licencia

Licencia MIT. Basado en [fixprompt](https://github.com/bdharavathu/fixprompt) de bdharavathu.

---

**¡Feliz prompting!** 🚀
