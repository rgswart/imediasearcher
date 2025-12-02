// src/components/ConfirmModal.js //

// Imports //

//Import bootstrap components
import { Modal, Button } from "react-bootstrap";

// Functionality //

//Function to display a confirmation prompt
export default function ConfirmModal({
  show,
  onClose,
  onConfirm,
  //Default values if not given
  title = "Confirm",
  message = "Are you sure?",
  confirmText = "Confirm",
  confirmVariant = "danger",
}) {
  // Render section //

  return (
    //horizontally and vertically center the modal (centered)
    //Bind show and onHide behavior to "show" and "onClose" props
    <Modal show={show} onHide={onClose} centered>
      {/*Assign a closeButton to the confirmation modal*/}
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>{message}</Modal.Body>
      <Modal.Footer>
        <Button
          //Set button style to passed confirmVariant
          variant={confirmVariant}
          //Upon button press execute onConfirm function and onClose function
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          {confirmText}
        </Button>
        {/*Assign the button a grey colour (variant="secondary")
        onClick execute an onClose function*/}
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
