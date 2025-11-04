import React from "react";
import { Link } from "react-router";

const AppsCard = ({ app }) => {
  const { downloads, description, title, image, ratingAvg, id} = app;
  return (

    <Link to={`/app/${id}`}>
      <div className="card bg-base-100 w-75 gap-5 shadow-sm px-2 py-2 hover:scale-105 transition ease-in-out">
        <figure>
          <img className="w-60 h-60" src={image} alt="app" />
        </figure>
        <div className="card-body">
          <div className="flex justify-self-start gap-3">
            <h2 className="text-lg">{title}: </h2>
            <h2 className="text-lg"> {description}</h2>
          </div>

          <div className="flex justify-between">
            <div className="badge bg-base-200 text-green-400">
              <img className="w-4 h-4" src="/icon-downloads.png" alt="" />
              {downloads}M
            </div>
            <div className="badge bg-amber-100 text-yellow-500">
              <img className="w-4 h-4" src="/icon-ratings.png" alt="" />
              {ratingAvg}
            </div>
          </div>
        </div>
      </div>
    </Link>

  );
};

export default AppsCard;
