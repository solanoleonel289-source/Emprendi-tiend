# EMPRENDITIENDA

Plataforma web de comercio electrónico y catálogo multi-tienda desarrollada con **Next.js**, enfocada en impulsar la visibilidad de emprendimientos locales, la gestión descentralizada de carritos por establecimiento y un motor de recomendaciones basado en telemetría anónima de navegación.

---

## 🛠️ Tecnologías y Stack
* **Framework:** Next.js (App Router, Server Actions y API Routes)
* **Lenguaje:** JavaScript (ES6+) / React (Hooks y Context API)
* **Estilos:** CSS Modules / Estilos globales responsivos
* **Almacenamiento Local:** `localStorage` y `sessionStorage` para sincronización de carritos y sesiones de invitado
* **Telemetría y Minería:** Módulos de seguimiento de permanencia, eventos por tienda y recomendaciones personalizadas

---

## 📂 Estructura del Proyecto

```text
.
├── public/                # Recursos estáticos e imágenes de demostración
├── scripts/               # Scripts de inicialización y volcado SQL con datos de prueba
├── src/
│   ├── app/               # Páginas, rutas dinámicas y endpoints de API (App Router)
│   │   ├── api/           # Endpoints backend (/api/eventos, /api/recomendaciones)
│   │   ├── carrito/       # Vista de resumen de pedido y pasarela de coordinación
│   │   ├── cliente/       # Vistas de catálogo y exploración de tiendas
│   │   └── moderacion/    # Panel de control y moderación de contenido
│   ├── context/           # Contextos de React (CartContext.js para gestión de carritos)
│   └── lib/               # Lógica de negocio, telemetría y motor de minería de datos
├── package.json           # Dependencias y scripts del proyecto
├── jsconfig.json          # Configuración de rutas y alias (@/*)
└── README.md              # Documentación oficial del repositorio
```

---

## 🚀 Requisitos Previos y Configuración Local

Asegúrate de contar con las siguientes herramientas instaladas en tu entorno de desarrollo:
* **Node.js** (versión 18.17.0 o superior recomendada)
* Un gestor de paquetes compatible (**npm**, **yarn** o **pnpm**)

### 1. Clonar o descomprimir la copia registral
Ubícate en la carpeta raíz del proyecto mediante tu terminal.

### 2. Instalar las dependencias
Ejecuta el siguiente comando para instalar todos los paquetes necesarios definidos en el `package.json`:
```bash
npm install
```

### 3. Configurar las variables de entorno
Crea un archivo llamado `.env.local` en la raíz del proyecto (puedes tomar como referencia la estructura estándar) y configura las variables requeridas:
```env
# Número de WhatsApp institucional o administrativo para coordinación de pedidos (Ej. formato internacional sin '+')
NEXT_PUBLIC_WHATSAPP_ADMIN=51999999999

# Cadena de conexión a la base de datos (si aplica integración backend)
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/emprenditienda_db"
```

### 4. Cargar la base de datos de prueba
Importa el script SQL de demostración ubicado en la carpeta `scripts/` en tu gestor de base de datos relacional para contar con tiendas, productos y eventos ficticios de prueba.

### 5. Iniciar el servidor de desarrollo
Ejecuta el comando de arranque:
```bash
npm run dev
```
La aplicación estará disponible en tu navegador en la dirección: **[http://localhost:3000](http://localhost:3000)**

---

## 🔒 Privacidad y Cumplimiento Normativo
* **Anonimización de Telemetría:** El seguimiento de eventos y tiempos de permanencia (`visitor.js`) opera mediante identificadores anónimos de visitante (`idVisitante`), excluyendo estrictamente cualquier dato personal identificable (PII) de los registros analíticos.
* **Gestión Segura de Sesión:** Los datos de contacto temporales para la coordinación de pedidos se manejan de manera volátil en la sesión del navegador (`sessionStorage`), evitando almacenamiento persistente innecesario en equipos compartidos.

---

## 👥 Créditos y Autoría
* **Proyecto:** EMPRENDITIENDA — Sistema Multi-Tienda y Recomendación Inteligente
* **Autoría:** Sebasthian Rodriguez Cordova, Leonel Solano Amante, Flor Soncco Alarcon, Maikol Torres Leon, Andres Copara Soncco
* **Institución / Contexto:** Ingeniería Informática — Universidad Peruana Cayetano Heredia (UPCH)
* **Año:** 2026
