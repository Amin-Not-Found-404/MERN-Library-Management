import "../styles/input.css";

interface InputProps {
  type: string;
  id: string;
  label: string;
}

const Input = ({ type, id, label }: InputProps) => {
  return (
    <>
      <div className="custom-input-group">
        <input type={type} id={id} required />
        <label htmlFor={id}>{label}</label>
      </div>
    </>
  );
};

export default Input;
