
const { pipeline } = require('@xenova/transformers');

let embedderPromise = null;

async function getEmbedder() {
  if (!embedderPromise) {
    embedderPromise = pipeline(
      'feature-extraction',
      'Xenova/all-MiniLM-L6-v2' 
    );
  }
  return embedderPromise;
}


async function getEmbedding(text) {
  const cleaned = text.replace(/\n/g, ' ').trim();
  const embedder = await getEmbedder();

  const output = await embedder(cleaned, {
    pooling: 'mean',
    normalize: true,
  });


  return Array.from(output.data); 
}

async function embedDocuments(chunks) {
  if (!Array.isArray(chunks)) {
    throw new Error('embedDocuments expects an array of strings');
  }

  const vectors = [];
  for (const chunk of chunks) {
    const vec = await getEmbedding(chunk);
    vectors.push(vec);
  }
  return vectors;
}

async function embedQuery(query) {
  return getEmbedding(query);
}

module.exports = {
  getEmbedding,
  embedDocuments,
  embedQuery,
};
