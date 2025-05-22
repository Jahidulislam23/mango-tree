import React from "react";

const HomeFirstCard = () => {
  return (
    <div>
      <div
        className="hero min-h-screen"
        style={{
          backgroundImage:
            "url(https://i.ibb.co/d0DxmBF9/family-plating-together-tree.jpg)",
        }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content text-neutral-content text-center">
          <div className="max-w-md">
            <h1 className="mb-5 text-5xl font-bold">Sustainability for Businesses</h1>
            <p className="mb-5">
              Make a real impact and improve your company's sustainability initiatives this year.
            </p>
            <button className="btn hover:text-white hover:bg-red-500">Get Started Details</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeFirstCard;
