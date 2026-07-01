import { useEffect, useState } from "react";
import { Alert, Container, Spinner } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import OrchidForm from "../components/orchids/OrchidForm";
import { getOrchidById, updateOrchid } from "../services/orchidService";
import { SUCCESS_MESSAGE } from "../models/successMessage";
import { ERROR_MESSAGE } from "../models/errorMessage";
import { ROUTE } from "../models/routerPath";

function EditOrchidPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [orchid, setOrchid] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDetail() {
      try {
        const data = await getOrchidById(id);
        setOrchid(data);
      } catch (error) {
        toast.error(ERROR_MESSAGE.LOAD_ORCHID_FAILED);
      } finally {
        setLoading(false);
      }
    }

    fetchDetail();
  }, [id]);

  const handleSubmit = async (values) => {
    try {
      await updateOrchid(id, {
        ...values,
        rating: Number(values.rating),
        numberOfLike: Number(values.numberOfLike),
      });

      toast.success(SUCCESS_MESSAGE.UPDATE_ORCHID_SUCCESS);
      navigate(ROUTE.detail(id));
    } catch (error) {
      toast.error(ERROR_MESSAGE.UPDATE_ORCHID_FAILED);
    }
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  if (!orchid) {
    return (
      <Container className="py-5">
        <Alert variant="danger">Orchid not found</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h1 className="text-center mb-4">Edit Orchid</h1>

      <OrchidForm
        initialValues={orchid}
        onSubmit={handleSubmit}
        submitText="Update Orchid"
      />
    </Container>
  );
}

export default EditOrchidPage;
