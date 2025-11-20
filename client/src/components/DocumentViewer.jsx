import { Card } from "react-bootstrap";

export default function DocumentViewer({ document }) {
  if (!document) {
    return (
      <Card className="h-100">
        <Card.Body className="text-muted d-flex align-items-center justify-content-center">
          Select a document to see its extraction
        </Card.Body>
      </Card>
    );
  }

  const extraction = document.extraction;

  if (!extraction) {
    return (
      <Card className="h-100">
        <Card.Body>
          <h6 className="mb-2">{document.title}</h6>
          <p className="mb-0 text-muted">
            No extraction data available for this document.
          </p>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="h-100 shadow-sm">
      <Card.Body className="d-flex flex-column">
        {/* Header info */}
        <div className="mb-2">
          <h6 className="mb-1">{document.title}</h6>
          <small className="text-muted">
            {Math.round((document.size || 0) / 1024)} KB •{" "}
            {extraction.chunkCount} chunk(s)
          </small>
        </div>

        {/* Extracted text */}
        <div
          className="mt-2 p-2 border rounded bg-light flex-grow-1"
          style={{
            whiteSpace: "pre-wrap",
            overflowY: "auto",
            maxHeight: "60vh",
            fontSize: "0.9rem",
          }}
        >
          {extraction.rawText}
        </div>
      </Card.Body>
    </Card>
  );
}
