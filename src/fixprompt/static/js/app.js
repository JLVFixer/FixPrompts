// FixPrompt Web Application
// Frontend JavaScript

class FixPrompt {
    constructor() {
        this.prompts = [];
        this.categories = {};
        this.tags = {};
        this.currentFilter = 'all';
        this.activeTags = [];
        this.favorites = new Set();
        this.sortOrder = localStorage.getItem('fixprompt_sort') || 'name-asc';
        // --- Settings system (loaded async in init; defaults below for sync render) ---
        this.settings = null;
        this.i18n = {
            en: {
                'app.title': 'FixPrompt - AI Prompt Database',
                'app.tagline': 'Your Personal AI Prompt Library',
                'search.placeholder': "Search prompts... e.g., 'debug', 'blog post', 'security' (Ctrl+K)",
                'search.btn': 'Search',
                'search.clear': 'Clear',
                'search.results': 'Search Results',
                'filter.all': 'All',
                'filter.tags': 'Tags:',
                'sidebar.categories': 'Categories',
                'sidebar.loadingCategories': 'Loading categories...',
                'sidebar.stats': 'Stats',
                'sidebar.totalPrompts': 'Total Prompts:',
                'sidebar.totalCategories': 'Categories:',
                'prompts.all': 'All Prompts',
                'prompts.category': '{name} Prompts',
                'prompts.count': 'prompts',
                'sort.btn': 'Sort',
                'sort.nameAsc': 'Name (A-Z)',
                'sort.nameDesc': 'Name (Z-A)',
                'sort.modified': 'Recently Modified',
                'sort.size': 'Size',
                'import.btn': 'Import',
                'newPrompt.btn': '+ New Prompt',
                'modal.close': 'Close',
                'modal.download': 'Download',
                'modal.edit': 'Edit',
                'modal.delete': 'Delete',
                'modal.cancel': 'Cancel',
                'modal.save': 'Save',
                'modal.newPrompt': 'New Prompt',
                'modal.importPrompt': 'Import Prompt',
                'modal.restoreBackup': 'Restore from Backup',
                'modal.editPrompt': 'Edit: {path}',
                'form.title': 'Title',
                'form.category': 'Category',
                'form.newCategory': '+ New Category',
                'form.newCategoryName': 'New Category Name',
                'form.filename': 'Filename',
                'form.tags': 'Tags',
                'form.tagsPlaceholder': 'e.g., python, debugging, security (comma-separated)',
                'form.sections': 'Sections',
                'form.sectionTitle': 'Section Title',
                'form.sectionPrompt': 'Prompt',
                'form.addSection': '+ Add Section',
                'form.moveUp': 'Move up',
                'form.moveDown': 'Move down',
                'form.removeSection': 'Remove',
                'import.selectFile': 'Select .md File',
                'import.category': 'Category',
                'import.preview': 'Preview',
                'import.upload': 'Upload',
                'restore.selectFile': 'Select ZIP backup file',
                'restore.mode': 'If a prompt already exists:',
                'restore.skip': 'Skip existing (keep current)',
                'restore.overwrite': 'Overwrite with backup version',
                'restore.btn': 'Restore',
                'restore.errors': 'Errors',
                'tools.backup': 'Backup All',
                'tools.restore': 'Restore All',
                'tools.settings': 'Settings',
                'toast.copied': 'Copied to clipboard!',
                'toast.copyFail': 'Failed to copy. Please copy manually.',
                'toast.backupStarted': 'Backup download started',
                'toast.noFile': 'Please select a file',
                'toast.invalidFile': 'Only .md files are allowed',
                'toast.invalidZip': 'Only .zip files are allowed',
                'toast.selectZip': 'Please select a ZIP file',
                'toast.restoreError': 'Error restoring backup',
                'toast.importSuccess': 'Prompt imported successfully',
                'toast.importFail': 'Import failed',
                'toast.restoreSuccess': 'Restore complete',
                'toast.restoreFail': 'Restore failed',
                'toast.importError': 'Error importing prompt',
                'toast.saveSuccess': 'Prompt saved successfully',
                'toast.saveFail': 'Failed to save',
                'toast.deleteSuccess': 'Prompt deleted',
                'toast.deleteFail': 'Failed to delete',
                'toast.titleRequired': 'Title is required',
                'toast.categoryRequired': 'Category name is required',
                'toast.filenameRequired': 'Filename is required',
                'toast.sectionRequired': 'All sections need a title and prompt text',
                'toast.atLeastOneSection': 'Need at least one section',
                'toast.searchQuery': 'Please enter a search query',
                'toast.loadCategoriesFail': 'Error loading categories',
                'toast.loadPromptsFail': 'Error loading prompts',
                'toast.loadPromptFail': 'Error loading prompt',
                'toast.searchFail': 'Error performing search',
                'settings.title': 'Settings',
                'settings.appearance': 'Appearance',
                'settings.theme': 'Theme',
                'settings.themeDark': 'Dark',
                'settings.themeLight': 'Light',
                'settings.themeSystem': 'System',
                'settings.language': 'Language',
                'settings.langEn': 'English',
                'settings.langEs': 'Español',
                'settings.colors': 'Colors',
                'settings.primaryColor': 'Primary Color',
                'settings.secondaryColor': 'Secondary Color',
                'settings.primaryLabel': 'Primary',
                'settings.secondaryLabel': 'Secondary',
                'settings.primaryGlowLabel': 'Primary Glow',
                'settings.surfaceLabel': 'Surface',
                'settings.resetColors': 'Reset to Defaults (Red/Black)',
                'settings.advanced': 'Advanced',
                'settings.export': 'Export Settings',
                'settings.import': 'Import Settings',
                'settings.close': 'Close',
                'settings.save': 'Save Settings',
                'settings.saved': 'Settings saved',
                'prompt.sections': 'section(s)',
                'prompt.size': 'Size',
                'prompt.noSections': 'No prompt sections found in this file.',
                'prompt.favRemove': 'Remove from favorites',
                'prompt.favAdd': 'Add to favorites',
                'prompt.favCountTitle': '{n} favorited section(s)',
                'prompt.copy': 'Copy',
                'prompt.expand': 'Expand',
                'prompt.collapse': 'Collapse',
                'modal.loadingDetails': 'Loading prompt details...',
                'form.titlePlaceholder': 'e.g., Code Review Prompts',
                'form.filenamePlaceholder': 'e.g., my-prompts.md',
                'form.categoryPlaceholder': 'e.g., testing',
                'form.sectionTitlePlaceholder': 'e.g., General Code Review',
                'form.sectionPromptPlaceholder': 'You are an expert code reviewer. Review the following code for:\n- Bug risks and logic errors\n- Security vulnerabilities\n- Performance improvements\n- Code readability and best practices\n\nProvide specific, actionable feedback with examples.',
                'prompt.favorites': 'Favorites',
                'prompt.noFavorites': 'No favorite prompts yet. Open a prompt and click ★ on any section to favorite it.',
                'prompt.noPrompts': 'No prompts found',
                'prompt.loadingPrompts': 'Loading prompts...',
                'prompt.loadingFavorites': 'Loading favorites...',
                'prompt.details': 'Prompt Details',
                'prompt.loading': 'Loading...',
                'confirm.delete': 'Delete "{path}"? This cannot be undone.',
                'confirm.deleteCategory': 'Also delete the category folder if empty?',
                'settings.contrastWarning': 'Insufficient contrast for accessibility',
                'settings.contrastDismiss': 'Understood',
                'settings.invalidFile': 'Invalid settings file',
                'settings.exportImportDesc': 'Export/import settings as JSON for backup or sharing.'
            },
            es: {
                'app.title': 'FixPrompt - Base de Datos de Prompts IA',
                'app.tagline': 'Tu Biblioteca Personal de Prompts IA',
                'search.placeholder': "Buscar prompts... ej: 'debug', 'artículo', 'seguridad' (Ctrl+K)",
                'search.btn': 'Buscar',
                'search.clear': 'Limpiar',
                'search.results': 'Resultados de Búsqueda',
                'filter.all': 'Todos',
                'filter.tags': 'Etiquetas:',
                'sidebar.categories': 'Categorías',
                'sidebar.loadingCategories': 'Cargando categorías...',
                'sidebar.stats': 'Estadísticas',
                'sidebar.totalPrompts': 'Total de Prompts:',
                'sidebar.totalCategories': 'Categorías:',
                'prompts.all': 'Todos los Prompts',
                'prompts.category': 'Prompts de {name}',
                'prompts.count': 'prompts',
                'sort.btn': 'Ordenar',
                'sort.nameAsc': 'Nombre (A-Z)',
                'sort.nameDesc': 'Nombre (Z-A)',
                'sort.modified': 'Modificados Recientemente',
                'sort.size': 'Tamaño',
                'import.btn': 'Importar',
                'newPrompt.btn': '+ Nuevo Prompt',
                'modal.close': 'Cerrar',
                'modal.download': 'Descargar',
                'modal.edit': 'Editar',
                'modal.delete': 'Eliminar',
                'modal.cancel': 'Cancelar',
                'modal.save': 'Guardar',
                'modal.newPrompt': 'Nuevo Prompt',
                'modal.importPrompt': 'Importar Prompt',
                'modal.restoreBackup': 'Restaurar desde Backup',
                'modal.editPrompt': 'Editar: {path}',
                'form.title': 'Título',
                'form.category': 'Categoría',
                'form.newCategory': '+ Nueva Categoría',
                'form.newCategoryName': 'Nombre de la Nueva Categoría',
                'form.filename': 'Nombre de Archivo',
                'form.tags': 'Etiquetas',
                'form.tagsPlaceholder': 'ej: python, debugging, security (separadas por comas)',
                'form.sections': 'Secciones',
                'form.sectionTitle': 'Título de Sección',
                'form.sectionPrompt': 'Prompt',
                'form.addSection': '+ Añadir Sección',
                'form.moveUp': 'Subir',
                'form.moveDown': 'Bajar',
                'form.removeSection': 'Eliminar',
                'import.selectFile': 'Seleccionar archivo .md',
                'import.category': 'Categoría',
                'import.preview': 'Vista Previa',
                'import.upload': 'Subir',
                'restore.selectFile': 'Seleccionar archivo ZIP de backup',
                'restore.mode': 'Si un prompt ya existe:',
                'restore.skip': 'Omitir existentes (mantener actual)',
                'restore.overwrite': 'Sobrescribir con versión del backup',
                'restore.btn': 'Restaurar',
                'restore.errors': 'Errores',
                'tools.backup': 'Backup Completo',
                'tools.restore': 'Restaurar Todo',
                'tools.settings': 'Configuración',
                'toast.copied': '¡Copiado al portapapeles!',
                'toast.copyFail': 'Error al copiar. Copie manualmente.',
                'toast.backupStarted': 'Descarga de backup iniciada',
                'toast.noFile': 'Por favor seleccione un archivo',
                'toast.invalidFile': 'Solo se permiten archivos .md',
                'toast.invalidZip': 'Solo se permiten archivos .zip',
                'toast.selectZip': 'Por favor seleccione un archivo ZIP',
                'toast.restoreError': 'Error al restaurar backup',
                'toast.importSuccess': 'Prompt importado correctamente',
                'toast.importFail': 'Error al importar',
                'toast.restoreSuccess': 'Restauración completada',
                'toast.restoreFail': 'Error al restaurar',
                'toast.saveSuccess': 'Prompt guardado correctamente',
                'toast.saveFail': 'Error al guardar',
                'toast.deleteSuccess': 'Prompt eliminado',
                'toast.deleteFail': 'Error al eliminar',
                'toast.titleRequired': 'El título es obligatorio',
                'toast.categoryRequired': 'El nombre de categoría es obligatorio',
                'toast.filenameRequired': 'El nombre de archivo es obligatorio',
                'toast.sectionRequired': 'Todas las secciones necesitan título y texto',
                'toast.atLeastOneSection': 'Se necesita al menos una sección',
                'toast.searchQuery': 'Por favor ingrese un término de búsqueda',
                'toast.loadCategoriesFail': 'Error al cargar categorías',
                'toast.loadPromptsFail': 'Error al cargar prompts',
                'toast.loadPromptFail': 'Error al cargar el prompt',
                'toast.searchFail': 'Error al buscar',
                'toast.importError': 'Error al importar prompt',
                'settings.title': 'Configuración',
                'settings.appearance': 'Apariencia',
                'settings.theme': 'Tema',
                'settings.themeDark': 'Oscuro',
                'settings.themeLight': 'Claro',
                'settings.themeSystem': 'Sistema',
                'settings.language': 'Idioma',
                'settings.langEn': 'English',
                'settings.langEs': 'Español',
                'settings.colors': 'Colores',
                'settings.primaryColor': 'Color Primario',
                'settings.secondaryColor': 'Color Secundario',
                'settings.primaryLabel': 'Primario',
                'settings.secondaryLabel': 'Secundario',
                'settings.primaryGlowLabel': 'Brillo Primario',
                'settings.surfaceLabel': 'Superficie',
                'settings.resetColors': 'Restablecer a Predeterminados (Rojo/Negro)',
                'settings.advanced': 'Avanzado',
                'settings.export': 'Exportar Configuración',
                'settings.import': 'Importar Configuración',
                'settings.close': 'Cerrar',
                'settings.save': 'Guardar Ajustes',
                'settings.saved': 'Ajustes guardados',
                'prompt.sections': 'sección(es)',
                'prompt.size': 'Tamaño',
                'prompt.noSections': 'No se encontraron secciones en este archivo.',
                'prompt.favRemove': 'Quitar de favoritos',
                'prompt.favAdd': 'Agregar a favoritos',
                'prompt.favCountTitle': '{n} sección(es) favorita(s)',
                'prompt.copy': 'Copiar',
                'prompt.expand': 'Expandir',
                'prompt.collapse': 'Colapsar',
                'modal.loadingDetails': 'Cargando detalles del prompt...',
                'form.titlePlaceholder': 'ej: Prompts de Revisión de Código',
                'form.filenamePlaceholder': 'ej: mis-prompts.md',
                'form.categoryPlaceholder': 'ej: testing',
                'form.sectionTitlePlaceholder': 'ej: Revisión General de Código',
                'form.sectionPromptPlaceholder': 'Eres un revisor de código experto. Revisa el siguiente código considerando:\n- Riesgos de bugs y errores de lógica\n- Vulnerabilidades de seguridad\n- Mejoras de rendimiento\n- Legibilidad y buenas prácticas\n\nProporciona feedback específico y accionable con ejemplos.',
                'prompt.favorites': 'Favoritos',
                'prompt.noFavorites': 'Sin favoritos aún. Abra un prompt y haga clic en ★ en cualquier sección para agregarlo.',
                'prompt.noPrompts': 'No se encontraron prompts',
                'prompt.loadingPrompts': 'Cargando prompts...',
                'prompt.loadingFavorites': 'Cargando favoritos...',
                'prompt.details': 'Detalles del Prompt',
                'prompt.loading': 'Cargando...',
                'confirm.delete': '¿Eliminar "{path}"? No se puede deshacer.',
                'confirm.deleteCategory': '¿También eliminar la carpeta de categoría si queda vacía?',
                'settings.contrastWarning': 'Contraste insuficiente para accesibilidad',
                'settings.contrastDismiss': 'Entendido',
                'settings.invalidFile': 'Archivo de configuración inválido',
                'settings.exportImportDesc': 'Exportar/importar configuración como JSON para respaldo o uso compartido.'
            }
        };
        // Defaults síncronos + idioma guardado (localStorage) para evitar "flash" de inglés al primer paint.
        // init() → loadSettings() sobreescribe con el backend; si el idioma difiere, se retraduce justo después.
        this.settings = {
            theme: 'dark',
            language: 'es',
            colorPrimary: '#dc2626',
            colorSecondary: '#18181b',
            contrastWarningDismissed: false
        };
        try {
            const saved = JSON.parse(localStorage.getItem('fixprompt_settings') || '{}');
            if (saved.language) {
                this.settings.language = saved.language;
            }
        } catch { /* keep defaults */ }
        // Aplicar tema e idioma de forma síncrona: ningún texto inglés puede pintarse antes del primer await
        this.applySettings();
        this.init();
    }

