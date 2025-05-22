import React from "react";

const HomeSecondCard = () => {
  return (
    <div>
      <div
        className="hero min-h-screen"
        style={{
          backgroundImage:
            "url(https://i.ibb.co/PZnLKBjs/reforestation-done-by-voluntary-group.jpg)",
        }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content text-neutral-content text-center">
          <div className="max-w-md">
            <h1 className="mb-5 text-2xl font-bold">From Seedlings</h1>
            <h1 className="mb-5 text-5xl font-bold">To Forests</h1>
            <h1 className="mb-5 text-3xl font-bold">Plant trees for a greener future</h1>
            <button className="btn hover:text-white hover:bg-red-500">Get Started Plan The Details</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSecondCard;
