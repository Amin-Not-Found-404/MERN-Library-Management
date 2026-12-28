import { Modal } from "react-bootstrap";
import { useParams } from "react-router";
import authService from "../services/auth";
import { toast } from "react-toastify";
import { useState } from "react";

interface AskModalProps {
  show: boolean;
  onClose: () => void;
  name: string;
}

const AskModal = ({ show, onClose, name }: AskModalProps) => {
  const { id } = useParams();
  const [requestLoad, setRequestLoad] = useState<boolean>(true);

  const handleRequest = async () => {
    setRequestLoad(false);
    try {
      const response = await authService.request(id || "");
      toast.success(response.data.response);
    } catch (e: any) {
      toast.error(e.response.data.response);
    }
    setRequestLoad(true);
    onClose();
  };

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
          <button
            className={`btn btn-success w-25 ${requestLoad ? "" : "disabled"}`}
            onClick={handleRequest}
          >
            آره
          </button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AskModal;
