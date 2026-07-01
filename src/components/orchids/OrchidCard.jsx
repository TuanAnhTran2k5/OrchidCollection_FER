import Badge from "react-bootstrap/Badge";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";
import { ROUTE } from "../../models/routerPath";

function OrchidCard({ orchid }) {
  return (
    <Card className="h-100 shadow-sm orchid-card">
      <Card.Img
        variant="top"
        src={orchid.image}
        alt={orchid.name}
        className="orchid-img"
      />

      <Card.Body>
        <Card.Title className="orchid-title">{orchid.name}</Card.Title>

        <Card.Text className="orchid-text">
          <strong>Origin:</strong> {orchid.origin}
          <br />
          <strong>Color:</strong> {orchid.color}
          <br />
          <strong>Category:</strong> {orchid.category}
          <br />
          <strong>Rating:</strong> {"⭐".repeat(orchid.rating)}
          <br />
          <strong>Likes:</strong> {orchid.numberOfLike}
        </Card.Text>

        <div className="mb-3">
          {orchid.isSpecial && (
            <Badge bg="danger" className="me-2">
              Special
            </Badge>
          )}

          {orchid.isNatural && (
            <Badge bg="success" className="me-2">
              Natural
            </Badge>
          )}
        </div>

        <Button
          as={Link}
          to={ROUTE.detail(orchid.id)}
          variant="primary"
          className="w-100"
        >
          View Detail
        </Button>
      </Card.Body>
    </Card>
  );
}

export default OrchidCard;