# 🧮 Calculadora React

Una calculadora moderna y elegante construida con React, Vite, Tailwind CSS y Framer Motion. Desplegada automáticamente en GitHub Pages mediante GitHub Actions.

![Calculadora React](https://img.shields.io/badge/React-18.2-blue)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38B2AC)

## ✨ Características

- 🎨 Diseño moderno con gradientes y animaciones
- ⚡ Construcción rápida con Vite
- 🎭 Animaciones fluidas con Framer Motion
- 📱 Totalmente responsive
- 🚀 Despliegue automático con GitHub Actions
- 🌐 Publicada en GitHub Pages

## 🛠️ Tecnologías

- **React 18** - Biblioteca de UI
- **Vite** - Herramienta de construcción
- **Tailwind CSS** - Framework de CSS
- **Framer Motion** - Animaciones
- **GitHub Actions** - CI/CD
- **GitHub Pages** - Hosting

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio

\`\`\`bash
git clone https://github.com/TU_USUARIO/calculadora-react.git
cd calculadora-react
\`\`\`

### 2. Instalar dependencias

\`\`\`bash
npm install
\`\`\`

### 3. Configurar para tu repositorio

Edita los siguientes archivos con el nombre de tu repositorio:

**package.json:**
\`\`\`json
"homepage": "https://TU_USUARIO.github.io/TU_REPOSITORIO"
\`\`\`

**vite.config.js:**
\`\`\`javascript
base: '/TU_REPOSITORIO/'
\`\`\`

### 4. Ejecutar en desarrollo

\`\`\`bash
npm run dev
\`\`\`

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

### 5. Construir para producción

\`\`\`bash
npm run build
\`\`\`

## 📦 Despliegue en GitHub Pages

### Opción 1: Despliegue Automático con GitHub Actions (Recomendado)

1. **Habilitar GitHub Pages en tu repositorio:**
   - Ve a Settings → Pages
   - En "Build and deployment", selecciona:
     - Source: **GitHub Actions**

2. **Hacer push de tu código:**
   \`\`\`bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   \`\`\`

3. **El workflow se ejecutará automáticamente:**
   - Ve a la pestaña "Actions" para ver el progreso
   - Una vez completado, tu sitio estará disponible en:
     `https://TU_USUARIO.github.io/TU_REPOSITORIO`

### Opción 2: Despliegue Manual

\`\`\`bash
npm run deploy
\`\`\`

Este comando construye el proyecto y lo despliega en la rama `gh-pages`.

## 🔧 Estructura del Proyecto

\`\`\`
calculadora-react/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow
├── src/
│   ├── Calculator.jsx          # Componente principal
│   ├── main.jsx               # Punto de entrada
│   └── index.css              # Estilos globales
├── index.html                 # HTML principal
├── package.json               # Dependencias
├── vite.config.js            # Configuración de Vite
├── tailwind.config.js        # Configuración de Tailwind
└── postcss.config.js         # Configuración de PostCSS
\`\`\`

## 🎨 Personalización

### Cambiar colores

Edita los colores en `src/Calculator.jsx`:

\`\`\`jsx
// Fondo principal
bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900

// Botones de operación
bg-amber-600 hover:bg-amber-500

// Display
bg-gradient-to-br from-stone-950 to-stone-900
\`\`\`

### Cambiar fuentes

Las fuentes se importan desde Google Fonts en el componente. Puedes cambiarlas editando:

\`\`\`jsx
@import url('https://fonts.googleapis.com/css2?family=TU_FUENTE&display=swap');
\`\`\`

## 📝 Funcionalidades de la Calculadora

- ➕ Suma
- ➖ Resta
- ✖️ Multiplicación
- ➗ División
- 🔢 Decimales
- ➕/➖ Cambio de signo
- % Porcentaje
- AC Clear/Limpiar

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: amazing feature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 👨‍💻 Autor

Creado con ❤️ usando React y GitHub Actions

---

⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!
\`\`\`
