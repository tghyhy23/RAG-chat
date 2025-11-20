import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/v1/api",
});

export const uploadDocuments = (files) => {
  const formData = new FormData();
  formData.append("file", files[0]);

  return api.post("/document/uploadDocument", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const fetchDocuments = () => api.get("/document/list");
export const fetchDocument = (id) => api.get(`/document/readDocument/${id}`);
export async function askQuestion({ docId, message, history }) {
  console.log("DOCID", docId);
  console.log("MESSAGE", message);

  return api.post("/chat/groq", {
    docId,
    message,
    history,
  });
}
export const searchExtraction = (q) =>
  api.get("/document/searchExtraction", { params: { q } });

export default api;
