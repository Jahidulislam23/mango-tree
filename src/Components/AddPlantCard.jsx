import React from "react";
import { Link } from "react-router";

const AddPlantCard = ({trees,index}) => {
    const{_id,photo,plan,watering,startDate}= trees;
  return (



  <tr>
            <th>
              {index+1}
            </th>
            <td>
              <div className="flex items-center gap-3">
                <div className="avatar">
                  <div className="mask mask-squircle h-12 w-12">
                    <img
                      src={photo}
                      alt="Avatar Tailwind CSS Component"
                    />
                  </div>
                </div>
                {/* <div>
                  <div className="font-bold">Hart Hagerty</div>
                  <div className="text-sm opacity-50">United States</div>
                </div> */}
              </div>
            </td>
            <td>
              {plan}
            </td>
            <td>{watering}</td>
            <td>{startDate}</td>
            <th>
              <Link to={`/plant/${_id}`}><button className="btn  hover:bg-blue-500">View Details</button></Link>
            </th>
          </tr>
  );
};

export default AddPlantCard;
