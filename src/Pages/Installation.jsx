import React, { useEffect, useState } from "react";

const Installation = () => {
  const [install, setInstall] = useState([]);
  const [sortInstall, setSortInstall]=useState('none')
  useEffect(() => {
    const installedList = JSON.parse(localStorage.getItem("Install"));
    if (installedList) setInstall(installedList);
  }, []);


  const sortedItem =(
    ()=>{
    if(sortInstall==='downloads-asc'){
        return[...install].sort((a,b)=>a.downloads-b.downloads)
    }else if(sortInstall==='downloads-dsc'){
        return[...install].sort((a,b)=>b.downloads-a.downloads)
    }else{
      return install
    }
  }
  )()




  const handleRemove=(id)=>{
    const existingList=JSON.parse(localStorage.getItem('Install'))

    let updateList=existingList.filter(ap=>ap.id !==id)
    setInstall(updateList)
    localStorage.setItem('Install', JSON.stringify(updateList))

  }


  return (
    <>
      <div>
        <h1 className="text-4xl text-center mt-10 font-bold">
          Your Installed Apps
        </h1>
        <p className="text-center text-gray-500 mt-5">
          Explore All Trending Apps on the Market Developed by us
        </p>
        <div className="w-11/12 mx-auto flex justify-between">
          <h1 className="text-2xl font-bold -mb-5">
            {sortedItem.length} Apps Found{" "}
          </h1>

           <label className="form-control w-full max-w-xs">
            <select className="select select-bordered" value={sortInstall} onChange={e=>setSortInstall(e.target.value)}>
            <option value="none">Sort By downloads</option>
            <option value="downloads-asc">Low-&gt;High</option>
            <option value="downloads-dsc">High-&gt;low</option>
          </select>
           </label>

        </div>
        <div className="space-y-3 w-11/12 mx-auto my-10">
          {sortedItem.map((ap) => (
            <div className="card card-side bg-base-100 shadow-sm">
              <figure>
                <img className="rounded-md w-25 h-25 ml-5" src={ap.image} alt="Movie" />
              </figure>
              <div className="card-body">
                <h2 className="card-title">
                  {ap.title}: {ap.description}
                </h2>
                <div>
                  <div className="flex">
                    <div className="badge  text-green-400">
                      <img
                        className="w-4 h-4"
                        src="/icon-downloads.png"
                        alt=""
                      />
                      {ap.downloads}M
                    </div>
                    <div className="badge text-yellow-500">
                      <img className="w-4 h-4" src="/icon-ratings.png" alt="" />
                      {ap.ratingAvg}
                    </div>
                    <div className="badge text-gray-500 text-semibold">
                      {ap.size} MB
                    </div>
                  </div>
                </div>
                <div className="card-actions justify-end">
                  <button onClick={()=>handleRemove(ap.id)} className="text-white btn bg-[#00D390]">
                    Uninstall
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Installation;
