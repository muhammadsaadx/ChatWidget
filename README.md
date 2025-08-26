1. **Clone repo:**

```bash
git clone <repo-url>
cd <repo-name>
```

2. **Backend setup:**

```bash
cd backend
npm install
npm start
```

3. **Frontend setup:**

```bash
cd frontend
npm install
npm run dev
```


```bash
root/
 ├── backend/                  # Node.js backend (all AI/RAG logic lives here)
 │    ├── node_modules/
 │    ├── src/
 │    │    ├── modules/
 │    │    │    ├── chat/          
 │    │    │    │    ├── chat.controller.js   # Handles /chat HTTP requests
 │    │    │    │    ├── chat.service.js      # RAG, vector DB, OpenAI API calls
 │    │    │    │    └── chat.routes.js       # Express routes
 │    │    │    │
 │    │    │    ├── memory/        # Optional conversation memory
 │    │    │    │    └── memory.service.js
 │    │    │    │
 │    │    │    └── upload/        # CSV/PDF uploads
 │    │    │         ├── upload.controller.js
 │    │    │         ├── upload.service.js
 │    │    │         └── upload.routes.js
 │    │    │
 │    │    ├── config/             # DB config, API keys
 │    │    │    └── env.js
 │    │    │
 │    │    ├── utils/              # Parsing CSV/PDF, formatting responses
 │    │    │    └── parser.js
 │    │    │
 │    │    ├── app.js              # Express setup + middleware
 │    │    └── server.js           # Starts the backend server
 │    │
 │    ├── .env                     # OpenAI, Pinecone/Chroma API keys
 │    ├── package.json
 │    └── README.md
 │
 └── frontend/                   # React frontend (UI only)
      ├── node_modules/
      ├── src/
      │    ├── components/
      │    │    └── ChatWidget.jsx   # Chat interface
      │    ├── pages/
      │    │    └── Home.jsx
      │    ├── services/
      │    │    └── chatAPI.js       # Calls backend /chat endpoint
      │    ├── App.jsx
      │    └── main.jsx
      ├── public/
      ├── package.json
      ├── vite.config.js
      └── README.md
```