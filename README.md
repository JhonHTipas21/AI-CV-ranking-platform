# Plataforma de Vacantes con Parser de CV

Plataforma pensada para reclutadores que permite **crear vacantes, analizar CVs automáticamente con IA y obtener un puntaje de compatibilidad** según stack tecnológico y años de experiencia.

## Arquitectura del proyecto

El proyecto está organizado como un monorepo con tres piezas principales:

- **backend-api (Node.js + Express)**  
  - Expone endpoints REST para gestionar vacantes.  
  - Se comunica con el microservicio de CV para analizar el texto del candidato.  
  - Incluye un panel web básico (EJS) para que el reclutador pueda usar el sistema sin herramientas externas.

- **cv-parser-service (Python + FastAPI + spaCy)**  
  - Recibe el texto completo del CV.  
  - Extrae el stack tecnológico (Python, JavaScript, Java, .NET, DevOps, etc.).  
  - Estima años de experiencia y nivel de seniority (junior, mid, senior).

- **Panel de reclutador**  
  - Interfaz web integrada en `backend-api` (vista EJS) donde el reclutador puede:  
    - Crear nuevas vacantes.  
    - Ver vacantes existentes.  
    - Pegar el texto de un CV y obtener un **score de match** y el stack detectado.

Estructura general:

```bash
vacantes-cv-platform/
  backend-api/
  cv-parser-service/
  recruiter-panel/   # (opcional si se crea un frontend separado más adelante)
  docker/
  docs/


Tecnologías principales
Backend API: Node.js, Express, EJS, Axios, Nodemon

Microservicio IA: Python, FastAPI, spaCy, NLTK, Uvicorn

Estilo UI: HTML + CSS simple con diseño tipo “dashboard” para reclutadores

Cómo levantar el proyecto
1. Clonar el repositorio
bash
git clone https://github.com/tu-usuario/vacantes-cv-platform.git
cd vacantes-cv-platform
2. Backend API (Node.js)
bash
cd backend-api
npm install
Variables de entorno (archivo .env en backend-api):

text
PORT=3000
CV_PARSER_URL=http://localhost:8000
Levantar en modo desarrollo:

bash
npm run dev
API disponible en: http://localhost:3000/api

Panel web del reclutador en: http://localhost:3000/

3. Microservicio de CV (FastAPI)
bash
cd ../cv-parser-service
python -m venv venv
# PowerShell
.\venv\Scripts\Activate.ps1
# CMD
venv\Scripts\activate

pip install -r requirements.txt
python -m spacy download en_core_web_sm
Levantar el servidor:

bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
Documentación interactiva (Swagger): http://localhost:8000/docs

Documentación Redoc: http://localhost:8000/redoc

Flujo básico para el reclutador
Abrir el panel web: http://localhost:3000/.

Crear una nueva vacante indicando:

Título del cargo.

Stack requerido (lista de tecnologías separadas por comas).

Años de experiencia mínima.

Seleccionar el ID de la vacante, pegar el texto del CV de un candidato y ejecutar la evaluación.

Ver el resultado:

Puntaje de match en porcentaje.

Stack tecnológico detectado.

Años de experiencia estimados.

Seniority (junior/mid/senior).

Endpoints principales
Backend API (Node.js)
POST /api/vacantes
Crea una vacante.

GET /api/vacantes
Lista todas las vacantes.

POST /api/vacantes/{id}/parse-cv
Envía el texto del CV al microservicio y devuelve el match con la vacante.

Microservicio CV (FastAPI)
POST /api/analyze
Request:

json
{
  "text": "Texto plano del CV..."
}
Response:

json
{
  "stack": ["python", "javascript"],
  "experienciaTotal": 4,
  "seniority": "mid"
}
Posibles mejoras futuras
Persistencia real con base de datos (PostgreSQL/Supabase en lugar de arrays en memoria).

Integración de modelos de lenguaje más avanzados para análisis de CV (LLMs).

Panel de reclutador separado con React/Next.js y diseño más avanzado.

Autenticación para reclutadores y empresas.

Filtros avanzados de vacantes por stack, nivel y ubicación.

Cómo contribuir
Haz un fork del repositorio.

Crea una rama para tu feature o fix:

bash
git checkout -b feature/nueva-funcionalidad
Haz tus cambios y crea un commit descriptivo.

Envía un Pull Request a la rama principal.
