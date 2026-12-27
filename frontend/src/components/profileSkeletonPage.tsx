import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ProfileSkeletonPage = () => {
  return (
    <>
      <Skeleton width={"100%"} height={100} />
      <div className="row my-5">
        <div className="col-md-6 my-2">
          <Skeleton width={"100%"} height={75} />
        </div>
        <div className="col-md-6 my-2">
          <Skeleton width={"100%"} height={75} />
        </div>
      </div>
    </>
  );
};

export default ProfileSkeletonPage;
