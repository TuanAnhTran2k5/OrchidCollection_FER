import { useEffect, useState } from "react";
import { Alert, Col, Container, Row, Spinner } from "react-bootstrap";

import OrchidCard from "../components/orchids/OrchidCard";
import { getOrchids } from "../services/orchidService";
import { ERROR_MESSAGE } from "../models/errorMessage";

function NaturalPage() {
  const [orchids, setOrchids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrchids = async () => {
    try {
      setLoading(true);
      const data = await getOrchids();

      const naturalOrchids = data.filter((orchid) => orchid.isSpecial === true);

      setOrchids(naturalOrchids);
    } catch (error) {
      setError(ERROR_MESSAGE.LOAD_ORCHID_FAILED);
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
        <p className="mt-3">Loading natural orchids...</p>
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
      <h1 className="text-center mb-5">Natural Orchids</h1>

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

export default NaturalPage;
