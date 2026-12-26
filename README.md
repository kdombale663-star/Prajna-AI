# Prajna AI — Understand Better. Learn Smarter.

A modern, interactive 3D educational technology academic prototype that guides students through the full adaptive learning loop:

**Login → Dashboard → Upload PDF → Document Analysis → AI Explanation → Interactive Quiz → Quiz Results → Misunderstanding Detection → Adaptive Re-teaching → Verification Quiz → Updated Learning Progress → Dashboard**

## Architecture & Technology Responsibilities

1. **JavaScript (`.js`, `.jsx`) + HTML5 + CSS3 + Three.js**: Powers the complete interactive frontend, routing (14 screens), PDF.js client-side validation/extraction, Recharts analytics, LocalStorage persistence, and 8 unique procedural Three.js 3D educational scenes.
2. **Python (`/python_engine/`)**: Implements the reference PDF processor (`pdf_processor.py`) and adaptive learning / misunderstanding detection logic (`learning_engine.py`), mirrored deterministically in the browser by `src/utils/aiEngine.js` and `src/utils/pdfAnalyzer.js`.
3. **Java (`/java_backend/`)**: Optional zero-dependency JDK `HttpServer` starter (`PrajnaServer.java`) prepared for future backend expansion. The live prototype requires no server or API keys.

## Demo Login Credentials

- **Email:** `student@prajna.ai`
- **Password:** `prajna123`

## Application Routes

| Screen | Route |
| --- | --- |
| Login (Default Root) | `/` |
| Signup | `/signup` |
| Dashboard | `/dashboard` |
| My Library | `/library` |
| PDF Upload | `/upload` |
| PDF Reading & Analysis | `/document/:id` |
| AI Explanation | `/explanation/:topicId` |
| Interactive Quiz (+ Verification) | `/quiz/:topicId` (`?mode=verification`) |
| Quiz Results | `/results/:quizId` |
| Misunderstanding Detection | `/diagnosis/:topicId` |
| Adaptive Re-teaching | `/reteach/:topicId` |
| Progress Tracking | `/progress` |
| Learning History | `/history` |
| Profile & Settings | `/profile` |

## Unique 3D Educational Scenes (`src/three/scenes.js`)

- **Login (`book`)**: Floating articulated open hardcover book with procedural Python Loops pages and orbiting knowledge crystals.
- **Dashboard (`dashboard`)**: Interactive 3D progress gyroscope and sapphire mastery core.
- **PDF Upload (`upload`)**: Multi-sheet 3D PDF floating above a luminous tiered upload platform.
- **PDF Analysis (`analysis`)**: Exploded 3D document stack linked to floating topic prisms.
- **AI Explanation (`concept`)**: Interactive 3D Python loop execution ring with orbiting iterator cursor.
- **Diagnosis (`diagnosis`)**: Spatial 3D concept-mapping graph differentiated by color and geometry.
- **Adaptive Re-teaching (`pathway`)**: Ascending 3D staircase from confusion to mastery.
- **Progress (`progress`)**: Architectural 3D mastery pillars reflecting live topic scores.

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Run the Python learning engine example:

```bash
python3 python_engine/learning_engine.py
```

Run the optional Java starter backend:

```bash
cd java_backend
javac PrajnaServer.java && java PrajnaServer
```
