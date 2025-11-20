const { chunkText } = require('./extraction.service');
const { embedDocuments, embedQuery } = require('../utils/embedding');

async function buildDocumentEmbeddings({ docId, text, filename, mimeType }) {
  const chunks = chunkText(text);
  if (chunks.length === 0) return [];
  const embeddings = await embedDocuments(chunks);
  return chunks.map((chunk, idx) => ({
    docId,
    text: chunk,
    chunkIndex: idx,
    filename,
    mimeType,
    embedding: embeddings[idx],
  }));
}

async function buildQueryEmbedding(query) {
  return embedQuery(query);
}

module.exports = {
  buildDocumentEmbeddings,
  buildQueryEmbedding,
};
