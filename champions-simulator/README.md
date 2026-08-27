# Champions Simulator 26/27

Proyecto base multicapa: **React Native (Expo)** + **Spring Boot** + **SQL Server**.

Este es el andamiaje inicial del proyecto (estructura, entidades, endpoints básicos
y una pantalla funcional). Aún no incluye la lógica completa de la actividad
(fase de liga con 36 equipos, bombos, playoff, eliminatorias, etc.) — eso se
construye en una siguiente iteración sobre esta base.

## Arquitectura

| Componente    | Tecnología             | Puerto | Función               |
|---------------|-------------------------|-------:|------------------------|
| Frontend      | React Native (Expo)     | 19006  | Interfaz de usuario   |
| Backend       | Java 17 + Spring Boot 3 |   8080 | API REST              |
| Base de datos | SQL Server 2022         |   1433 | Persistencia          |

## Estructura de carpetas

```
champions-simulator/
├── backend/                # Spring Boot
│   ├── src/main/java/com/champions/simulator/
│   │   ├── controller/      # EquipoController, PartidoController
│   │   ├── model/           # Equipo, Partido (entidades JPA)
│   │   ├── repository/      # Repositorios JPA
│   │   ├── service/         # SimulacionService (lógica de simulación)
│   │   └── SimulatorApplication.java
│   ├── src/main/resources/application.properties
│   ├── pom.xml
│   └── Dockerfile
├── frontend/                # React Native (Expo)
│   ├── screens/HomeScreen.js
│   ├── services/api.js
│   ├── App.js
│   ├── package.json
│   ├── app.json
│   └── Dockerfile
├── database/
│   └── init.sql             # Script de creación de tablas + datos de ejemplo
└── docker-compose.yml
```

## Endpoints del backend

| Método | Ruta                          | Descripción                          |
|--------|-------------------------------|---------------------------------------|
| GET    | /api/equipos                  | Lista todos los equipos               |
| POST   | /api/equipos                  | Crea un equipo                        |
| GET    | /api/partidos                 | Lista todos los partidos              |
| POST   | /api/partidos                 | Crea un partido (local vs visitante)  |
| POST   | /api/partidos/{id}/simular    | Simula el resultado del partido       |

## Cómo correrlo

### Opción A: todo con Docker Compose

```bash
docker compose up -d --build
```

Esto levanta los 3 contenedores (SQL Server, backend, frontend-web) en la red
`champions-net`, con un volumen `db_data` para persistir la base de datos.

> Nota: React Native normalmente se prueba en un emulador/dispositivo, no en
> Docker. El Dockerfile del frontend expone la versión Web de Expo
> (`expo start --web`) para poder cumplir con el requisito de contenerización;
> para desarrollo real en el celular usa la Opción B.

### Opción B: desarrollo local (recomendado para el móvil)

**Base de datos** (solo el contenedor de SQL Server):
```bash
docker compose up -d database
```
Luego ejecuta `database/init.sql` contra el contenedor (con Azure Data Studio,
sqlcmd, o el cliente que prefieras) para crear las tablas y datos de ejemplo.

**Backend**:
```bash
cd backend
mvn spring-boot:run
```

**Frontend**:
```bash
cd frontend
npm install
npx expo start
```
Escanea el QR con la app **Expo Go** en tu celular (ambos deben estar en la
misma red). Recuerda cambiar `BASE_URL` en `services/api.js` por la IP local
de tu máquina en vez de `localhost`.

## Próximos pasos (según el documento de la actividad)

- Modelar la fase de liga completa (36 equipos, bombos, calendario suizo).
- Calcular la tabla de clasificación tras simular todos los partidos.
- Implementar el playoff y las eliminatorias hasta la final.
- Pantallas adicionales en el frontend: clasificación, calendario, bracket.
- Documentar Dockerfiles, redes, volúmenes y variables de entorno para la
  entrega formal de la actividad.
