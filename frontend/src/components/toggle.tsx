import "../styles/toggle.css";

interface ToggleProps {
  toggle: boolean;
  onChangeToggle: () => void;
}

const Toggle = ({ toggle, onChangeToggle }: ToggleProps) => {
  return (
    <>
      <div
        className={`toggle ${toggle ? "active" : ""}`}
        onClick={onChangeToggle}
      >
        <div className="lines">
          <div className="line" id="line-one"></div>
          <div className="line" id="line-two"></div>
          <div className="line" id="line-three"></div>
        </div>
      </div>
    </>
  );
};

export default Toggle;
