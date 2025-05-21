import React from "react";
import { useLoaderData } from "react-router";

const PlantDetails = () => {
    const tree  =useLoaderData() 
    console.log(tree)
  // const treeDetails = useLoaderData()
  return (
    <div>
      <div className="pt-9">
        {/* {
                    tree.map(tree=><PlanDetailsCard key={tree._id} tree={tree}></PlanDetailsCard>)
                } */}
        <div className="card bg-base-100 mx-auto justify-center w-96 shadow-sm ">
          <figure>
            <img
              src={tree.photo}
              alt="Shoes"
            />
          </figure>
          <div className="card-body">
            <h2 className="">
               plan name:{tree.plan}
              <h3>watering:{tree.watering}</h3>
            </h2>
            <h3>
              description:{tree.description}
            </h3>
            <div className="">
            <h3>health:{tree.health}</h3>
            <h3>email:{tree.email}</h3>
            <h3>Name{tree.name}</h3>
            <div>
                <h4>startDate:{tree.startDate}</h4>
            <h4>setStartDate:{tree.setStartDate}</h4>
            <h4>Category:{tree.Category}</h4>
            <h4>CareLevel:{tree.CareLevel}</h4>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantDetails;
