import { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";

export default function ChatInterface({ selectedDocument, onAsk }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim() || !selectedDocument) return;

    const userMsg = { role: "user", content: question };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const answer = await onAsk(question, [...messages, userMsg]);
      const assistantMsg = { role: "assistant", content: answer };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error("Chat error:", err.response?.data || err.message);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "⚠️ Error calling chat API.",
        },
      ]);
    } finally {
      setQuestion("");
    }
  };

  return (
    <Card className="shadow-sm h-100 d-flex flex-column">
      <Card.Header>
        <strong>Chat with document</strong>
      </Card.Header>
      <Card.Body className="d-flex flex-column" style={{ maxHeight: 400 }}>
        <div className="flex-grow-1 mb-3 overflow-auto">
          {!selectedDocument && (
            <p className="text-muted">Select a document to start chatting.</p>
          )}
          {messages.map((m, i) => (
            <div
              key={i}
              className={`mb-2 ${
                m.role === "user" ? "text-end" : "text-start"
              }`}
            >
              <div
                className={`d-inline-block px-3 py-2 rounded-3 ${
                  m.role === "user" ? "bg-primary text-white" : "bg-light"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}
        </div>

        <Form onSubmit={handleSubmit}>
          <Form.Control
            placeholder={
              selectedDocument
                ? "Ask something about this document..."
                : "Select a document first..."
            }
            value={question}
            disabled={!selectedDocument}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <Button
            className="mt-2 w-100"
            type="submit"
            disabled={!selectedDocument}
          >
            Ask
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
