# 🚀 Guía Rápida de Configuración

## Pasos para publicar tu calculadora en GitHub Pages

### 1️⃣ Crear el repositorio en GitHub

1. Ve a [GitHub](https://github.com) y haz login
2. Haz clic en el botón **"+"** → **"New repository"**
3. Nombre del repositorio: `calculadora-react` (o el que prefieras)
4. Deja el repositorio como **público**
5. **NO** inicialices con README, .gitignore o licencia
6. Haz clic en **"Create repository"**

### 2️⃣ Configurar el proyecto localmente

Abre una terminal en la carpeta del proyecto y ejecuta:

\`\`\`bash
# 1. Inicializar git
git init

# 2. Añadir todos los archivos
git add .

# 3. Hacer el primer commit
git commit -m "Initial commit: Calculator app"

# 4. Añadir el repositorio remoto (REEMPLAZA con tu URL)
git remote add origin https://github.com/TU_USUARIO/calculadora-react.git

# 5. Cambiar a la rama main
git branch -M main

# 6. Subir el código
git push -u origin main
\`\`\`

### 3️⃣ Configurar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Haz clic en **Settings** (Configuración)
3. En el menú lateral, haz clic en **Pages**
4. En **"Build and deployment"**:
   - **Source**: Selecciona **"GitHub Actions"**
5. ¡Ya está! No necesitas hacer nada más

### 4️⃣ Personalizar los archivos

**IMPORTANTE:** Antes de hacer push, edita estos dos archivos:

#### `package.json` (línea 5):
\`\`\`json
"homepage": "https://TU_USUARIO.github.io/calculadora-react"
\`\`\`

#### `vite.config.js` (línea 6):
\`\`\`javascript
base: '/calculadora-react/'
\`\`\`

**Reemplaza:**
- `TU_USUARIO` → tu nombre de usuario de GitHub
- `calculadora-react` → el nombre de tu repositorio

### 5️⃣ Verificar el despliegue

1. Ve a la pestaña **"Actions"** en tu repositorio
2. Verás el workflow "Deploy to GitHub Pages" ejecutándose
3. Espera a que aparezca un ✅ verde (tarda 1-3 minutos)
4. Tu sitio estará disponible en:
   ```
   https://TU_USUARIO.github.io/calculadora-react
   ```

## 🔄 Actualizar la calculadora

Cada vez que hagas cambios:

\`\`\`bash
git add .
git commit -m "Descripción de los cambios"
git push
\`\`\`

El sitio se actualizará automáticamente en 1-3 minutos. ✨

## 🎨 Ejecutar localmente

Para probar antes de subir cambios:

\`\`\`bash
# Instalar dependencias (solo la primera vez)
npm install

# Ejecutar en modo desarrollo
npm run dev
\`\`\`

Abre http://localhost:5173 en tu navegador.

## ❓ Solución de problemas

### El sitio no se ve bien (sin estilos)
- Verifica que el `base` en `vite.config.js` coincida con el nombre del repositorio
- Asegúrate de que el nombre incluya las barras: `/nombre-repo/`

### Error 404 al abrir el sitio
- Verifica que GitHub Pages esté configurado con **"GitHub Actions"** como source
- Espera 2-3 minutos después del primer despliegue

### El workflow falla
- Verifica que la rama principal sea `main` (no `master`)
- Si usas `master`, cambia el workflow en `.github/workflows/deploy.yml` línea 5

## 🎉 ¡Listo!

Tu calculadora está ahora publicada y se actualizará automáticamente con cada push a la rama main.

---

**¿Necesitas ayuda?** Crea un issue en el repositorio.
