import { ListGroup, Badge } from "react-bootstrap";

export default function DocumentList({ documents, selectedId, onSelect }) {
  return (
    <ListGroup className="shadow-sm">
      {documents.map((doc) => (
        <ListGroup.Item
          key={doc._id}
          action
          active={doc._id === selectedId}
          onClick={() => onSelect(doc)}
          className="d-flex justify-content-between align-items-center"
        >
          <span>{doc.title}</span>
          <Badge bg="secondary">{Math.round((doc.size || 0) / 1024)} KB</Badge>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}
