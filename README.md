# 🦘 AussIe In WorldCup

An AI-powered RAG (Retrieval-Augmented Generation) chatbot about the Australian Socceroos at the 2026 FIFA World Cup. Ask anything about the squad, fixtures, history, tactics, and opponents — and get accurate, context-aware answers powered by real data.

![Aussie In WorldCup](./client/public/Main.png)
![Aussie In WorldCup](./client/public/Admin.png)

---

## 🚀 Live Demo

[AssIe In Worldcup](https://aussie-in-worldcup.vercel.app/)

---

## 📖 What Is RAG?

RAG (Retrieval-Augmented Generation) is an AI architecture that combines a vector search engine with a large language model. Instead of relying solely on the model's training data, the app:

1. Converts your question into a vector embedding
2. Searches a vector database for the most relevant content chunks
3. Passes those chunks as context to the LLM
4. Returns a grounded, accurate answer based on real data

This means the chatbot only answers from the Socceroos content that has been ingested — no hallucinations, no guessing.

---

## ✨ Features

- 💬 AI chatbot powered by Claude API (Anthropic)
- 🔍 Semantic vector search via LanceDB
- 📄 Document ingestion with paragraph-based sliding window chunking
- 🗄️ MongoDB for document metadata storage
- 🔐 Secure admin login with JWT and bcrypt-hashed passwords
- 👥 Role-based access — admin (full access) and demo (read-only)
- 🗑️ Synced deletion — removing a document clears it from both MongoDB and LanceDB
- 📱 Responsive design for mobile and desktop
- ✍️ Markdown rendering for AI responses

---

## 🛠️ Tech Stack

### Frontend

- React (Vite)
- Bootstrap 5 + custom CSS
- react-markdown
- Axios

### Backend

- Node.js + Express
- MongoDB + Mongoose
- LanceDB (local vector database)
- OpenAI Embeddings (`text-embedding-3-small`)
- Anthropic Claude API (generation + reranking)
- JWT (`jsonwebtoken`) + `bcrypt` for authentication

### Deployment

- Frontend → Vercel
- Backend → Railway

---

## 🏗️ Architecture

```
User Query
    │
    ▼
Generate Embedding (OpenAI)
    │
    ▼
Vector Search (LanceDB) ──── Cosine Similarity ──── Top K Chunks
    │
    ▼
Rerank Chunks (Claude API)
    │
    ▼
Generate Response (Claude API)
    │
    ▼
Return Answer + Sources
```

### Chunking Strategy

Documents are split using a **paragraph-based sliding window chunker** — each chunk preserves paragraph boundaries for better semantic coherence. Chunk size is approximately 400 characters.

### Similarity Scoring

LanceDB returns cosine distances which are converted to similarity scores using `1 - distance`. A configurable threshold filters out low-relevance chunks before passing them to the LLM.

---

## ⚙️ Environment Variables

Create a `.env` file in the root of your backend:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
JWT_SECRET=a_long_random_string
ADMIN_PASSWORD=your_admin_password
TOP_K=20
MIN_SIMILARITY=0.20
```

- `JWT_SECRET` — signs login tokens. Generate one with `openssl rand -hex 32`.
- `ADMIN_PASSWORD` — used only by the seed script to create the admin user.

---

## 🖥️ Running Locally

### Prerequisites

- Node.js v20.6+ (for `--env-file`)
- MongoDB (local or Atlas)
- OpenAI API key
- Anthropic API key

### Backend

```bash
cd server
yarn install
yarn seed   # creates the admin and demo users
yarn dev
```

Server runs on `http://localhost:8000`

### Frontend

```bash
cd client
yarn install
yarn dev
```

Frontend runs on `http://localhost:5173`

---

## 🔐 Admin Panel

The admin panel allows you to upload and manage documents that power the chatbot.

**Access:** Click the **Admin** button in the navbar and log in with your email and password. The login returns a JWT, which is stored in the browser and sent with every admin request.

**Users:** There is no sign-up page. Run `yarn seed` in `server/` to create (or update) the two users:

| User | Email | Password | Access |
| --- | --- | --- | --- |
| Admin | `admin@worldcup.com` | `ADMIN_PASSWORD` from `.env` | Full access |
| Demo | `demo@worldcup.com` | `demo123` | Read-only |

To seed the production database, run the seed with the production connection string:

```bash
MONGO_URI="<production connection string>" ADMIN_PASSWORD="<live admin password>" yarn seed
```

**Upload a document:**

- Enter a title, select a type (player, team, match, history, etc.), and paste the content
- The document is stored in MongoDB and automatically chunked and embedded into LanceDB

**Delete a document:**

- Click the delete button next to any document
- This removes it from both MongoDB and LanceDB simultaneously

**Demo access:** Click **Admin** and log in with `demo@worldcup.com` / `demo123` to explore the dashboard in read-only mode.

---

## 📁 Project Structure

```
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # Chatbox, AdminPanel, Navbar
│   │   ├── api/             # axios.js — API calls
│   │   └── App.css          # Global styles
│
├── server/                  # Express backend
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API routes (incl. login)
│   ├── services/            # RAG pipeline, vector store
│   ├── middleware/          # JWT auth + admin role check
│   ├── scripts/             # seedUsers.js — creates admin and demo users
│   ├── utils/               # jwt.js — sign and verify tokens
│   └── index.js             # Entry point
```

---

## 🌏 About the Socceroos at 2026

Australia are competing in **Group D** of the 2026 FIFA World Cup alongside co-hosts USA, Turkey, and Paraguay. Under head coach **Tony Popovic**, the squad features 17 first-time World Cup participants alongside veterans like Mat Ryan, Mathew Leckie, and captain Jackson Irvine.

**Results so far:**

- ✅ June 14 — Australia 2-0 Turkey — Vancouver
- ❌ June 20 — USA 2-0 Australia — Seattle
- 🟡 June 26 — Paraguay vs Australia — Santa Clara (upcoming)

## 👨‍💻 Author

**Brazesh Guragain**  
Full Stack Developer | Master of Technology in Software Engineering  
[brazeshguragain.com](https://brazeshguragain.com) · [LinkedIn](https://www.linkedin.com/in/brazesh-guragain-32a6661b0/) · [GitHub](https://github.com/bguragain1023-web)

---

## 📄 License

MIT