    async init() {
        // Load settings first (backend → localStorage fallback → defaults)
        this.settings = await this.loadSettings();
        this.initSettings();
        this.loadFavorites();
        this.bindEvents();
        await this.loadCategories();
        await this.loadPrompts();
        await this.loadTags();
    }

    // --- Settings persistence ---
    async loadSettings() {
        const defaults = {
            theme: 'dark',
            language: 'es',
            colorPrimary: '#dc2626',
            colorSecondary: '#18181b',
            contrastWarningDismissed: false
        };
        const settingKeys = ['theme', 'language', 'colorPrimary', 'colorSecondary', 'contrastWarningDismissed'];

        // 1. Read localStorage (legacy / offline fallback)
        let local = {};
        try {
            local = JSON.parse(localStorage.getItem('fixprompt_settings') || '{}');
        } catch { local = {}; }
        const hasLocal = Object.keys(local).some(k => settingKeys.includes(k));

        // 2. Read backend
        let backend = null;
        try {
            const resp = await fetch('/api/settings');
            if (resp.ok) backend = await resp.json();
        } catch { /* backend unavailable */ }
        const hasBackend = backend && Object.keys(backend).some(k => settingKeys.includes(k));

        // 3. Migration: if localStorage has data and backend is empty, push local → backend
        if (hasLocal && !hasBackend) {
            try {
                const postResp = await fetch('/api/settings', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(local)
                });
                if (postResp.ok) {
                    backend = local;
                    localStorage.removeItem('fixprompt_settings');
                    return { ...defaults, ...local };
                }
            } catch { /* keep local data */ }
            return { ...defaults, ...local }; // backend unreachable: keep localStorage intact
        }

        // 4. Backend is the source of truth when available
        if (hasBackend) {
            localStorage.removeItem('fixprompt_settings');
            return { ...defaults, ...backend };
        }

