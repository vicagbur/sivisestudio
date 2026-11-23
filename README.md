# Sivise Studio (`www.sivisestudio.es`) — 0 €/mes en GitHub Pages

Web oficial de **Sivise Studio** migrada desde Framer a HTML/CSS/JS puro (estética Mondrian Clásico), con formulario real vía **FormSubmit.co** (envía directo a `info@sivisestudio.es` con honeypot anti-spam) y lista para publicar gratis en **GitHub Pages**.

## Pasos para Publicar en GitHub Pages (5 minutos)

### 1. Subir este repo a GitHub
Crea un repositorio público llamado `sivisestudio` en tu cuenta de GitHub (`vicagbur`) y ejecuta:
```powershell
cd c:\workspace\sivisestudio
git remote add origin https://github.com/vicagbur/sivisestudio.git
git branch -M main
git push -u origin main
```

### 2. Activar GitHub Pages
En GitHub ➔ **Settings ➔ Pages**:
- **Source:** `Deploy from a branch`
- **Branch:** `main` / `/ (root)` ➔ **Save**
- Como ya existe el archivo `CNAME` (`www.sivisestudio.es`), GitHub detectará el dominio automáticamente. Activa **Enforce HTTPS** cuando propaguen los DNS.

### 3. Actualizar DNS en tu proveedor de dominio (apagando Framer)
Elimina los registros antiguos de Framer y configura los 4 registros `A` + `CNAME` oficiales de GitHub Pages:

| Tipo | Host / Nombre | Valor |
| :---: | :--- | :--- |
| **A** | `@` | `185.199.108.153` |
| **A** | `@` | `185.199.109.153` |
| **A** | `@` | `185.199.110.153` |
| **A** | `@` | `185.199.111.153` |
| **CNAME** | `www` | `vicagbur.github.io` |

### 4. Activar el formulario de contacto (1 sola vez)
La primera vez que envíes una consulta de prueba desde `www.sivisestudio.es`, **FormSubmit.co** te mandará un email de verificación a `info@sivisestudio.es`. Haz clic en *Activate Form* y a partir de ese momento todas las consultas llegarán directas a tu bandeja a coste **0 €/mes**.
