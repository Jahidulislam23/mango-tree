import React from "react";
import { useLoaderData } from "react-router";
import AddPlantCard from "./AddPlantCard";

const AllPlants = () => {
  const initialTree = useLoaderData();
  // const [users, setUsers] = useState(initialTree);
  // const {_id} = useState(initialTree)
  // console.log(initialTree);
  return (
    <div className="overflow-x-auto">
      <table className="table">
        {/* head */}
        <thead>
          <tr>
            <th>
              No
            </th>
            <th>plant name</th>
            <th> category</th>
            <th>watering frequency</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {
            initialTree.map(trees=><AddPlantCard key={trees._id} trees={trees}></AddPlantCard>)
          }

        </tbody>

      </table>
    </div>
  );
};

export default AllPlants;
