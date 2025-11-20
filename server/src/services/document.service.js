
const fs = require("fs");
const path = require("path");
const mime = require("mime-types");
const { AuthFailureError } = require("../core/error.response");
const { extractTextFromFile } = require("./extraction.service");
const {
  buildDocumentEmbeddings,
  buildQueryEmbedding,
} = require("./embedding.service");
const {
  upsertDocumentVectors,
  queryAllDocuments,
} = require("./pinecone.service");

class DocumentService {
  static uploadDocument = async (req) => {
    console.log("=== FILE RECEIVED ===");
    console.log(req.file);
    console.log("=====================");
    if (!req.file) throw new AuthFailureError("No file uploaded");

    const docId = req.file.filename; 
    const filePath = req.file.path; 

    const text = await extractTextFromFile(filePath, req.file.mimetype);

    const vectors = await buildDocumentEmbeddings({
      docId,
      text,
      filename: req.file.originalname,
      mimeType: req.file.mimetype,
    });


    await upsertDocumentVectors(docId, vectors);


    return {
      docId,
      originalName: req.file.originalname,
      storedName: req.file.filename,
      size: req.file.size,
      chunks: vectors.length,
      path: `src/uploads/${req.file.filename}`,
    };
  };

  static list = async () => {
    const uploadDir = path.join(process.cwd(), "src", "uploads");

    const files = fs.readdirSync(uploadDir);

    const documents = files.map((filename) => {
      const filePath = path.join(uploadDir, filename);
      const stat = fs.statSync(filePath);

      return {
        _id: filename, 
        title: filename,
        size: stat.size,
        path: `src/uploads/${filename}`,
      };
    });

    return { documents };
  };

  static readDocument = async (req) => {
    const { docId } = req.params;

    if (!docId) throw new Error("docId is required");

    const uploadDir = path.join(process.cwd(), "src", "uploads");
    const filePath = path.join(uploadDir, docId);

    if (!fs.existsSync(filePath)) {
      throw new Error(`Document with id ${docId} not found`);
    }

    const stat = fs.statSync(filePath);
    const mimeType = mime.lookup(filePath) || "application/octet-stream";
    const text = await extractTextFromFile(filePath, mimeType);

    const chunkSize = 1000; 
    const chunks = [];
    for (let i = 0; i < text.length; i += chunkSize) {
      chunks.push({
        index: chunks.length,
        start: i,
        end: i + chunkSize,
        text: text.slice(i, i + chunkSize),
      });
    }

    return {
      document: {
        _id: docId,
        title: docId,
        size: stat.size,
        path: `src/uploads/${docId}`,
      },
      extraction: {
        rawText: text,
        chunks,
        chunkCount: chunks.length,
      },
    };
  };
  static searchExtraction = async (req) => {
    const q = req.query.q;
    if (!q) {
      throw new Error('Query parameter "q" is required');
    }

    const queryEmbedding = await buildQueryEmbedding(q);
    const matches = await queryAllDocuments(queryEmbedding, 10);
    const results = matches.map((m) => ({
      id: m.id,
      score: m.score,
      docId: m.metadata.docId,
      text: m.metadata.text,
      chunkIndex: m.metadata.chunkIndex,
      filename: m.metadata.filename,
      mimeType: m.metadata.mimeType,
    }));

    return { results };
  };
}

module.exports = DocumentService;
