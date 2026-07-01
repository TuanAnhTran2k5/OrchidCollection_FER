import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { Formik } from "formik";
import { orchidSchema } from "../../validations/orchidSchema";

function OrchidForm({ initialValues, onSubmit, submitText }) {
  return (
    <Card className="contact-card">
      <Card.Body>
        <Formik
          initialValues={initialValues}
          validationSchema={orchidSchema}
          onSubmit={onSubmit}
          enableReinitialize
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleSubmit,
            isSubmitting,
          }) => (
            <Form onSubmit={handleSubmit}>
              <Row className="g-4">
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                      name="name"
                      value={values.name}
                      onChange={handleChange}
                      isInvalid={touched.name && errors.name}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.name}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Rating</Form.Label>
                    <Form.Control
                      type="number"
                      name="rating"
                      value={values.rating}
                      onChange={handleChange}
                      isInvalid={touched.rating && errors.rating}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.rating}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Image URL</Form.Label>
                <Form.Control
                  name="image"
                  value={values.image}
                  onChange={handleChange}
                  isInvalid={touched.image && errors.image}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.image}
                </Form.Control.Feedback>
              </Form.Group>

              <Row className="g-4">
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Color</Form.Label>
                    <Form.Control
                      name="color"
                      value={values.color}
                      onChange={handleChange}
                      isInvalid={touched.color && errors.color}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.color}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Likes</Form.Label>
                    <Form.Control
                      type="number"
                      name="numberOfLike"
                      value={values.numberOfLike}
                      onChange={handleChange}
                      isInvalid={touched.numberOfLike && errors.numberOfLike}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.numberOfLike}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Row className="g-4">
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Origin</Form.Label>
                    <Form.Control
                      name="origin"
                      value={values.origin}
                      onChange={handleChange}
                      isInvalid={touched.origin && errors.origin}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.origin}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Category</Form.Label>
                    <Form.Control
                      name="category"
                      value={values.category}
                      onChange={handleChange}
                      isInvalid={touched.category && errors.category}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.category}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Clip URL</Form.Label>
                <Form.Control
                  name="clip"
                  value={values.clip}
                  onChange={handleChange}
                  isInvalid={touched.clip && errors.clip}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.clip}
                </Form.Control.Feedback>
              </Form.Group>

              <Row className="g-4 align-items-center mb-3">
                <Col md={6}>
                  <Form.Check
                    type="checkbox"
                    name="isSpecial"
                    label="Special"
                    checked={values.isSpecial}
                    onChange={handleChange}
                    className="mb-3"
                  />
                </Col>

                <Col md={6}>
                  <Form.Check
                    type="checkbox"
                    name="isNatural"
                    label="Natural"
                    checked={values.isNatural}
                    onChange={handleChange}
                    className="mb-3"
                  />
                </Col>
              </Row>

              <Button
                type="submit"
                variant="primary"
                className="w-100"
                disabled={isSubmitting}
              >
                {submitText}
              </Button>
            </Form>
          )}
        </Formik>
      </Card.Body>
    </Card>
  );
}

export default OrchidForm;
