const { Pinecone } = require("@pinecone-database/pinecone");
const dotenv = require("dotenv");

dotenv.config();

if (!process.env.PINECONE_API_KEY) {
  throw new Error("PINECONE_API_KEY is missing in .env");
}

const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

const indexName = process.env.PINECONE_INDEX_NAME;

async function getPineconeIndex() {
  if (!indexName) {
    throw new Error("PINECONE_INDEX_NAME is missing in .env");
  }
  return pinecone.index(indexName);
}

module.exports = {
  pinecone,
  indexName,
  getPineconeIndex,
};
