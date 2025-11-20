
const { buildQueryEmbedding } = require("./embedding.service");
const { queryDocument } = require("./pinecone.service");
const { queryGroq } = require("../utils/groq"); 

class ChatService {
  static async chatWithDocument(docId, question) {
    const queryEmbedding = await buildQueryEmbedding(question);
    const matches = await queryDocument(docId, queryEmbedding, 5);

    if (!matches.length) {
      return {
        answer:
          "I could not find relevant information in this document for your question.",
        chunks: [],
      };
    }

    const context = matches
      .map((m, idx) => `Chunk #${idx + 1}:\n${m.metadata.text}`)
      .join("\n\n---\n\n");

    const messages = [
      {
        role: "system",
        content:
          "You are a helpful assistant. Answer the user strictly based on the provided document context. If the context is insufficient, say you are not sure based on the document.",
      },
      {
        role: "user",
        content: `Here is the document context:\n\n${context}\n\nUser question:\n${question}\n\nAnswer in the same language as the question.`,
      },
    ];

    const answer = await queryGroq(messages);

    return {
      answer,
      chunks: matches.map((m) => ({
        score: m.score,
        text: m.metadata.text,
        chunkIndex: m.metadata.chunkIndex,
        filename: m.metadata.filename,
      })),
    };
  }
}

module.exports = ChatService;
