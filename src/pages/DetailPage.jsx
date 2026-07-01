import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Alert,
  Badge,
  Button,
  Card,
  Col,
  Container,
  Row,
  Spinner,
  Tab,
  Tabs,
} from "react-bootstrap";
import { toast } from "react-toastify";

import { deleteOrchid, getOrchidById } from "../services/orchidService";
import { SUCCESS_MESSAGE } from "../models/successMessage";
import { ERROR_MESSAGE } from "../models/errorMessage";
import { ROUTE } from "../models/routerPath";
import { useSelector } from "react-redux";

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const [orchid, setOrchid] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrchidDetail = async () => {
    try {
      setLoading(true);
      const data = await getOrchidById(id);
      setOrchid(data);
    } catch (error) {
      setError(ERROR_MESSAGE.LOAD_ORCHID_FAILED);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrchidDetail();
  }, [id]);

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this orchid?",
    );

    if (!confirmDelete) return;

    try {
      await deleteOrchid(id);

      toast.success(SUCCESS_MESSAGE.DELETE_ORCHID_SUCCESS);
      navigate(ROUTE.HOME);
    } catch (error) {
      toast.error(ERROR_MESSAGE.DELETE_ORCHID_FAILED);
    }
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Loading orchid detail...</p>
      </Container>
    );
  }

  if (error || !orchid) {
    return (
      <Container className="py-5 text-center">
        <Alert variant="danger">Orchid Not Found</Alert>

        <Button as={Link} to={ROUTE.HOME} variant="primary" className="mt-3">
          Back to Home
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Button
        as={Link}
        to={ROUTE.HOME}
        variant="outline-primary"
        className="mb-4"
      >
        ← Back to Home
      </Button>

      <Row className="align-items-start g-4">
        <Col lg={6}>
          <img src={orchid.image} alt={orchid.name} className="detail-img" />
        </Col>

        <Col lg={6}>
          <Card className="detail-card">
            <Card.Body>
              <Card.Title className="detail-title">{orchid.name}</Card.Title>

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

              <Tabs defaultActiveKey="info" className="mb-3">
                <Tab eventKey="info" title="Information">
                  <p>
                    <strong>ID:</strong> {orchid.id}
                  </p>
                  <p>
                    <strong>Origin:</strong> {orchid.origin}
                  </p>
                  <p>
                    <strong>Color:</strong> {orchid.color}
                  </p>
                  <p>
                    <strong>Category:</strong> {orchid.category}
                  </p>
                  <p>
                    <strong>Rating:</strong>{" "}
                    {"⭐".repeat(Number(orchid.rating))}
                  </p>
                  <p>
                    <strong>Likes:</strong> {orchid.numberOfLike}
                  </p>
                  <p>
                    <strong>Special:</strong> {orchid.isSpecial ? "Yes" : "No"}
                  </p>
                  <p>
                    <strong>Natural:</strong> {orchid.isNatural ? "Yes" : "No"}
                  </p>
                </Tab>

                <Tab eventKey="clip" title="Clip">
                  <div className="ratio ratio-16x9">
                    <iframe
                      src={orchid.clip}
                      title={orchid.name}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </Tab>
              </Tabs>

              {user && (
                <div className="d-flex gap-2 mt-4">
                  <Button
                    as={Link}
                    to={ROUTE.edit(orchid.id)}
                    variant="warning"
                  >
                    Edit
                  </Button>

                  <Button variant="danger" onClick={handleDelete}>
                    Delete
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default DetailPage;
