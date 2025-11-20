// src/services/pinecone.service.js
const { getPineconeIndex } = require("../configs/pinecone.config");

async function upsertDocumentVectors(docId, vectors) {
  const index = await getPineconeIndex();

  const records = vectors.map((v) => ({
    id: `${docId}::${v.chunkIndex}`,
    values: v.embedding,
    metadata: {
      docId,
      text: v.text,
      chunkIndex: v.chunkIndex,
      filename: v.filename,
      mimeType: v.mimeType,
    },
  }));

  await index.upsert(records);
}

async function queryDocument(docId, queryEmbedding, topK = 5) {
  const index = await getPineconeIndex();

  const res = await index.query({
    topK,
    vector: queryEmbedding,
    includeMetadata: true,
    filter: { docId },
  });

  return res.matches || [];
}

async function queryAllDocuments(queryEmbedding, topK = 10) {
  const index = await getPineconeIndex();

  const res = await index.query({
    topK,
    vector: queryEmbedding,
    includeMetadata: true,
  });

  return res.matches || [];
}

module.exports = {
  upsertDocumentVectors,
  queryDocument,
  queryAllDocuments,
};
