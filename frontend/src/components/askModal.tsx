import { Modal } from "react-bootstrap";

interface AskModalProps {
  show: boolean;
  onClose: () => void;
  name: string;
}

const AskModal = ({ show, onClose, name }: AskModalProps) => {
  return (
    <>
      <Modal show={show} backdrop="static" keyboard={false} onHide={onClose}>
        <Modal.Header
          closeButton
          style={{ backgroundColor: "var(--color-three)" }}
        >
          <p className="text-primary fs-5 m-0">
            مطمنی می خوای کتاب <span className="fw-bold">{name}</span> رو به
            امانت بگیری؟
          </p>
        </Modal.Header>
        <Modal.Footer style={{ backgroundColor: "var(--color-three)" }}>
          <button className="btn btn-danger w-25" onClick={onClose}>
            نه
          </button>
          <button className="btn btn-success w-25">آره</button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AskModal;
