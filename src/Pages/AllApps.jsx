import React, { useState } from "react";
import useApps from "../Hooks/useApps";
import AppsCard from "../Components/AppsCard";
import { Link } from "react-router";

const AllApps = ({ id }) => {
  const { apps } = useApps();
  const [search, setSearch] = useState("");
  const term = search.trim().toLocaleLowerCase();
  const SearchedApps = term
    ? apps.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : apps;
  return (
    <div>
      <h1 className="text-4xl text-center mt-10 font-bold">
        Our All Application
      </h1>
      <p className="text-center text-gray-500 mt-5">
        Explore All Trending Apps on the Market Developed by us. We Code for
        Millions
      </p>
      <div className="w-11/12 mx-auto flex justify-between">
        <h1 className="text-2xl font-bold -mb-5">
          ({SearchedApps.length}) Apps Found{" "}
        </h1>
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            required
            placeholder="Search Apps"
          />
        </label>
      </div>

      <div className="w-11/12 mx-auto my-10 justify-between grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {SearchedApps.map((app) => (
          <AppsCard key={app.id} app={app} />
        ))}
      </div>
    </div>
  );
};

export default AllApps;
