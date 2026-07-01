import { Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import OrchidForm from "../components/orchids/OrchidForm";
import { createOrchid } from "../services/orchidService";
import { SUCCESS_MESSAGE } from "../models/successMessage";
import { ERROR_MESSAGE } from "../models/errorMessage";
import { ROUTE } from "../models/routerPath";

const initialValues = {
  name: "",
  rating: 0,
  isSpecial: false,
  isNatural: false,
  image: "",
  color: "",
  numberOfLike: 0,
  origin: "",
  category: "",
  clip: "",
};

function CreateOrchidPage() {
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    try {
      await createOrchid({
        ...values,
        rating: Number(values.rating),
        numberOfLike: Number(values.numberOfLike),
      });

      toast.success(SUCCESS_MESSAGE.CREATE_ORCHID_SUCCESS);
      navigate(ROUTE.HOME);
    } catch (error) {
      toast.error(ERROR_MESSAGE.CREATE_ORCHID_FAILED);
    }
  };

  return (
<Container className="py-5 orchid-form-page">
      <h1 className="text-center mb-4">Create Orchid</h1>

      <OrchidForm
        initialValues={initialValues}
        onSubmit={handleSubmit}
        submitText="Create Orchid"
      />
    </Container>
  );
}

export default CreateOrchidPage;
