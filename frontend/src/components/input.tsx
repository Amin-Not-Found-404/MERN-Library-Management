import "../styles/input.css";

interface InputProps {
  type: string;
  id: string;
  label: string;
  value: string;
  setValue: any;
}

const Input = ({ type, id, label, value, setValue }: InputProps) => {
  return (
    <>
      <div className="custom-input-group">
        <input
          type={type}
          id={id}
          required
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <label htmlFor={id}>{label}</label>
      </div>
    </>
  );
};

export default Input;
