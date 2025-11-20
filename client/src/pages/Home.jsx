import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Spinner,
  Toast,
  ToastContainer,
} from "react-bootstrap";
import UploadZone from "../components/UploadZone.jsx";
import DocumentList from "../components/DocumentList.jsx";
import DocumentViewer from "../components/DocumentViewer.jsx";
import ChatInterface from "../components/ChatInterface.jsx";
import SearchBar from "../components/SearchBar.jsx"; // ⬅️ add this
import {
  uploadDocuments,
  fetchDocuments,
  fetchDocument,
  askQuestion,
  searchExtraction,
} from "../services/api.js";

export default function Home() {
  const [documents, setDocuments] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const loadDocs = async () => {
    const res = await fetchDocuments();
    setDocuments(res.data.metadata.documents || []);
  };

  useEffect(() => {
    loadDocs();
  }, []);

  const handleUpload = async (files) => {
    setLoading(true);
    try {
      await uploadDocuments(files);
      await loadDocs();
      setToast("Upload & indexing thành công!");
    } catch (err) {
      console.error(err);
      setToast("Upload thất bại");
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = async (doc) => {
    setLoading(true);
    try {
      const res = await fetchDocument(doc._id);
      const { document, extraction } = res.data.metadata;


      setSelectedDoc({
        ...document,
        extraction,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAsk = async (question, history) => {
    const res = await askQuestion({
      docId: selectedDoc._id,
      message: question, 
      history, 
    });

    return res.data.metadata.answer;
  };

  const handleGlobalSearch = async (q) => {
    const query = q.trim();
    if (!query) {
      setSearchResults([]);
      return;
    }

    setSearching(true);
    setLoading(true);
    try {
      const res = await searchExtraction(query);
      const results = res.data.metadata.results || [];
      setSearchResults(results);

      if (results.length === 0) {
        setToast("Không tìm thấy kết quả trong các tài liệu");
      }
    } catch (err) {
      console.error(err);
      setToast("Search thất bại");
    } finally {
      setSearching(false);
      setLoading(false);
    }
  };

  const handleClickSearchResult = async (match) => {
    setLoading(true);
    try {
      const res = await fetchDocument(match.docId);
      const { document, extraction } = res.data.metadata;

      setSelectedDoc({
        ...document,
        extraction,
      });


    } catch (err) {
      console.error(err);
      setToast("Không thể tải tài liệu");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid className="py-4 bg-light min-vh-100">
      <h2 className="mb-4 text-center fw-bold">RAG Chat</h2>
      {/* 🔍 Search extracted text BEFORE selecting any doc */}
      <Row className="mb-3">
        <Col md={{ span: 8, offset: 2 }}>
          <SearchBar onSearch={handleGlobalSearch} />
        </Col>
      </Row>
      <UploadZone onUpload={handleUpload} />

      {(loading || searching) && (
        <div className="text-center my-2">
          <Spinner animation="border" size="sm" />{" "}
          <span>{searching ? "Searching..." : "Processing..."}</span>
        </div>
      )}

      <Row className="mt-3 g-3">
        <Col md={3}>
          <h5 className="mb-2">Documents</h5>
          <DocumentList
            documents={documents}
            selectedId={selectedDoc?._id}
            onSelect={handleSelect}
          />
        </Col>
        <Col md={5}>
          <h5 className="mb-2">
            {searchResults.length > 0
              ? `Search results (${searchResults.length})`
              : "Extraction"}
          </h5>

          {/* Nếu có kết quả search → show list, ngược lại show DocumentViewer */}
          {searchResults.length > 0 ? (
            <div
              className="border rounded p-3 bg-white shadow-sm"
              style={{ maxHeight: 450, overflowY: "auto" }}
            >
              {searchResults.map((m) => (
                <div
                  key={m.id}
                  className="mb-3 p-2 rounded border"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleClickSearchResult(m)}
                >
                  <div className="small text-muted mb-1">
                    {m.filename || m.docId} • chunk {m.chunkIndex} • score{" "}
                    {m.score.toFixed(3)}
                  </div>
                  <div>{m.text}</div>
                </div>
              ))}
            </div>
          ) : (
            <DocumentViewer document={selectedDoc} />
          )}
        </Col>
        <Col md={4}>
          <h5 className="mb-2">Q&A</h5>
          <ChatInterface selectedDocument={selectedDoc} onAsk={handleAsk} />
        </Col>
      </Row>

      <ToastContainer position="bottom-end" className="p-3">
        <Toast
          onClose={() => setToast("")}
          show={!!toast}
          delay={2500}
          autohide
          bg="dark"
        >
          <Toast.Body className="text-white">{toast}</Toast.Body>
        </Toast>
      </ToastContainer>
    </Container>
  );
}