        return defaults;
    }

    saveSettings() {
        localStorage.setItem('fixprompt_settings', JSON.stringify(this.settings));
        fetch('/api/settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(this.settings)
        }).catch(() => {});
    }

    // --- Color token engine ---
    recalculateColorTokens() {
        const p = this.settings.colorPrimary;
        const s = this.settings.colorSecondary;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

        const hexToRgb = (hex) => {
            const h = hex.replace('#', '');
            return {
                r: parseInt(h.slice(0, 2), 16),
                g: parseInt(h.slice(2, 4), 16),
                b: parseInt(h.slice(4, 6), 16)
            };
        };
        const rgbToHex = (r, g, b) => '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
        const shade = (hex, amt) => {
            const { r, g, b } = hexToRgb(hex);
            return rgbToHex(
                Math.max(0, Math.min(255, r + amt)),
                Math.max(0, Math.min(255, g + amt)),
                Math.max(0, Math.min(255, b + amt))
            );
        };
        const tint = (hex, amt) => {
            const { r, g, b } = hexToRgb(hex);
            return rgbToHex(
                Math.round(r + (255 - r) * amt),
                Math.round(g + (255 - g) * amt),
                Math.round(b + (255 - b) * amt)
            );
        };
        const alpha = (hex, a) => {
            const { r, g, b } = hexToRgb(hex);
            return `rgba(${r}, ${g}, ${b}, ${a})`;
        };

        const pDark = shade(p, -30);
        const pGlow = alpha(p, 0.3);
        const sDark = shade(s, -20);
        const sGlow = alpha(s, 0.25);
        const sTint20 = tint(s, 0.20);
        const sTint35 = tint(s, 0.35);
        const sTint40 = tint(s, 0.40);
        const sTint55 = tint(s, 0.55);
        const borderHover = alpha(p, 0.45);
        const surface = isDark ? sTint20 : '#ffffff';
        const surfaceElevated = isDark ? sTint40 : '#f5f5f5';
        const card = isDark ? alpha(s, 0.7) : 'rgba(0, 0, 0, 0.06)';
        const { r: sr, g: sg, b: sb } = hexToRgb(s);
        const border = isDark
            ? `rgba(${Math.round(sr + (255 - sr) * 0.4)}, ${Math.round(sg + (255 - sg) * 0.4)}, ${Math.round(sb + (255 - sb) * 0.4)}, 0.55)`
            : 'rgba(0, 0, 0, 0.12)';
        const textPrimary = isDark ? '#ffffff' : s;
        const textSecondary = isDark ? sTint55 : `rgba(${sr}, ${sg}, ${sb}, 0.65)`;
        const textMuted = isDark ? sTint35 : `rgba(${sr}, ${sg}, ${sb}, 0.45)`;
        const badgeBg = alpha(p, isDark ? 0.15 : 0.1);
        const badgeColor = isDark ? p : pDark;
        const bgImage = isDark
            ? `radial-gradient(ellipse at 20% 50%, ${alpha(p, 0.08)} 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, ${alpha(s, 0.06)} 0%, transparent 50%)`
            : `radial-gradient(ellipse at 20% 50%, ${alpha(p, 0.05)} 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, ${alpha(s, 0.04)} 0%, transparent 50%)`;

        const root = document.documentElement;
        const tokens = {
            '--color-primary': p,
            '--color-primary-dark': pDark,
            '--color-primary-glow': pGlow,
            '--color-secondary': s,
            '--color-secondary-dark': sDark,
            '--color-secondary-glow': sGlow,
            '--color-border': border,
            '--color-border-hover': borderHover,
            '--color-surface': surface,
            '--color-surface-elevated': surfaceElevated,
            '--color-card': card,
            '--color-text-primary': textPrimary,
            '--color-text-secondary': textSecondary,
            '--color-text-muted': textMuted,
            '--color-badge-bg': badgeBg,
            '--color-badge-color': badgeColor,
            '--color-bg-image': bgImage
        };
        Object.entries(tokens).forEach(([k, v]) => root.style.setProperty(k, v));

        // Contrast validation (WCAG AA 4.5:1) - dismissible warning
        const contrastWarnKey = 'contrastWarningDismissed';
        const alreadyDismissed = this.settings.contrastWarningDismissed === true;
        const check = (fg, bg) => {
            const getLum = (c) => {
                const { r, g, b } = hexToRgb(c);
                const rgb = [r, g, b].map(v => { v = v / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
                return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
            };
            const ratio = (Math.max(getLum(fg), getLum(bg)) + 0.05) / (Math.min(getLum(fg), getLum(bg)) + 0.05);
            return ratio;
        };
        const r1 = check(p, textPrimary);
        const r2 = check(s, textPrimary);
        const needsWarning = (r1 < 4.5 || r2 < 4.5);
        if (needsWarning && !alreadyDismissed) {
            this.showToast(this.t('settings.contrastWarning'), 'warning');
            const toast = document.getElementById('toast');
            const btn = document.createElement('button');
            btn.textContent = this.t('settings.contrastDismiss');
            btn.style.marginLeft = '10px';
            btn.onclick = () => {
                this.settings.contrastWarningDismissed = true;
                this.saveSettings();
                toast.classList.remove('show');
            };
            toast.appendChild(btn);
        }
    }

    // --- i18n helper ---
    t(key, params = {}) {
        const dict = this.i18n[this.settings.language] || this.i18n.en;
        let str = dict[key] || key;
        Object.entries(params).forEach(([k, v]) => { str = str.replace(new RegExp('{' + k + '}', 'g'), v); });
        return str;
    }

    // --- Apply all settings live ---
    applySettings() {
        let theme = this.settings.theme;
        if (theme === 'system') {
            theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }
        document.documentElement.setAttribute('data-theme', theme);
        this.updateThemeIcon(theme);
        document.documentElement.lang = this.settings.language;
        document.title = this.t('app.title');

        // Dynamic logo: white logo on dark theme, black logo on light theme
        const logoImg = document.getElementById('logoImg');
        if (logoImg) {
            logoImg.src = theme === 'dark'
                ? '/static/images/logo-white.png'
                : '/static/images/logo-black.png';
        }

        this.recalculateColorTokens();
        this.retranslateUI();
    }

    updateThemeIcon(theme) {
        // El botón de tema fue reemplazado por el botón de configuración rápida (⚙️)
        // El tema se cambia desde el modal de configuración
    }

    // --- Re-translate static UI elements ---
    retranslateUI() {
        // Auto-translate all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = this.t(key);
            if (!translation) return;
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translation;
            } else {
                el.textContent = translation;
            }
        });

        // Auto-translate title/tooltip attributes with data-i18n-title
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            const translation = this.t(key);
            if (translation) el.title = translation;
        });

        // Sort options (data-sort mapped to i18n keys)
        document.querySelectorAll('.sort-option').forEach(btn => {
            const map = { 'name-asc': 'sort.nameAsc', 'name-desc': 'sort.nameDesc', 'modified': 'sort.modified', 'size': 'sort.size' };
            if (map[btn.dataset.sort]) btn.textContent = this.t(map[btn.dataset.sort]);
        });
        // Favorites sidebar item
        const favItem = document.querySelector('.category-item[data-category="__favorites__"] .category-name');
        if (favItem) favItem.textContent = `★ ${this.t('prompt.favorites')}`;
        // View title
        const viewTitle = document.getElementById('viewTitle');
        if (viewTitle) viewTitle.textContent = this.currentFilter === 'all' ? this.t('prompts.all') : viewTitle.textContent;
        // Sort toggle title
        const sortToggle = document.getElementById('sortToggle');
        if (sortToggle) sortToggle.title = this.t('sort.btn');
    }

    initSettings() {
        this.applySettings();
        if (this.settings.theme === 'system') {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
                if (this.settings.theme === 'system') this.applySettings();
            });
        }
    }

    // --- Settings Modal ---
    openSettingsModal() {
        const modal = document.getElementById('promptModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        const modalActions = document.getElementById('modalActions');

        modalTitle.textContent = this.t('settings.title');
        modalActions.innerHTML = `
            <button class="modal-action-btn save-btn" id="settingsSaveBtn">${this.t('settings.save')}</button>
            <button class="modal-action-btn save-btn" id="settingsExportBtn">${this.t('settings.export')}</button>
            <button class="modal-action-btn save-btn" id="settingsImportBtn">${this.t('settings.import')}</button>
        `;

        modalBody.innerHTML = `
            <div class="settings-panel">
                <section class="settings-section">
                    <h3>${this.t('settings.appearance')}</h3>
                    <div class="form-group">
                        <label class="form-label">${this.t('settings.theme')}</label>
                        <select class="form-select" id="settingTheme">
                            <option value="dark" ${this.settings.theme === 'dark' ? 'selected' : ''}>${this.t('settings.themeDark')}</option>
                            <option value="light" ${this.settings.theme === 'light' ? 'selected' : ''}>${this.t('settings.themeLight')}</option>
                            <option value="system" ${this.settings.theme === 'system' ? 'selected' : ''}>${this.t('settings.themeSystem')}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">${this.t('settings.language')}</label>
                        <select class="form-select" id="settingLanguage">
                            <option value="en" ${this.settings.language === 'en' ? 'selected' : ''}>${this.t('settings.langEn')}</option>
                            <option value="es" ${this.settings.language === 'es' ? 'selected' : ''}>${this.t('settings.langEs')}</option>
                        </select>
                    </div>
                </section>
                <section class="settings-section">
                    <h3>${this.t('settings.colors')}</h3>
                    <div class="form-row">
                        <div class="form-group" style="flex:1">
                            <label class="form-label">${this.t('settings.primaryColor')}</label>
                            <input type="color" class="form-input" id="settingPrimaryColor" value="${this.settings.colorPrimary}" style="height:44px; padding:4px;">
                        </div>
                        <div class="form-group" style="flex:1">
                            <label class="form-label">${this.t('settings.secondaryColor')}</label>
                            <input type="color" class="form-input" id="settingSecondaryColor" value="${this.settings.colorSecondary}" style="height:44px; padding:4px;">
                        </div>
                    </div>
                    <button type="button" class="modal-action-btn cancel-btn" id="resetColorsBtn" style="margin-top:8px; width:100%">${this.t('settings.resetColors')}</button>
                    <div class="color-preview" id="colorPreview" style="margin-top:12px; padding:12px; border-radius:8px; border:1px solid var(--border); background:var(--card-bg); display:flex; gap:16px; flex-wrap:wrap">
                        <div style="flex:1; min-width:120px">
                            <div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; margin-bottom:4px">${this.t('settings.primaryLabel')}</div>
                            <div id="previewPrimary" style="width:100%; height:40px; border-radius:6px; border:1px solid var(--border)"></div>
                            <div style="font-size:0.75rem; color:var(--text-muted); margin-top:4px; font-family:monospace" id="previewPrimaryHex"></div>
                        </div>
                        <div style="flex:1; min-width:120px">
                            <div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; margin-bottom:4px">${this.t('settings.secondaryLabel')}</div>
                            <div id="previewSecondary" style="width:100%; height:40px; border-radius:6px; border:1px solid var(--border)"></div>
                            <div style="font-size:0.75rem; color:var(--text-muted); margin-top:4px; font-family:monospace" id="previewSecondaryHex"></div>
                        </div>
                        <div style="flex:1; min-width:120px">
                            <div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; margin-bottom:4px">${this.t('settings.primaryGlowLabel')}</div>
                            <div id="previewPrimaryGlow" style="width:100%; height:40px; border-radius:6px; border:1px solid var(--border)"></div>
                        </div>
                        <div style="flex:1; min-width:120px">
                            <div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; margin-bottom:4px">${this.t('settings.surfaceLabel')}</div>
                            <div id="previewSurface" style="width:100%; height:40px; border-radius:6px; border:1px solid var(--border)"></div>
                        </div>
                    </div>
                </section>
                <input type="file" id="settingsImportFile" accept=".json" style="display:none">
            </div>
        `;

        modal.classList.add('active');

        const updatePreview = () => {
            const p = document.getElementById('settingPrimaryColor').value;
            const s = document.getElementById('settingSecondaryColor').value;
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const shade = (hex, amt) => {
                const h = hex.replace('#', '');
                const r = Math.max(0, Math.min(255, parseInt(h.slice(0,2),16) + amt));
                const g = Math.max(0, Math.min(255, parseInt(h.slice(2,4),16) + amt));
                const b = Math.max(0, Math.min(255, parseInt(h.slice(4,6),16) + amt));
                return '#' + [r,g,b].map(x => x.toString(16).padStart(2,'0')).join('');
            };
            const tint = (hex, amt) => {
                const h = hex.replace('#', '');
                const r = Math.round(parseInt(h.slice(0,2),16) + (255 - parseInt(h.slice(0,2),16)) * amt);
                const g = Math.round(parseInt(h.slice(2,4),16) + (255 - parseInt(h.slice(2,4),16)) * amt);
                const b = Math.round(parseInt(h.slice(4,6),16) + (255 - parseInt(h.slice(4,6),16)) * amt);
                return '#' + [r,g,b].map(x => x.toString(16).padStart(2,'0')).join('');
            };
            const alpha = (hex, a) => {
                const h = hex.replace('#', '');
                return `rgba(${parseInt(h.slice(0,2),16)}, ${parseInt(h.slice(2,4),16)}, ${parseInt(h.slice(4,6),16)}, ${a})`;
            };
            const sTint20 = tint(s, 0.20);
            document.getElementById('previewPrimary').style.background = p;
            document.getElementById('previewPrimaryHex').textContent = p;
            document.getElementById('previewSecondary').style.background = s;
            document.getElementById('previewSecondaryHex').textContent = s;
            document.getElementById('previewPrimaryGlow').style.background = alpha(p, 0.3);
            document.getElementById('previewSurface').style.background = isDark ? sTint20 : '#ffffff';
        };
        updatePreview();
        document.getElementById('settingPrimaryColor').addEventListener('input', updatePreview);
        document.getElementById('settingSecondaryColor').addEventListener('input', updatePreview);

        document.getElementById('settingTheme').addEventListener('change', (e) => {
            this.settings.theme = e.target.value;
            this.applySettings();
            updatePreview();
        });

        document.getElementById('settingLanguage').addEventListener('change', (e) => {
            this.settings.language = e.target.value;
            this.applySettings();
        });

        let colorTimer;
        const applyColorsLive = () => {
            this.settings.colorPrimary = document.getElementById('settingPrimaryColor').value;
            this.settings.colorSecondary = document.getElementById('settingSecondaryColor').value;
            this.recalculateColorTokens();
        };
        document.getElementById('settingPrimaryColor').addEventListener('input', () => {
            clearTimeout(colorTimer);
            colorTimer = setTimeout(applyColorsLive, 100);
        });
        document.getElementById('settingSecondaryColor').addEventListener('input', () => {
            clearTimeout(colorTimer);
            colorTimer = setTimeout(applyColorsLive, 100);
        });

        document.getElementById('resetColorsBtn').addEventListener('click', () => {
            this.settings.colorPrimary = '#dc2626';
            this.settings.colorSecondary = '#18181b';
            document.getElementById('settingPrimaryColor').value = this.settings.colorPrimary;
            document.getElementById('settingSecondaryColor').value = this.settings.colorSecondary;
            applyColorsLive();
            updatePreview();
        });

        document.getElementById('settingsExportBtn').addEventListener('click', () => {
            const blob = new Blob([JSON.stringify(this.settings, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'fixprompt-settings.json';
            a.click();
            URL.revokeObjectURL(url);
            this.showToast(this.t('settings.export'), 'success');
        });

        document.getElementById('settingsImportBtn').addEventListener('click', () => {
            document.getElementById('settingsImportFile').click();
        });
        document.getElementById('settingsImportFile').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                try {
                    const imported = JSON.parse(ev.target.result);
                    this.settings = { ...this.settings, ...imported };
                    this.saveSettings();
                    this.applySettings();
                    this.openSettingsModal();
                    this.showToast(this.t('settings.import'), 'success');
                } catch {
                    this.showToast(this.t('settings.invalidFile'), 'error');
                }
            };
            reader.readAsText(file);
        });

        document.getElementById('settingsSaveBtn').addEventListener('click', () => {
            // Collect current values from the form controls
            this.settings.theme = document.getElementById('settingTheme').value;
            this.settings.language = document.getElementById('settingLanguage').value;
            this.settings.colorPrimary = document.getElementById('settingPrimaryColor').value;
            this.settings.colorSecondary = document.getElementById('settingSecondaryColor').value;
            this.applySettings();
            this.saveSettings();
            this.showToast(this.t('settings.saved'), 'success');
        });
    }
    // Favorites
    loadFavorites() {
        try {
            const saved = localStorage.getItem('fixprompt_favorites') || '[]';
            const parsed = JSON.parse(saved);
            // Only keep section-level keys (must contain #)
            this.favorites = new Set(parsed.filter(key => key.includes('#')));
            if (this.favorites.size !== parsed.length) this.saveFavorites();
        } catch { this.favorites = new Set(); }
    }

    saveFavorites() {
        localStorage.setItem('fixprompt_favorites', JSON.stringify([...this.favorites]));
    }

    toggleFavorite(favKey) {
        if (this.favorites.has(favKey)) {
            this.favorites.delete(favKey);
        } else {
            this.favorites.add(favKey);
        }
        this.saveFavorites();
        this.renderCategories();
        // Re-render prompt cards so the ★ indicator updates live
        if (this.currentFilter !== '__favorites__') {
            this.applyFilters();
        }
    }

    getFavoriteKey(path, sectionIndex) {
        return `${path}#${sectionIndex}`;
    }

    getFavoriteCountForFile(path) {
        let count = 0;
        for (const key of this.favorites) {
            if (key.startsWith(path + '#')) count++;
        }
        return count;
    }

    filterByFavorites() {
        this.currentFilter = '__favorites__';
        document.querySelectorAll('.category-item').forEach(item => {
            item.classList.toggle('active', item.dataset.category === '__favorites__');
        });
        document.querySelectorAll('.pill[data-category]').forEach(pill => {
            pill.classList.remove('active');
        });
        document.getElementById('viewTitle').textContent = this.t('prompt.favorites');
        document.getElementById('searchResults').style.display = 'none';
        document.getElementById('promptsList').style.display = 'grid';
        this.renderFavoritesSections();
    }

    async renderFavoritesSections() {
        const promptsList = document.getElementById('promptsList');

        if (this.favorites.size === 0) {
            promptsList.innerHTML = '<div class="loading">No favorite prompts yet. Open a prompt and click ☆ on any section to favorite it.</div>';
            document.getElementById('promptCount').textContent = 0;
            return;
        }

        promptsList.innerHTML = `<div class="loading">${this.t('prompt.loadingFavorites')}</div>`;

        // Group favorites by file path
        const byFile = {};
        for (const key of this.favorites) {
            const hashIdx = key.lastIndexOf('#');
            if (hashIdx < 0) continue;
            const path = key.substring(0, hashIdx);
            const sectionIdx = parseInt(key.substring(hashIdx + 1));
            if (!byFile[path]) byFile[path] = [];
            byFile[path].push(sectionIdx);
        }

        // Fetch each file and extract the favorited sections
        const cards = [];
        for (const [path, indices] of Object.entries(byFile)) {
            try {
                const response = await fetch(`/api/prompts/${path}`);
                if (!response.ok) continue;
                const data = await response.json();
                for (const idx of indices) {
                    const section = data.sections[idx];
                    if (!section) continue;
                    const favKey = this.getFavoriteKey(path, idx);
                    cards.push(`
                        <div class="prompt-card favorite-section-card" data-path="${path}" data-section="${idx}">
                            <button class="favorite-btn active" data-favkey="${favKey}" title="Remove from favorites">★</button>
                            <span class="prompt-category">${path}</span>
                            <h3 class="prompt-title">${section.title}</h3>
                            <div class="prompt-text favorite-preview">${this.escapeHtml(section.prompt.substring(0, 150))}${section.prompt.length > 150 ? '...' : ''}</div>
                        </div>
                    `);
                }
            } catch (e) {
                console.error(`Error loading favorites from ${path}:`, e);
            }
        }

        if (cards.length === 0) {
            promptsList.innerHTML = '<div class="loading">No favorite prompts found.</div>';
            document.getElementById('promptCount').textContent = 0;
            return;
        }

        promptsList.innerHTML = cards.join('');
        document.getElementById('promptCount').textContent = cards.length;

        // Click card to open the file detail
        document.querySelectorAll('.favorite-section-card').forEach(card => {
            card.addEventListener('click', () => {
                this.showPromptDetail(card.dataset.path);
            });
        });

        // Unfavorite button
        document.querySelectorAll('.favorite-section-card .favorite-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleFavorite(btn.dataset.favkey);
                this.renderFavoritesSections();
            });
        });
    }

    // Tags
    async loadTags() {
        try {
            const response = await fetch('/api/tags');
            this.tags = await response.json();
            this.renderTags();
        } catch (error) {
            console.error('Error loading tags:', error);
        }
    }

    renderTags() {
        const tagFilter = document.getElementById('tagFilter');
        if (!tagFilter) return;
        const sortedTags = Object.entries(this.tags).sort((a, b) => a[0].localeCompare(b[0]));
        if (sortedTags.length === 0) {
            tagFilter.style.display = 'none';
            return;
        }
        tagFilter.style.display = 'flex';
        tagFilter.innerHTML = '<span class="tag-filter-label">Tags:</span>' +
            sortedTags.map(([tag, count]) => `
                <button class="tag-filter-pill ${this.activeTags.includes(tag) ? 'active' : ''}" data-tag="${tag}">
                    ${tag} <span class="tag-count">${count}</span>
                </button>
            `).join('');

        tagFilter.querySelectorAll('.tag-filter-pill').forEach(btn => {
            btn.addEventListener('click', () => this.toggleTagFilter(btn.dataset.tag));
        });
    }

    toggleTagFilter(tag) {
        const idx = this.activeTags.indexOf(tag);
        if (idx >= 0) {
            this.activeTags.splice(idx, 1);
        } else {
            this.activeTags.push(tag);
        }
        this.renderTags();
        this.applyFilters();
    }

    applyFilters() {
        // Favorites view is handled separately
        if (this.currentFilter === '__favorites__') {
            this.renderFavoritesSections();
            return;
        }

        // Update clear button visibility
        const clearBtn = document.getElementById('clearBtn');
        if (this.currentFilter !== 'all' || this.activeTags.length > 0) {
            clearBtn.style.display = 'inline-block';
        } else {
            clearBtn.style.display = 'none';
        }

        let filtered = this.prompts;

        // Category filter
        if (this.currentFilter !== 'all') {
            filtered = filtered.filter(p => p.category === this.currentFilter);
        }

        // Tag filter (AND logic)
        if (this.activeTags.length > 0) {
            filtered = filtered.filter(p =>
                this.activeTags.every(tag => (p.tags || []).includes(tag))
            );
        }

        filtered = this.sortPrompts(filtered);
        this.renderPrompts(filtered);
    }

    sortPrompts(prompts) {
        const sorted = [...prompts];
        switch (this.sortOrder) {
            case 'name-asc': sorted.sort((a, b) => a.title.localeCompare(b.title)); break;
            case 'name-desc': sorted.sort((a, b) => b.title.localeCompare(a.title)); break;
            case 'modified': sorted.sort((a, b) => new Date(b.modified) - new Date(a.modified)); break;
            case 'size': sorted.sort((a, b) => b.size - a.size); break;
        }
        return sorted;
    }



    bindEvents() {
        // Search
        document.getElementById('searchBtn').addEventListener('click', () => this.handleSearch());
        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSearch();
        });
        document.getElementById('clearBtn').addEventListener('click', () => this.clearSearch());

        // Modal
        document.getElementById('modalClose').addEventListener('click', () => this.closeModal());
        document.getElementById('promptModal').addEventListener('click', (e) => {
            if (e.target.id === 'promptModal') this.closeModal();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeModal();
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                document.getElementById('searchInput').focus();
            }
        });

        // Category pills scroll fade
        const pillsContainer = document.getElementById('categoryFilter');
        const pillsWrapper = document.getElementById('categoryPillsWrapper');
        if (pillsContainer && pillsWrapper) {
            pillsContainer.addEventListener('scroll', () => {
                const atEnd = pillsContainer.scrollLeft + pillsContainer.clientWidth >= pillsContainer.scrollWidth - 10;
                pillsWrapper.classList.toggle('scrolled-end', atEnd);
            });
        }

        // Sidebar categories scroll fade
        const catList = document.getElementById('categoriesList');
        const catWrapper = document.getElementById('categoriesListWrapper');
        if (catList && catWrapper) {
            catList.addEventListener('scroll', () => {
                const atEnd = catList.scrollTop + catList.clientHeight >= catList.scrollHeight - 10;
                catWrapper.classList.toggle('scrolled-end', atEnd);
            });
        }

        // Quick settings (replaces theme toggle) - opens the settings modal
        document.getElementById('quickSettingsBtn').addEventListener('click', () => {
            this.openSettingsModal();
        });

        // Sort dropdown
        const sortToggle = document.getElementById('sortToggle');
        const sortDropdown = document.getElementById('sortDropdown');
        sortToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sortDropdown.style.display = sortDropdown.style.display === 'none' ? 'block' : 'none';
        });
        sortDropdown.querySelectorAll('.sort-option').forEach(btn => {
            if (btn.dataset.sort === this.sortOrder) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.sortOrder = btn.dataset.sort;
                localStorage.setItem('fixprompt_sort', this.sortOrder);
                sortDropdown.querySelectorAll('.sort-option').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                sortDropdown.style.display = 'none';
                this.applyFilters();
            });
        });
        document.addEventListener('click', () => { sortDropdown.style.display = 'none'; });

        // New Prompt button
        document.getElementById('newPromptBtn').addEventListener('click', () => this.showCreateForm());

        // Import button
        document.getElementById('importBtn').addEventListener('click', () => this.showImportForm());

        // Tools menu (Backup & Restore)
        const toolsBtn = document.getElementById('toolsMenuBtn');
        const toolsDropdown = document.getElementById('toolsDropdown');
        if (toolsBtn && toolsDropdown) {
            toolsBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toolsDropdown.classList.toggle('active');
            });
            document.addEventListener('click', () => toolsDropdown.classList.remove('active'));

            document.getElementById('backupBtn').addEventListener('click', () => {
                toolsDropdown.classList.remove('active');
                this.backupAll();
            });
            document.getElementById('restoreBtn').addEventListener('click', () => {
                toolsDropdown.classList.remove('active');
                this.showRestoreForm();
            });
            document.getElementById('settingsBtn').addEventListener('click', () => {
                toolsDropdown.classList.remove('active');
                this.openSettingsModal();
            });
        }
    }

    async loadCategories() {
        try {
            const response = await fetch('/api/categories');
            this.categories = await response.json();

            this.renderCategories();
            this.updateStats();
        } catch (error) {
            console.error('Error loading categories:', error);
            this.showToast(this.t('toast.loadCategoriesFail'), 'error');
        }
    }

    async loadPrompts() {
        try {
            const response = await fetch('/api/prompts');
            this.prompts = await response.json();

            this.renderPrompts();
            this.updateStats();
        } catch (error) {
            console.error('Error loading prompts:', error);
            this.showToast(this.t('toast.loadPromptsFail'), 'error');
        }
    }

    renderCategories() {
        const categoriesList = document.getElementById('categoriesList');
        const categoryFilter = document.getElementById('categoryFilter');
        const categoryPills = categoryFilter ? categoryFilter.querySelector('.category-pills') : null;
        const categoryCount = document.getElementById('categoryCount');

        if (!categoriesList) return;

        categoriesList.innerHTML = '';

        // Filter pills (optional: only if the pills container still exists)
        if (categoryPills) {
            categoryPills.innerHTML = '';
            const allPill = document.createElement('button');
            allPill.className = 'pill active';
            allPill.dataset.category = 'all';
            allPill.textContent = this.t('filter.all');
            allPill.addEventListener('click', () => this.filterByCategory('all'));
            categoryPills.appendChild(allPill);
        }

        // Favorites sidebar item
        const favItem = document.createElement('div');
        favItem.className = `category-item favorites-item ${this.currentFilter === '__favorites__' ? 'active' : ''}`;
        favItem.dataset.category = '__favorites__';
        favItem.innerHTML = `
            <span class="category-name">★ ${this.t('prompt.favorites')}</span>
            <span class="count-badge">${this.favorites.size}</span>
        `;
        favItem.addEventListener('click', () => this.filterByFavorites());
        categoriesList.appendChild(favItem);

        const sortedCategories = Object.entries(this.categories).sort((a, b) =>
            a[0].localeCompare(b[0])
        );

        sortedCategories.forEach(([key, category]) => {
            // Sidebar item
            const item = document.createElement('div');
            item.className = 'category-item';
            item.dataset.category = key;
            item.innerHTML = `
                <span class="category-name">${category.name}</span>
                <span class="count-badge">${category.count}</span>
            `;
            item.addEventListener('click', () => this.filterByCategory(key));
            categoriesList.appendChild(item);

            // Filter pill (only if container exists)
            if (categoryPills) {
                const pill = document.createElement('button');
                pill.className = 'pill';
                pill.dataset.category = key;
                pill.textContent = category.name;
                pill.addEventListener('click', () => this.filterByCategory(key));
                categoryPills.appendChild(pill);
            }
        });

        if (categoryCount) {
            categoryCount.textContent = sortedCategories.length;
        }
    }

    renderPrompts(filteredPrompts = null) {
        const promptsList = document.getElementById('promptsList');
        const prompts = filteredPrompts || this.prompts;

        if (prompts.length === 0) {
            promptsList.innerHTML = `<div class="loading">${this.t('prompt.noPrompts')}</div>`;
            return;
        }

        promptsList.innerHTML = prompts.map(prompt => {
            const favCount = this.getFavoriteCountForFile(prompt.path);
            const tagsHtml = (prompt.tags || []).length > 0
                ? `<div class="prompt-tags">${prompt.tags.map(t => `<span class="tag-pill">${t}</span>`).join('')}</div>`
                : '';
            return `
                <div class="prompt-card" data-path="${prompt.path}">
                    ${favCount > 0 ? `<span class="card-fav-indicator" title="${this.t('prompt.favCountTitle').replace('{n}', favCount)}">★ ${favCount}</span>` : ''}
                    <span class="prompt-category">${prompt.category}</span>
                    <h3 class="prompt-title">${prompt.title}</h3>
                    ${tagsHtml}
                    <div class="prompt-meta">
                        <span class="prompt-meta-item">
                            📝 ${prompt.sections} ${this.t('prompt.sections')}
                        </span>
                        <span class="prompt-meta-item">
                            📦 ${this.formatBytes(prompt.size)}
                        </span>
                    </div>
                </div>
            `;
        }).join('');

        // Add click handlers
        document.querySelectorAll('.prompt-card').forEach(card => {
            card.addEventListener('click', () => {
                this.showPromptDetail(card.dataset.path);
            });
        });

        document.getElementById('promptCount').textContent = prompts.length;
    }

    filterByCategory(category) {
        this.currentFilter = category;

        // Update UI
        document.querySelectorAll('.category-item').forEach(item => {
            item.classList.toggle('active', item.dataset.category === category);
        });

        document.querySelectorAll('.pill[data-category]').forEach(pill => {
            pill.classList.toggle('active', pill.dataset.category === category);
        });

        if (category === 'all') {
            document.getElementById('viewTitle').textContent = this.t('prompts.all');
        } else {
            document.getElementById('viewTitle').textContent =
                this.t('prompts.category', { name: this.categories[category].name });
        }

        // Hide search results
        document.getElementById('searchResults').style.display = 'none';
        document.getElementById('promptsList').style.display = 'grid';
        this.applyFilters();
    }

    async handleSearch() {
        const query = document.getElementById('searchInput').value.trim();

        if (!query) {
            this.showToast(this.t('toast.searchQuery'), 'error');
            return;
        }

        try {
            const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
            const data = await response.json();

            this.renderSearchResults(data);
            document.getElementById('clearBtn').style.display = 'inline-block';
        } catch (error) {
            console.error('Error searching:', error);
            this.showToast(this.t('toast.searchFail'), 'error');
        }
    }

    renderSearchResults(data) {
        const searchResults = document.getElementById('searchResults');
        const searchResultsList = document.getElementById('searchResultsList');
        const promptsList = document.getElementById('promptsList');

        if (data.results.length === 0) {
            searchResultsList.innerHTML = '<div class="loading">No results found</div>';
        } else {
            searchResultsList.innerHTML = data.results.map(result => `
                <div class="search-result-item" data-path="${result.path}">
                    <div class="search-result-path">
                        📄 ${result.path}
                        <span style="color: var(--gray);">(${result.match_count} match${result.match_count !== 1 ? 'es' : ''})</span>
                    </div>
                    ${result.matches.map(match => `
                        <div class="search-match">→ ${this.escapeHtml(match.text)}</div>
                    `).join('')}
                </div>
            `).join('');

            // Add click handlers
            document.querySelectorAll('.search-result-item').forEach(item => {
                item.addEventListener('click', () => {
                    this.showPromptDetail(item.dataset.path);
                });
            });
        }

        document.getElementById('searchCount').textContent = data.results.length;
        searchResults.style.display = 'block';
        promptsList.style.display = 'none';
    }

    clearSearch() {
        document.getElementById('searchInput').value = '';
        document.getElementById('searchResults').style.display = 'none';
        document.getElementById('promptsList').style.display = 'grid';
        // Reset category filter to 'all' and clear tags
        this.activeTags = [];
        this.renderTags();
        this.filterByCategory('all');
    }

    async showPromptDetail(path) {
        const modal = document.getElementById('promptModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        const modalActions = document.getElementById('modalActions');

        modalBody.innerHTML = `<div class="loading">${this.t('modal.loadingDetails')}</div>`;
        modalActions.innerHTML = '';
        modal.classList.add('active');

        try {
            const response = await fetch(`/api/prompts/${path}`);
            const data = await response.json();

            modalTitle.textContent = path;

            // Show download/edit/delete actions (favorites are per-section now)
            modalActions.innerHTML = `
                <button class="modal-action-btn download-btn" id="downloadPromptBtn" aria-label="${this.t('modal.download')}" title="${this.t('modal.download')}">⬇️</button>
                <button class="modal-action-btn edit-btn" id="editPromptBtn" aria-label="${this.t('modal.edit')}" title="${this.t('modal.edit')}">✏️</button>
                <button class="modal-action-btn delete-btn" id="deletePromptBtn" aria-label="${this.t('modal.delete')}" title="${this.t('modal.delete')}">🗑️</button>
            `;
            document.getElementById('downloadPromptBtn').addEventListener('click', () => {
                window.location.href = `/api/prompts/${path}/download`;
            });
            document.getElementById('editPromptBtn').addEventListener('click', () => this.showEditForm(path));
            document.getElementById('deletePromptBtn').addEventListener('click', () => this.deletePrompt(path));

            if (data.sections.length === 0) {
                modalBody.innerHTML = `<p>${this.t('prompt.noSections')}</p>`;
                return;
            }

            // Store sections data for copy functionality
            this.currentSections = data.sections;

            modalBody.innerHTML = data.sections.map((section, index) => {
                const favKey = this.getFavoriteKey(path, index);
                const isFav = this.favorites.has(favKey);
                return `
                    <div class="prompt-section collapsed" data-section-index="${index}">
                        <div class="prompt-section-header">
                            <h3 class="prompt-section-title">${section.title}</h3>
                            <div class="section-actions">
                                <button class="section-toggle-btn" data-index="${index}" title="${this.t('prompt.expand')}">▶</button>
                                <button class="section-fav-btn ${isFav ? 'active' : ''}" data-favkey="${favKey}" title="${isFav ? this.t('prompt.favRemove') : this.t('prompt.favAdd')}">
                                    ${isFav ? '★' : '☆'}
                                </button>
                                <button class="copy-btn" data-index="${index}" title="${this.t('prompt.copy')}">📋</button>
                            </div>
                        </div>
                        <div class="prompt-text">${this.escapeHtml(section.prompt)}</div>
                    </div>
                `;
            }).join('');

            // Add copy handlers
            document.querySelectorAll('.copy-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const sectionIndex = parseInt(btn.dataset.index);
                    const promptText = this.currentSections[sectionIndex].prompt;
                    this.copyToClipboard(promptText);
                });
            });

            // Add section favorite handlers
            document.querySelectorAll('.section-fav-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.toggleFavorite(btn.dataset.favkey);
                    const isFav = this.favorites.has(btn.dataset.favkey);
                    btn.className = `section-fav-btn ${isFav ? 'active' : ''}`;
                    btn.textContent = isFav ? '★' : '☆';
                    btn.title = isFav ? this.t('prompt.favRemove') : this.t('prompt.favAdd');
                });
            });

            // Add section toggle handlers
            document.querySelectorAll('.section-toggle-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const section = btn.closest('.prompt-section');
                    const promptText = section.querySelector('.prompt-text');
                    const isCollapsed = section.classList.toggle('collapsed');
                    btn.textContent = isCollapsed ? '▶' : '▼';
                    btn.title = isCollapsed ? this.t('prompt.expand') : this.t('prompt.collapse');
                });
            });

        } catch (error) {
            console.error('Error loading prompt detail:', error);
            modalBody.innerHTML = '<p>Error loading prompt details.</p>';
            this.showToast(this.t('toast.loadPromptFail'), 'error');
        }
    }

    showCreateForm() {
        const modal = document.getElementById('promptModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        const modalActions = document.getElementById('modalActions');

        modalTitle.textContent = this.t('modal.newPrompt');
        modalActions.innerHTML = '';
        modal.classList.add('active');

        this.renderEditForm({ title: '', category: '', sections: [], isNew: true, tags: [] });
    }

    showImportForm() {
        const modal = document.getElementById('promptModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        const modalActions = document.getElementById('modalActions');

        modalTitle.textContent = this.t('modal.importPrompt');
        modal.classList.add('active');

        const categoryOptions = Object.keys(this.categories).sort();
        modalBody.innerHTML = `
            <form id="importForm" class="edit-form">
                <div class="form-group">
                    <label class="form-label">${this.t('import.selectFile')}</label>
                    <input type="file" class="form-input import-file-input" id="importFile" accept=".md">
                </div>
                <div class="form-group">
                    <label class="form-label">${this.t('import.category')}</label>
                    <select class="form-select" id="importCategory">
                        ${categoryOptions.map(c => `<option value="${c}">${c}</option>`).join('')}
                        <option value="__new__" ${categoryOptions.length === 0 ? 'selected' : ''}>${this.t('form.newCategory')}</option>
                    </select>
                </div>
                <div class="form-group" id="importNewCategoryGroup" style="display:${categoryOptions.length === 0 ? 'block' : 'none'}">
                    <label class="form-label">${this.t('form.newCategoryName')}</label>
                    <input type="text" class="form-input" id="importNewCategory" placeholder="${this.t('form.categoryPlaceholder')}">
                </div>
                <div id="importPreview" class="import-preview" style="display:none">
                    <label class="form-label">${this.t('import.preview')}</label>
                    <pre class="prompt-text" id="importPreviewText"></pre>
                </div>
            </form>
        `;

        modalActions.innerHTML = `
            <button class="modal-action-btn save-btn" id="uploadBtn">${this.t('import.upload')}</button>
        `;

        const importCategoryEl = document.getElementById('importCategory');
        importCategoryEl.addEventListener('change', (e) => {
            document.getElementById('importNewCategoryGroup').style.display =
                e.target.value === '__new__' ? 'block' : 'none';
        });
        // Show new category input when no categories exist yet
        if (categoryOptions.length === 0) {
            document.getElementById('importNewCategory').focus();
        }

        document.getElementById('importFile').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    document.getElementById('importPreview').style.display = 'block';
                    document.getElementById('importPreviewText').textContent = ev.target.result.substring(0, 500) + (ev.target.result.length > 500 ? '\n...' : '');
                };
                reader.readAsText(file);
            }
        });

        document.getElementById('uploadBtn').addEventListener('click', () => this.importPrompt());
    }

    async importPrompt() {
        const fileInput = document.getElementById('importFile');
        if (!fileInput.files.length) {
            this.showToast(this.t('toast.noFile'), 'error');
            return;
        }

        const categorySelect = document.getElementById('importCategory');
        let category = categorySelect.value;
        if (category === '__new__') {
            category = document.getElementById('importNewCategory').value.trim();
            if (!category) {
                this.showToast(this.t('toast.categoryRequired'), 'error');
                return;
            }
        }

        // Safety: don't send __new__ as category to backend
        if (category === '__new__') {
            this.showToast(this.t('toast.categoryRequired'), 'error');
            return;
        }

        const formData = new FormData();
        formData.append('file', fileInput.files[0]);
        formData.append('category', category);

        try {
            const response = await fetch('/api/prompts/import', {
                method: 'POST',
                body: formData
            });
            const data = await response.json();

            if (!response.ok) {
                this.showToast(data.error || 'Import failed', 'error');
                return;
            }

            this.showToast(data.message, 'success');
            await this.loadCategories();
            await this.loadPrompts();
            await this.loadTags();
            this.showPromptDetail(data.path);
        } catch (error) {
            console.error('Error importing prompt:', error);
            this.showToast(this.t('toast.importError'), 'error');
        }
    }

    backupAll() {
        window.location.href = '/api/backup';
        this.showToast(this.t('toast.backupStarted'), 'success');
    }

    showRestoreForm() {
        const modal = document.getElementById('promptModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        const modalActions = document.getElementById('modalActions');

        modalTitle.textContent = this.t('modal.restoreBackup');
        modalBody.innerHTML = `
            <form class="edit-form">
                <div class="form-group">
                    <label class="form-label">${this.t('restore.selectFile')}</label>
                    <input type="file" id="restoreFile" accept=".zip" class="form-input import-file-input">
                </div>
                <div class="form-group">
                    <label class="form-label">${this.t('restore.mode')}</label>
                    <div class="radio-group">
                        <label class="radio-label">
                            <input type="radio" name="restoreMode" value="skip" checked> ${this.t('restore.skip')}
                        </label>
                        <label class="radio-label">
                            <input type="radio" name="restoreMode" value="overwrite"> ${this.t('restore.overwrite')}
                        </label>
                    </div>
                </div>
                <div id="restorePreview" class="import-preview" style="display:none;"></div>
            </form>
        `;

        modalActions.innerHTML = `
            <button class="modal-action-btn cancel-btn" id="cancelRestoreBtn">${this.t('modal.cancel')}</button>
            <button class="modal-action-btn save-btn" id="restoreUploadBtn">${this.t('restore.btn')}</button>
        `;

        document.getElementById('cancelRestoreBtn').addEventListener('click', () => this.closeModal());
        document.getElementById('restoreUploadBtn').addEventListener('click', () => this.restoreBackup());
        modal.classList.add('active');
    }

    async restoreBackup() {
        const fileInput = document.getElementById('restoreFile');
        const file = fileInput?.files[0];

        if (!file) {
            this.showToast(this.t('toast.selectZip'), 'error');
            return;
        }

        if (!file.name.endsWith('.zip')) {
            this.showToast(this.t('toast.invalidZip'), 'error');
            return;
        }

        const mode = document.querySelector('input[name="restoreMode"]:checked')?.value || 'skip';
        const formData = new FormData();
        formData.append('file', file);
        formData.append('mode', mode);

        try {
            const response = await fetch('/api/restore', { method: 'POST', body: formData });
            const data = await response.json();

            if (!response.ok) {
                this.showToast(data.error || this.t('toast.restoreFail'), 'error');
                return;
            }

            // Show results summary in the modal
            const preview = document.getElementById('restorePreview');
            preview.style.display = 'block';
            preview.innerHTML = `
                <h4>Restore Complete</h4>
                <p><strong>Created:</strong> ${data.created.length} prompt(s)</p>
                <p><strong>Skipped:</strong> ${data.skipped.length} prompt(s)</p>
                <p><strong>Overwritten:</strong> ${data.overwritten.length} prompt(s)</p>
                ${data.errors.length ? `<p><strong>${this.t('restore.errors')}:</strong> ${data.errors.length}</p>` : ''}
            `;

            this.showToast(data.message, 'success');
            await this.loadCategories();
            await this.loadPrompts();
            await this.loadTags();
        } catch (error) {
            console.error('Error restoring backup:', error);
            this.showToast(this.t('toast.restoreError'), 'error');
        }
    }

    async showEditForm(path) {
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        const modalActions = document.getElementById('modalActions');

        modalBody.innerHTML = '<div class="loading">Loading...</div>';
        modalActions.innerHTML = '';

        try {
            const response = await fetch(`/api/prompts/${path}`);
            const data = await response.json();

            const parts = path.split('/');
            const category = parts.slice(0, -1).join('/');

            modalTitle.textContent = this.t('modal.editPrompt').replace('{path}', path);
            this.renderEditForm({
                title: data.sections.length > 0 ? '' : '',
                category,
                sections: data.sections,
                isNew: false,
                path,
                rawTitle: data.raw.match(/^#\s+(.+)$/m)?.[1] || '',
                tags: data.tags || []
            });
        } catch (error) {
            console.error('Error loading prompt for edit:', error);
            this.showToast(this.t('toast.loadPromptFail'), 'error');
        }
    }

    renderEditForm({ title, category, sections, isNew, path, rawTitle, tags }) {
        const modalBody = document.getElementById('modalBody');
        const modalActions = document.getElementById('modalActions');
        const categoryOptions = Object.keys(this.categories).sort();

        const displayTitle = rawTitle || title;
        const tagsStr = (tags || []).join(', ');

        modalBody.innerHTML = `
            <form id="promptEditForm" class="edit-form">
                <div class="form-group">
                    <label class="form-label">${this.t('form.title')}</label>
                    <input type="text" class="form-input" id="editTitle" value="${this.escapeHtml(displayTitle)}" placeholder="${this.t('form.titlePlaceholder')}" required>
                </div>
                <div class="form-row">
                    <div class="form-group" style="flex:1">
                        <label class="form-label">${this.t('form.category')}</label>
                        <select class="form-select" id="editCategory" ${isNew ? '' : 'disabled'}>
                            ${categoryOptions.map(c => `<option value="${c}" ${c === category ? 'selected' : ''}>${c}</option>`).join('')}
                            <option value="__new__">${this.t('form.newCategory')}</option>
                        </select>
                    </div>
                    <div class="form-group" id="newCategoryGroup" style="flex:1; display:none">
                        <label class="form-label">${this.t('form.newCategoryName')}</label>
                        <input type="text" class="form-input" id="editNewCategory" placeholder="${this.t('form.categoryPlaceholder')}">
                    </div>
                    ${isNew ? `
                    <div class="form-group" style="flex:1">
                        <label class="form-label">${this.t('form.filename')}</label>
                        <input type="text" class="form-input" id="editFilename" placeholder="${this.t('form.filenamePlaceholder')}">
                    </div>
                    ` : ''}
                </div>
                <div class="form-group">
                    <label class="form-label">${this.t('form.tags')}</label>
                    <input type="text" class="form-input" id="editTags" value="${this.escapeHtml(tagsStr)}" placeholder="${this.t('form.tagsPlaceholder')}">
                </div>
                <div class="form-group">
                    <label class="form-label">${this.t('form.sections')}</label>
                    <div id="sectionsContainer">
                        ${sections.map((s, i) => this.renderSectionField(i, s.title, s.prompt)).join('')}
                    </div>
                    <button type="button" class="add-section-btn" id="addSectionBtn">${this.t('form.addSection')}</button>
                </div>
            </form>
        `;

        modalActions.innerHTML = `
            ${!isNew ? `<button class="modal-action-btn cancel-btn" id="cancelEditBtn">${this.t('modal.cancel')}</button>` : ''}
            <button class="modal-action-btn save-btn" id="savePromptBtn">${this.t('modal.save')}</button>
        `;

        // Event listeners
        const editCategoryEl = document.getElementById('editCategory');
        const newCategoryGroupEl = document.getElementById('newCategoryGroup');
        editCategoryEl.addEventListener('change', (e) => {
            newCategoryGroupEl.style.display = e.target.value === '__new__' ? 'block' : 'none';
        });
        // Show new category input immediately if it's the only/default option
        if (editCategoryEl.value === '__new__') {
            newCategoryGroupEl.style.display = 'block';
        }

        if (isNew) {
            document.getElementById('editTitle').addEventListener('input', (e) => {
                const filenameInput = document.getElementById('editFilename');
                if (!filenameInput.dataset.manual) {
                    const slug = this.slugify(e.target.value);
                    filenameInput.value = slug ? slug + '.md' : '';
                }
            });
            document.getElementById('editFilename').addEventListener('input', function() {
                this.dataset.manual = this.value ? 'true' : '';
            });
        }

        document.getElementById('addSectionBtn').addEventListener('click', () => this.addSectionField());
        document.getElementById('savePromptBtn').addEventListener('click', () => this.savePrompt(isNew, path));
        if (!isNew) {
            document.getElementById('cancelEditBtn').addEventListener('click', () => {
                this.showPromptDetail(path);
            });
        }

        this.bindSectionControls();

        // Add first section if empty
        if (sections.length === 0) {
            this.addSectionField();
        }
    }

    renderSectionField(index, title = '', prompt = '') {
        return `
            <div class="section-editor" data-index="${index}">
                <div class="section-editor-header">
                    <span class="section-number">#${index + 1}</span>
                    <div class="section-controls">
                        <button type="button" class="section-ctrl-btn move-up-btn" title="${this.t('form.moveUp')}">&#9650;</button>
                        <button type="button" class="section-ctrl-btn move-down-btn" title="${this.t('form.moveDown')}">&#9660;</button>
                        <button type="button" class="section-ctrl-btn remove-section-btn" title="${this.t('form.removeSection')}">&#10005;</button>
                    </div>
                </div>
                <input type="text" class="form-input section-title" value="${this.escapeHtml(title)}" placeholder="${this.t('form.sectionTitlePlaceholder')}">
                <textarea class="form-textarea section-prompt" placeholder="${this.t('form.sectionPromptPlaceholder')}" rows="10">${this.escapeHtml(prompt)}</textarea>
            </div>
        `;
    }

    addSectionField() {
        const container = document.getElementById('sectionsContainer');
        const index = container.children.length;
        const div = document.createElement('div');
        div.innerHTML = this.renderSectionField(index);
        const sectionEl = div.firstElementChild;
        container.appendChild(sectionEl);
        this.bindSectionControls();
        sectionEl.querySelector('.section-title').focus();
    }

    bindSectionControls() {
        document.querySelectorAll('.move-up-btn').forEach(btn => {
            btn.onclick = (e) => {
                const section = e.target.closest('.section-editor');
                const prev = section.previousElementSibling;
                if (prev) {
                    section.parentNode.insertBefore(section, prev);
                    this.renumberSections();
                }
            };
        });

        document.querySelectorAll('.move-down-btn').forEach(btn => {
            btn.onclick = (e) => {
                const section = e.target.closest('.section-editor');
                const next = section.nextElementSibling;
                if (next) {
                    section.parentNode.insertBefore(next, section);
                    this.renumberSections();
                }
            };
        });

        document.querySelectorAll('.remove-section-btn').forEach(btn => {
            btn.onclick = (e) => {
                const container = document.getElementById('sectionsContainer');
                if (container.children.length <= 1) {
                    this.showToast(this.t('toast.atLeastOneSection'), 'error');
                    return;
                }
                e.target.closest('.section-editor').remove();
                this.renumberSections();
            };
        });
    }

    renumberSections() {
        document.querySelectorAll('.section-editor').forEach((el, i) => {
            el.dataset.index = i;
            el.querySelector('.section-number').textContent = `#${i + 1}`;
        });
    }

    async savePrompt(isNew, existingPath) {
        const title = document.getElementById('editTitle').value.trim();
        if (!title) {
            this.showToast(this.t('toast.titleRequired'), 'error');
            return;
        }

        const sectionEls = document.querySelectorAll('.section-editor');
        const sections = [];
        for (const el of sectionEls) {
            const sTitle = el.querySelector('.section-title').value.trim();
            const sPrompt = el.querySelector('.section-prompt').value.trim();
            if (!sTitle || !sPrompt) {
                this.showToast(this.t('toast.sectionRequired'), 'error');
                return;
            }
            sections.push({ title: sTitle, prompt: sPrompt });
        }

        // Parse tags
        const tagsInput = document.getElementById('editTags').value;
        const tags = tagsInput ? tagsInput.split(',').map(t => t.trim().toLowerCase()).filter(Boolean) : [];

        try {
            let response;
            if (isNew) {
                const categorySelect = document.getElementById('editCategory');
                let category = categorySelect.value;
                if (category === '__new__') {
                    category = document.getElementById('editNewCategory').value.trim();
                    if (!category) {
                        this.showToast(this.t('toast.categoryRequired'), 'error');
                        return;
                    }
                }
                let filename = document.getElementById('editFilename').value.trim() || this.slugify(title);
                // Strip .md suffix — backend adds it
                filename = filename.replace(/\.md$/i, '');
                if (!filename) {
                    this.showToast(this.t('toast.filenameRequired'), 'error');
                    return;
                }

                response = await fetch('/api/prompts', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ category, filename, title, sections, tags })
                });
            } else {
                response = await fetch(`/api/prompts/${existingPath}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title, sections, tags })
                });
            }

            const data = await response.json();
            if (!response.ok) {
                this.showToast(data.error || 'Failed to save', 'error');
                return;
            }

            this.showToast(data.message, 'success');
            await this.loadCategories();
            await this.loadPrompts();
            await this.loadTags();
            this.showPromptDetail(data.path);
        } catch (error) {
            console.error('Error saving prompt:', error);
            this.showToast(this.t('toast.saveFail'), 'error');
        }
    }

    async deletePrompt(path) {
        if (!confirm(this.t('confirm.delete').replace('{path}', path))) return;

        const deleteEmpty = confirm(this.t('confirm.deleteCategory'));

        try {
            const response = await fetch(
                `/api/prompts/${path}?delete_empty_category=${deleteEmpty}`,
                { method: 'DELETE' }
            );
            const data = await response.json();

            if (!response.ok) {
                this.showToast(data.error || this.t('toast.deleteFail'), 'error');
                return;
            }

            this.showToast(this.t('toast.deleteSuccess'), 'success');
            // Remove all section favorites for this file
            for (const key of [...this.favorites]) {
                if (key.startsWith(path + '#')) this.favorites.delete(key);
            }
            this.saveFavorites();
            this.closeModal();
            await this.loadCategories();
            await this.loadPrompts();
            await this.loadTags();
        } catch (error) {
            console.error('Error deleting prompt:', error);
            this.showToast(this.t('toast.deleteFail'), 'error');
        }
    }

    slugify(text) {
        return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    }

    closeModal() {
        const modal = document.getElementById('promptModal');
        modal.classList.remove('active');
        document.getElementById('modalActions').innerHTML = '';
    }

    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            this.showToast(this.t('toast.copied'), 'success');
        } catch (error) {
            console.error('Error copying to clipboard:', error);
            this.showToast(this.t('toast.copyFail'), 'error');
        }
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast show ${type}`;

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    updateStats() {
        document.getElementById('totalPrompts').textContent = this.prompts.length;
        document.getElementById('totalCategories').textContent = Object.keys(this.categories).length;
    }

    formatBytes(bytes) {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new FixPrompt();
});
