import { Modal } from "react-bootstrap";
import { useState } from "react";

interface RemoveModalProps {
  show: boolean;
  onClose: () => void;
  name: string;
  onRemove: () => void;
}

const RemoveModal = ({ show, onClose, name, onRemove }: RemoveModalProps) => {
  const [removeLoad, setRemoveLoad] = useState<boolean>(true);
  return (
    <>
      <Modal show={show} backdrop="static" keyboard={false} onHide={onClose}>
        <Modal.Header
          closeButton
          style={{ backgroundColor: "var(--color-three)" }}
        >
          <p className="text-primary fs-5 m-0">
            مطمنی می خوای کتاب <span className="fw-bold">{name}</span> رو پاک
            کنی؟
          </p>
        </Modal.Header>
        <Modal.Footer style={{ backgroundColor: "var(--color-three)" }}>
          <button className="btn btn-danger w-25" onClick={onClose}>
            نه
          </button>
          <button
            className={`btn btn-success w-25 ${removeLoad ? "" : "disabled"}`}
            onClick={() => {
              setRemoveLoad(false);
              onRemove();
              onClose();
              setRemoveLoad(true);
            }}
          >
            آره
          </button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default RemoveModal;
