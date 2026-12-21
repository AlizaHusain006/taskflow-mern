# TaskFlow — Personal Task & Assignment Tracker

**TaskFlow** is a full-stack MERN application built to solve a simple, everyday problem: keeping track of tasks, deadlines, and priorities in one clean, responsive workspace without heavy setup or cluttered UI.

It pairs a minimalist **Claymorphism + Y2K** design (matte pastel depth, crisp pill borders, zero glassmorphism) with subtle guiding micro-animations and an interactive headphone-wearing file mascot that smoothly dims the screen to open the **References** panel.

## Features & Functionality

- **Full Task CRUD:** Create, view, edit, and delete tasks with persistent MongoDB storage.
- **Live Summary Counters:** Real-time **Total**, **Pending**, **In Progress**, and **Completed** clay cards.
- **Inline Status Updates:** Change task status directly from each card without opening the edit form.
- **Search & Multi-Filter Bar:** Filter by keyword (title/description), status, and priority, with a **Clear** button.
- **Client & Server Validation:** Prevents blank or oversized inputs with inline soft-pulse feedback and returns structured JSON errors from Express and Mongoose.
- **Dark Mode Toggle:** Switch between light pastel clay and dark mode.
- **Guiding Micro-Animations:** Smooth pop-in for new cards, slide-out on delete, completion bounce, empty-state nudge, and `prefers-reduced-motion` support.
- **Interactive File Mascot & References Page:** Clicking the cute headphone-wearing SVG file mascot dims the backdrop and opens project credits, stack links, and AI tool references (closes via **Back to Tasks**, backdrop click, or `Escape`).

## Technologies Used

- **Frontend:** React.js (Vite), plain CSS (Claymorphism + Y2K aesthetic)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Utilities:** `cors`, `dotenv`, `nodemon`
- **AI Development Tool:** [Code0 VS Code Extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0) (`frigga.code0`)

## Application Architecture

TaskFlow follows a clean client–server REST architecture:

```text
React Frontend (Vite)  ── HTTP / JSON ──▶  Express API (Node.js)  ── Mongoose ──▶  MongoDB
```

```text
taskflow-mern/
├── server/
│   ├── config/
│   │   └── db.js                        # MongoDB connection
│   ├── models/
│   │   └── Task.js                      # Mongoose schema & validations
│   ├── routes/
│   │   └── taskRoutes.js                # REST CRUD + query filters
│   ├── middleware/
│   │   └── errorHandler.js              # Centralized JSON error handler
│   ├── .env.example
│   ├── package.json
│   └── server.js                        # Express app entry point
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.jsx             # Create / edit task form
│   │   │   ├── TaskList.jsx             # Clay cards, inline status, edit/delete
│   │   │   ├── FilterBar.jsx            # Search + status/priority filters
│   │   │   ├── FileMascot.jsx           # Inline SVG mascot with headphones
│   │   │   └── ReferencesPage.jsx       # Dimmed overlay references view
│   │   ├── services/
│   │   │   └── api.js                   # Fetch wrapper for backend API
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── docs/
│   ├── taskflow-home.png
│   ├── code0-task1-findings.png
│   ├── code0-task1-summary.png
│   └── code0-task2-error-handler.png
├── .gitignore
└── README.md
```

### API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check (`{ status: "ok" }`) |
| `GET` | `/api/tasks` | Fetch tasks (supports `?status=`, `?priority=`, `?search=`) |
| `GET` | `/api/tasks/:id` | Fetch a single task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update a task (with `runValidators: true`) |
| `DELETE` | `/api/tasks/:id` | Delete a task |

## Setup & Installation Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally **or** a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Clone the repository
```bash
git clone https://github.com/AlizaHusain006/taskflow-mern.git
cd taskflow-mern
```

### 2. Configure environment variables
Copy the example env files:
- Copy `server/.env.example` → `server/.env` and set your MongoDB URI:
  ```env
  MONGO_URI=mongodb://localhost:27017/taskflow
  PORT=5000
  ```
- Copy `client/.env.example` → `client/.env`:
  ```env
  VITE_API_URL=http://localhost:5000/api
  ```

