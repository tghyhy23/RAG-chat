# RAG-chat: Fullstack AI Integration

A small end-to-end **RAG (Retrieval-Augmented Generation)** demo:

- Upload documents (**PDF, CSV, TXT, etc.**)
- Extract and chunk the text
- Create embeddings and store them in **Pinecone**
- Semantic search over all extracted text
- Chat with a selected document using **Groq LLM**

**Tech stack:**

- Frontend: **React (Vite) + Bootstrap** (single-page app)
- Backend: **Node.js + Express**
- Vector DB: **Pinecone**
- LLM / Embedding: **Groq + HuggingFace (optional)**


---

## ✨ Features

- **Upload a document**
  - One file at a time
  - Supported types: `pdf`, `csv`, `txt` (extendable)

- **Text extraction**
  - PDF via `pdf-parse`
  - CSV via `csv-parse`
  - Plain text files directly

- **Chunking + Embedding**
  - Implemented in  
    `server/src/services/embedding.service.js`
  - Chunks are embedded and stored as vectors

- **Vector storage in Pinecone**
  - Each chunk is saved with metadata:
    - document ID
    - chunk index
    - raw text

- **Global semantic search**
  - Search **across all uploaded documents**
  - Works even **before selecting a specific document**

- **View extraction**
  - Select a document in the UI
  - View its extracted & chunked text

- **Q&A with a selected document**
  - Uses **Groq LLM**
  - Retrieves top-k relevant chunks from Pinecone
  - Sends them as context to the LLM for grounded answers


🔐Environment Variables (Backend)

Create server/.env:

PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX_NAME=your_pinecone_index_name
PINECONE_REGION=your_pinecone_region

HF(huggingface_API)= your_huggingface_api_key
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=your_groq_model

PORT=3000

🚀 Getting Started
1. Clone the repo
git clone https://github.com/tghyhy23/RAG-chat.git
cd RAG-chat
2. Backend setup (server/)
cd server
npm install
Create .env (see section above), then:
npm start
3. Frontend setup (client/)
cd ../client
npm install
npm run dev
Vite / React dev server usually runs at:
http://localhost:5173
