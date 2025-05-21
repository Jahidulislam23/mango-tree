import React from "react";

const HomeCard = ({ card }) => {
  const { photo,plan,description,health } = card;
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img
            src={photo}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{plan}</h2>
          <p>
            {description}
          </p>
          <p>
            {health}
          </p>
          
          <div className="card-actions w-full">
            <button className="btn w-full hover:text-white hover:bg-red-400">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeCard;
