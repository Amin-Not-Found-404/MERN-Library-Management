import { Modal } from "react-bootstrap";
import Input from "../components/input";

interface ChangeProps {
  show: boolean;
  onClose: () => void;
}

const ChangeModal = ({ show, onClose }: ChangeProps) => {
  return (
    <>
      <Modal show={show} backdrop="static" keyboard={false} onHide={onClose}>
        <Modal.Header
          closeButton
          style={{ backgroundColor: "var(--color-three)" }}
        ></Modal.Header>
        <Modal.Body style={{ backgroundColor: "var(--color-three)" }}>
          <form>
            <div className="row m-0">
              <div className="col-12 my-2">
                <Input type="text" id="username" label="نام کاربری" />
              </div>
              <div className="col-12 my-2">
                <Input type="password" id="password" label="رمز عبور" />
              </div>
              <div className="col-12 my-2">
                <Input type="email" id="email" label="ایمیل" />
              </div>
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer style={{ backgroundColor: "var(--color-three)" }}>
          <button className="btn btn-danger" onClick={onClose}>
            انصراف
          </button>
          <button className="btn btn-success">تایید</button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ChangeModal;
