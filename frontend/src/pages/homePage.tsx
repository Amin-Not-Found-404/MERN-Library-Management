import CardComponent from "../components/card";

const HomePage = () => {
  return (
    <>
      <div className="row m-0">
        <div className="col 3"></div>
        <div className="col-9 me-3">
          <div className="row">
            <CardComponent />
            <CardComponent />
            <CardComponent />
            <CardComponent />
            <CardComponent />
            <CardComponent />
            <CardComponent />
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;
