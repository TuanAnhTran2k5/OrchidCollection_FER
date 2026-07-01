import { useEffect, useState } from "react";
import { Alert, Col, Container, Row, Spinner } from "react-bootstrap";
import OrchidCard from "./OrchidCard";
import { getOrchids } from "../../services/orchidService";

function Orchids() {
  const [orchids, setOrchids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrchids = async () => {
    try {
      setLoading(true);
      const data = await getOrchids();
      setOrchids(data);
    } catch (error) {
      setError(error.message || "Failed to load orchids");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrchids();
  }, []);

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Loading orchids...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">🌸 Orchid Collection</h1>

      <Row className="g-4">
        {orchids.map((orchid) => (
          <Col key={orchid.id} xs={12} sm={6} md={4} lg={3}>
            <OrchidCard orchid={orchid} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Orchids;
