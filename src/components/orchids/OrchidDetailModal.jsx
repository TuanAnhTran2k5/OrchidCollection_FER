import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

function OrchidDetailModal({ orchid, show, onClose }) {
  if (!orchid) return null;

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{orchid.name}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <img src={orchid.image} alt={orchid.name} className="modal-img" />

        <p><strong>ID:</strong> {orchid.id}</p>
        <p><strong>Name:</strong> {orchid.name}</p>
        <p><strong>Origin:</strong> {orchid.origin}</p>
        <p><strong>Color:</strong> {orchid.color}</p>
        <p><strong>Category:</strong> {orchid.category}</p>
        <p><strong>Rating:</strong> {"⭐".repeat(orchid.rating)}</p>
        <p><strong>Likes:</strong> {orchid.numberOfLike}</p>
        <p><strong>Special:</strong> {orchid.isSpecial ? "Yes" : "No"}</p>
        <p><strong>Natural:</strong> {orchid.isNatural ? "Yes" : "No"}</p>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default OrchidDetailModal;