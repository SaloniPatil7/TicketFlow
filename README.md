# Support Ticketing CRM

A full-stack customer support ticketing system. Built with Node.js/Express, MongoDB, and React (Bootstrap for styling).

## Tech Stack
- **Backend:** Node.js, Express, MongoDB (Mongoose)
- **Frontend:** React (Vite), React Router, Bootstrap, Axios
- **Deployment:** Render.com (both backend and frontend)

## Features
1. Create tickets (customer info, subject, description, auto-generated ticket ID)
2. List all tickets with clean table view
3. Search across name, ID, email, description (debounced, search-as-you-type)
4. Filter by status (Open / In Progress / Closed)
5. View ticket details, update status, and add notes

## Project Structure
```
datastraw-crm/
├── backend/          # Express API
│   ├── models/        # Mongoose schema
│   ├── controllers/   # Route handlers
│   ├── routes/        # API routes
│   └── server.js
└── frontend/          # React app (Vite)
    └── src/
        ├── api/        # Axios API client
        └── components/ # Page components
```

## Local Setup

### 1. MongoDB
Create a free MongoDB Atlas cluster: https://www.mongodb.com/cloud/atlas/register
- Create a database user + password
- Whitelist all IPs (0.0.0.0/0) for simplicity during dev
- Copy your connection string

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and paste your MongoDB connection string into MONGODB_URI
npm run dev
```
Backend runs on `http://localhost:5000`

### 3. Frontend
```bash
cd frontend
npm install
cp .env.example .env
# .env already points to http://localhost:5000/api/tickets — fine for local dev
npm run dev
```
Frontend runs on `http://localhost:5173`

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/tickets | Create a ticket |
| GET | /api/tickets?status=&search= | List tickets (filter/search) |
| GET | /api/tickets/:ticket_id | Get one ticket |
| PUT | /api/tickets/:ticket_id | Update status / add note |

## Deployment (Render.com)

### Backend
1. Push this repo to GitHub
2. On Render: New → Web Service → connect repo, root directory = `backend`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variable `MONGODB_URI` with your Atlas connection string
6. Deploy — note the live URL (e.g. `https://your-app.onrender.com`)

### Frontend
1. On Render: New → Static Site → connect repo, root directory = `frontend`
2. Build command: `npm install && npm run build`
3. Publish directory: `dist`
4. Add environment variable `VITE_API_URL` = `https://your-backend.onrender.com/api/tickets`
5. Deploy

## Approach & Notes
Built with a simple, normalized schema (tickets with embedded notes to avoid an unnecessary join for such small scope). Debounced search-as-you-type on the frontend to avoid hammering the API on every keystroke. Kept UI minimal with Bootstrap components rather than custom CSS, prioritizing working, readable code over polish given the timeline.
