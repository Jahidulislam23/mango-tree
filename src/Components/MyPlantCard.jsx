import React from "react";
import { Link } from "react-router";
import Swal from "sweetalert2";

const MyPlantCard = ({ plants, plant, setPlant }) => {
  const { _id, photo, plan, description, health } = plants;
  const handleDelete = (_id) => {
    console.log(_id);

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        // start deleting the tree
        fetch(`https://mango-tree-server.vercel.app/mango/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your my plant has been deleted.",
                icon: "success",
              });
              // remove the data
              const remainingTree = plant.filter((trees) => trees._id !== _id);
              console.log(remainingTree);
              setPlant(remainingTree);
            }
          });
      }
    });
  };
  return (
    <div>
      <div className="card card-side bg-base-100 shadow-sm border-2 ">
        <figure>
          <img className="w-40 h-40 " src={photo} alt="Movie" />
        </figure>
        <div className="flex mt-8 w-full justify-around">
          <div>
            <h2 className="">Name: {plan}</h2>
            <p>description: {description}</p>
            <p>health: {health}</p>
          </div>
          <div className="card-actions justify-end">
            <div className="join  flex space-x-3">
              <Link to={`/update/${_id}`}>
                <button className="btn hover:text-white rounded hover:bg-red-400">
                  Edit
                </button>
              </Link>
              <button
                onClick={() => handleDelete(_id)}
                className="btn hover:text-white rounded hover:bg-red-400"
              >
                delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyPlantCard;
