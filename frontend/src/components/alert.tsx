interface AlertProps {
  errors: string[] | string;
}

const Alert = ({ errors }: AlertProps) => {
  return (
    <>
      <div className="row m-0 my-3">
        <div className="col-lg-6 mx-auto">
          <div className="alert alert-danger">
            <ul>
              {errors && (
                <>
                  {typeof errors === "string" ? (
                    <li>{errors}</li>
                  ) : (
                    errors.map((err, index) => <li key={index}>{err}</li>)
                  )}
                </>
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Alert;
