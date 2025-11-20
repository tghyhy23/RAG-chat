const fs = require("fs").promises;
const path = require("path");
const { parse: parseCsv } = require("csv-parse/sync");

const pdfParse = require("pdf-parse");

async function extractTextFromFile(filePath, mimeType) {
  const ext = path.extname(filePath).toLowerCase();

  if (mimeType === "application/pdf" || ext === ".pdf") {
    const data = await fs.readFile(filePath);
    const pdf = await pdfParse(data);
    return pdf.text;
  }

  if (ext === ".csv" || mimeType === "text/csv") {
    const data = await fs.readFile(filePath, "utf8");
    const rows = parseCsv(data);
    return rows.map((r) => r.join(", ")).join("\n");
  }

  if (mimeType?.startsWith("text/") || [".txt", ".md", ".json"].includes(ext)) {
    return fs.readFile(filePath, "utf8");
  }

  return `Binary or image file: ${path.basename(filePath)}`;
}

function chunkText(text, chunkSize = 800, overlap = 200) {
  const chunks = [];
  let start = 0;

  while (start < text.length) {
    const end = Math.min(start + chunkSize, text.length);
    const chunk = text.slice(start, end).trim();
    if (chunk) chunks.push(chunk);
    start += chunkSize - overlap;
  }

  return chunks;
}

module.exports = {
  extractTextFromFile,
  chunkText,
};
