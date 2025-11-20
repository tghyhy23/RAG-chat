RAG-chat: Fullstack AI Integration
A small end-to-end RAG (Retrieval-Augmented Generation) demo:

- Upload documents (PDF, CSV, TXT, etc.)

- Extract and chunk the text

- Create embeddings and store them in Pinecone

- Semantic search over all extracted text

- Chat with a selected document using Groq LLM

Front-end is a single-page React app (Bootstrap UI).
Back-end is Node.js + Express.


✨ Features

- Upload a document (one file at a time)
- Text extraction:
- PDF via pdf-parse
- CSV via csv-parse
- Plain/text files directly
- Chunking + Embedding (see src/services/embedding.service.js)
- Vector storage in Pinecone
- Global semantic search across all uploaded documents (before selecting any)
- View extraction of the selected document
- Q&A with the selected doc using Groq


🔐 Environment Variables (Backend)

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