### 3. Install dependencies
```bash
cd server && npm install
cd ../client && npm install
```

## Instructions to Run the Application

Open two terminals:

**Terminal 1 — Backend API**
```bash
cd server
npm run dev
```

**Terminal 2 — React Frontend**
```bash
cd client
npm run dev
```

Open the local URL printed by Vite (typically **`http://localhost:5173`**).

## Screenshots

### Main TaskFlow UI
Minimalist pastel claymorphism + Y2K layout with summary cards, task creation form, filter bar, empty-state nudge, and the headphone-wearing file mascot leading to the **References** panel:

![TaskFlow Main UI](docs/taskflow-home.png)

### Code0 Review & Implementation Evidence

| Schema Review — Key Findings | Schema Review — Summary & Minimal Fixes |
| --- | --- |
| ![Code0 Task 1 Key Findings](docs/code0-task1-findings.png) | ![Code0 Task 1 Summary](docs/code0-task1-summary.png) |

**Updated `server/middleware/errorHandler.js` (after Code0 review):**

![Updated Express error handler](docs/code0-task2-error-handler.png)

## AI Development Experience (Code0)

I used the **Code0 VS Code Extension (`frigga.code0`)** during the review, validation, and debugging phase of development to inspect my backend schema, Express error middleware, and React filter component. Rather than blindly applying every suggestion, I checked each recommendation against actual Mongoose and React behavior—keeping genuine improvements and rejecting suggestions that would have introduced regressions.

## Specific Tasks Completed with Code0

### 1. Mongoose Schema & Edge-Case Validation Review (`server/models/Task.js`)
- **How Code0 helped:** Reviewed `taskSchema` and flagged three key points: update queries bypassing validators unless `runValidators: true` is passed, `OverwriteModelError` risks on module re-import, and blank-title edge cases.
- **What I independently verified:** Confirmed `PUT /api/tasks/:id` already passed `runValidators: true`, verified `trim: true` + `required: true` behavior, and checked Mongoose model registration behavior.
- **Final outcome:** Added `minlength: [1, 'Title cannot be empty']` on `title` and updated the export to `mongoose.models.Task || mongoose.model('Task', taskSchema)` to prevent duplicate model registration.

### 2. Express Error Handler Audit (`server/middleware/errorHandler.js`)
- **How Code0 helped:** Verified that `CastError` (400), `ValidationError` (400), and unknown errors (500) returned clean JSON without leaking stack traces. Identified two low-risk improvements: handling MongoDB duplicate-key errors (`code === 11000` → `409 Conflict`) and masking raw `err.message` when `NODE_ENV === 'production'`.
- **What I independently verified:** Walked through every branch of `errorHandler.js` to confirm control flow and status codes returned clean JSON responses for invalid ObjectIds and missing fields.
- **Final outcome:** Added the `err.code === 11000` → `409` branch and production-safe error message masking before the generic error response.

### 3. React FilterBar & Accessibility Review (`client/src/components/FilterBar.jsx`)
- **How Code0 helped:** Audited default dropdown values, accessibility attributes (`id`, `aria-label`, `<label>` association), and clear-button visibility edge cases.
- **What I independently verified:** Caught two regressions in Code0's proposed diff:
  1. Removing `<option value="">All Statuses</option>` / `All Priorities` would break resetting filters to show all tasks and force `Pending` / `Low` as the first visible option.
  2. Changing `hasFilters` to `Object.keys(filters).length > 0` would keep the **Clear** button permanently visible because the `filters` object always holds all three keys.
- **Final outcome:** Rejected the two breaking changes to keep all newly created tasks visible by default and keep the **Clear** button working accurately, while noting the valid accessibility improvements.

## Testing & Known Limitations

- **Verified workflows:** Create, edit, inline status change, search, status/priority filtering, delete confirmation, persistence across page refresh, dark mode toggle, and mascot-triggered dimmed References overlay.
- **API checks:** Verified `/api/health`, validation errors on missing/empty fields, and clean `400` responses for malformed ObjectIds.
- **Known limitations:** No user authentication (single-user local/personal task board) and no automated Jest/Playwright test suite included yet.
