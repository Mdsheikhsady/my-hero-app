import React from "react";
import { useParams } from "react-router";
import useApps from "../Hooks/useApps";
import VerticalComposedChart from "../Components/VerticalComposedChart";

const AppsDetails = () => {
  const { id } = useParams();
  const { apps, loading, error } = useApps();

  const app = apps.find((ap) => String(ap.id) === id);

  if (loading) return <p>Loading...</p>;

  const {
    title,
    image,
    ratingAvg,
    description,
    downloads,
    companyName,
    reviews,
    size,
  } = app || {};
  const handleInstallList = () => {
    const existingList = JSON.parse(localStorage.getItem("Install"));
    let updateList = [];
    if (existingList) {
      const isDuplicate = existingList.some((ap) => ap.id === app.id);
      if (isDuplicate) return alert("Already installed");
      updateList = [...existingList, app];
    } else {
      updateList.push(app);
    }
    localStorage.setItem("Install", JSON.stringify(updateList));
  };

  return (
    <div>
      <div className="bg-base-100 w-11/12 mx-auto flex gap-10 shadow-sm my-20 py-10">
        <figure>
          <img className="w-60 h-60" src={image} alt="app" />
        </figure>
        <div className="w-full">
          <div className="gap-3">
            <h2 className="text-lg font-semibold">
              {title} : {description}{" "}
            </h2>
            <h2>
              Developed by{" "}
              <span className="text-purple-500 font-semibold">
                {companyName}
              </span>
            </h2>
          </div>
          <div className="w-full h-px shadow-sm  bg-gray-300 my-3"></div>

          <div className="flex">
            <div className="badge bg-base-200 text-green-400">
              <img className="w-4 h-4" src="/icon-downloads.png" alt="" />
              {downloads}M
            </div>
            <div className="badge bg-amber-100 text-yellow-500">
              <img className="w-4 h-4" src="/icon-ratings.png" alt="" />
              {ratingAvg}
            </div>
            <div className="badge bg-amber-100 text-yellow-500">
              <img className="w-4 h-4" src="/icon-review.png" alt="" />
              {reviews}
            </div>
          </div>
          <button
            onClick={handleInstallList}
            className="btn text-white my-5 bg-[#04D492]"
          >
            Install Now ({size} MB)
          </button>
        </div>
      </div>
      {/* chart */}
      <div className="space-y-3 my-40 w-11/12 mx-auto">
        <h3 className="text-xl font-bold">Ratings</h3>
        <div className="bg-base-100 border-y border-gray-300 shadow-sm h-80">
          <VerticalComposedChart AppsDetails={AppsDetails} />

          
        </div>
      </div>
    </div>
  );
};

export default AppsDetails;
