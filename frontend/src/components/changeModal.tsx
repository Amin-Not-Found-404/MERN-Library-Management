import { Modal } from "react-bootstrap";
import Input from "../components/input";
import { useState } from "react";
import type { Signup } from "../models/signup";
import authService from "../services/auth";
import { toast } from "react-toastify";

interface ChangeProps {
  show: boolean;
  onClose: () => void;
}

const ChangeModal = ({ show, onClose }: ChangeProps) => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [changeLoad, setChangeLoad] = useState<boolean>(true);

  const confirm = async () => {
    const data: Signup = { username, password, email };
    setChangeLoad(false);
    try {
      const response = await authService.update(data);
      toast.success(response.data.response);
    } catch (e: any) {
      toast.error("اطلاعات وارد شده معتبر نیست");
    }
    setUsername("");
    setPassword("");
    setEmail("");
    setChangeLoad(true);
    onClose();
  };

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
                <Input
                  type="text"
                  id="username"
                  label="نام کاربری"
                  value={username}
                  setValue={setUsername}
                />
              </div>
              <div className="col-12 my-2">
                <Input
                  type="password"
                  id="password"
                  label="رمز عبور"
                  value={password}
                  setValue={setPassword}
                />
              </div>
              <div className="col-12 my-2">
                <Input
                  type="email"
                  id="email"
                  label="ایمیل"
                  value={email}
                  setValue={setEmail}
                />
              </div>
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer style={{ backgroundColor: "var(--color-three)" }}>
          <button className="btn btn-danger" onClick={onClose}>
            انصراف
          </button>
          <button
            className={`btn btn-success ${changeLoad ? "" : "disabled"}`}
            onClick={confirm}
          >
            تایید
          </button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ChangeModal;
