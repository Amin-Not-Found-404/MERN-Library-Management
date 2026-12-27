import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const CardsSkeleton = () => {
  return (
    <>
      <div className="row my-3">
        {Array(4)
          .fill({})
          .map((index) => {
            return (
              <>
                <div
                  className="col-lg-3 col-md-4 col-sm-6 p-2 px-4 px-sm-2"
                  key={index}
                >
                  <Skeleton width={"100%"} height={400} />
                </div>
              </>
            );
          })}
      </div>
    </>
  );
};

export default CardsSkeleton;
