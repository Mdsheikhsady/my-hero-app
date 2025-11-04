import React from "react";
import AppsCard from "../Components/AppsCard";
import useApps from "../Hooks/useApps";
import { Link } from "react-router";

const Home = () => {
  // const apps = useLoaderData();
  const {apps, loading, error} = useApps()

  const trendingApps = apps.slice(0, 8);

  
  return (
    <>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold">
              We Build <span className="text-purple-600">Productive</span> Apps
            </h1>
            <p className="my-5">
              At HERO.IO, we craft innovative apps designed to make everyday
              life simpler, smarter, and more exciting.Our goal is to turn your
              ideas into digital experiences that truly make an impact.
            </p>
            <Link to={'https://play.google.com/store/games?hl=en'}><button className="btn btn-primary mr-4 bg-base-100 text-black">
             <img className="w-6 h-6" src="/play-store.png" alt="" /> Google Play
            </button>
            </Link>
            
            <Link to={'https://www.apple.com/app-store/'}><button className="btn btn-primary bg-base-100 text-black">
             <img className="w-6 h-6" src="/app-store.png" alt="" /> App Store
            </button> 
            </Link>
                                    

            <img className="mt-5 lg:-mb-25" src="/hero.png" alt="apps" />
          </div>
        </div>
      </div>

      {/* sats count  */}
      <div className="text-white  py-10 w-full mx-auto bg-linear-65 from-[#632EE3] to-[#8A50ED]">
        <h1 className="text-5xl text-center mb-5">
          Trusted By Millions, Built For You
        </h1>

        <div className="flex justify-evenly">
          <div className="">
            <div className="stat-title text-white">Total Download</div>
            <div className="stat-value text-white text-xl lg:text-6xl my-2">29.6M</div>
            <div className="stat-desc text-white">21% more than last month</div>
          </div>

          <div className="">
            <div className="stat-title text-white">Total reviews</div>
            <div className="stat-value text-white text-xl lg:text-6xl my-2">906K</div>
            <div className="stat-desc text-white">46% more than last month</div>
          </div>

          <div className="">
            <div className="stat-title text-white">Active Apps</div>
            <div className="stat-value text-white text-xl lg:text-6xl my-2">86%</div>
            <div className="stat-title text-white">21 More will Launce</div>
          </div>
        </div>
      </div>
      <div>
        <h1 className="text-4xl text-center mt-10 font-bold">Trending Apps</h1>
        <p className="text-center text-gray-500 mt-5">
          Explore All Trending Apps on the Market Developed by us
        </p>
        <div>

        </div>

        <div className="w-11/12 mx-auto my-10 justify-between grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        
          {trendingApps.map((app) => (
            <AppsCard key={app.id} app={app} />
          ))}
        </div>
        <div className="text-center mb-10">
          <Link to="/allApps">
            <button className=" text-white w-40 btn bg-linear-65 from-[#632EE3] to-[#8A50ED]">
              Show All
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Home;
