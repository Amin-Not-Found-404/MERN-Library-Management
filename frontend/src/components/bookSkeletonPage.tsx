import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const BookSkeletonPage = () => {
  return (
    <>
      <div className="book-page">
        <div className="row py-3">
          <div className="col-lg-3 col-sm-6">
            <Skeleton width={"100%"} height={400} />
          </div>
          <div className="col-lg-9 col-sm-6 mt-4 mt-sm-0">
            <Skeleton width={"100%"} height={400} />
          </div>
        </div>
        <div className="row py-3">
          <div className="col-md-6">
            <Skeleton width={"100%"} height={250} />
          </div>
          <div className="col-md-6 mt-3 mt-md-0">
            <Skeleton width={"100%"} height={250} />
          </div>
        </div>
      </div>
    </>
  );
};

export default BookSkeletonPage;
