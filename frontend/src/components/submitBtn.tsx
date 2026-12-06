import Button from "@mui/material/Button";

interface SubmitBtnProps {
  label: string;
}

const SubmitBtn = ({ label }: SubmitBtnProps) => {
  return (
    <>
      <div className="submit-btn text-center">
        <Button
          type="submit"
          variant="contained"
          color="primary"
          style={{ fontFamily: "vazir", fontSize: "1.2em", width: "100%" }}
        >
          {label}
        </Button>
      </div>
    </>
  );
};

export default SubmitBtn;
