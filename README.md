# 🏥 SaludYa - Front-end (ReactJS)

Aplicación cliente desarrollada en **ReactJS + Vite** para el sistema de gestión de
citas de fisioterapia **SaludYa**. Consume la API REST documentada en Swagger
expuesta por el repositorio `saludYa_back`.

## 🚀 Características

- Autenticación con JWT y Context API
- Roles: `paciente`, `doctor`, `admin`
- Rutas protegidas por rol con React Router v6
- Flujo guiado de agendamiento de citas (5 pasos) con `useReducer`
- Consumo HTTP con Axios e interceptores (token + manejo de 401)
- Hooks personalizados: `useAuth`, `useAgendamiento`

## 🧱 Estructura

```
src/
├── components/      Header, Sidebar, RutaProtegida, Layout
├── context/         AuthContext, AgendamientoContext
├── hooks/           useAuth, useAgendamiento
├── pages/           Home, Login, Registro, AgendarCita,
│                    MisCitas, AgendaDoctor, PanelAdmin, ...
├── routes/          AppRoutes (definición de todas las rutas)
├── services/        api (axios), authService, citasService, adminService
├── App.jsx
├── main.jsx
└── styles.css
```

## ⚙️ Configuración

1. Copia `.env.example` a `.env` y ajusta la URL del backend:
   ```bash
   cp .env.example .env
   ```
2. Variables disponibles:
   - `VITE_API_URL` — URL base de la API (por defecto `http://localhost:3000/api`)

## 📦 Instalación

```bash
npm install
```

## ▶️ Ejecución en desarrollo

```bash
npm run dev
```
Abre el navegador en **http://localhost:5173**.

> Asegúrate de que el backend `saludYa_back` esté corriendo en
> `http://localhost:3000` (o cambia la URL en `.env`).

## 🏗️ Build de producción

```bash
npm run build
npm run preview
```

## 🌐 Despliegue

- **Vercel** (recomendado): conecta el repositorio y configura `VITE_API_URL`.
- **Netlify**: define el comando `npm run build` y publica la carpeta `dist/`.

## 👨‍💻 Autor

- Juan Pablo Salazar Achicanoy

Curso: **Desarrollo Web II** — Corporación Universitaria Iberoamericana — 2026.
