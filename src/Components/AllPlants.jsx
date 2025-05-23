import React from "react";
import { useLoaderData } from "react-router";
import AddPlantCard from "./AddPlantCard";

const AllPlants = () => {
  const initialTree = useLoaderData();
  // const [searchData, setSearchData] = useState([])
  // const [search,setSearch] =useState("")
  // const []=

  const handleSort = () => {
    fetch(`https://mango-tree-server.vercel.app/mango`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
      });
  };
  // useEffect(()=>{
  //   fetch(`https://mango-tree-server.vercel.app/mango?searchParam=${search}`)
  //   .then(res=>res.json())
  //   .then(data=> setSearchData(data))
  // },[search])
  // const [users, setUsers] = useState(initialTree);
  // const {_id} = useState(initialTree)
  // console.log(initialTree);
  return (
    <div className="overflow-x-auto">
      <div className="mx-auto py-6 ">
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box mx-auto justify-center  border p-4">
          <div className="join">
            <button>sort by</button>
            <select
              onClick={handleSort}
              className="input input-bordered w-full"
              name="careLevel"
              id="day"
            >
              <option value=""></option>
              <option value="easy">easy</option>
              <option value="moderate">moderate</option>
              <option value="difficult">difficult</option>
            </select>
          </div>
        </fieldset>
      </div>
      <table className="table">
        {/* head */}

        <thead>
          <tr>
            <th>No</th>
            <th>plant name</th>
            <th> category</th>
            <th>watering frequency</th>
            <th>next </th>
          </tr>
        </thead>
        <tbody>
          {initialTree.map((trees, index) => (
            <AddPlantCard
              key={trees._id}
              trees={trees}
              index={index}
            ></AddPlantCard>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllPlants;
