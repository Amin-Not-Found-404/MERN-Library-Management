import Button from "@mui/material/Button";

interface SubmitBtnProps {
  label: string;
  loadSubmit: boolean;
}

const SubmitBtn = ({ label, loadSubmit }: SubmitBtnProps) => {
  return (
    <>
      <div className="submit-btn text-center">
        <Button
          type="submit"
          variant="contained"
          color="primary"
          style={{ fontFamily: "vazir", fontSize: "1.2em", width: "100%" }}
        >
          {loadSubmit === true ? label : <div className="spinner-border"></div>}
        </Button>
      </div>
    </>
  );
};

export default SubmitBtn;
