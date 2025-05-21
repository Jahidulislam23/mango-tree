import React from 'react';

const MyPlantCard = ({plants}) => {
    const {photo,plan,description} = plants;
    return (
        <div>
      <div className="card card-side bg-base-100 shadow-sm border-2 ">
        <figure>
          <img className="w-40 h-40 " src={photo} alt="Movie" />
        </figure>
        <div className="flex mt-8 w-full justify-around">
          <div>
            <h2 className="">{plan}</h2>
            <p>Price:{description}</p>
            <p>Quantity:{''}</p>
          </div>
          <div className="card-actions justify-end">
            <div className="join  flex space-x-3">
                <button className="btn join-item">Edit</button>
              <button
                
                className="btn join-item"
              >
                delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

        // <div className="card lg:card-side bg-base-100 shadow-sm col-start-12">
        // <figure>
        //     <img className="w-6 h-6 col-span-6 "
        //     src={photo}
        //     alt="Album" />
        // </figure>
        // <div className="card-body">
        //     <h2 className="card-title">{plan}</h2>
        //     <p>{description}</p>
        //     <div className="card-actions justify-end">
        //     <button className="btn btn-primary">Listen</button>
        //     </div>
        // </div>
        // </div>
        // <div className="card card-side bg-base-100 shadow-sm flex justify-around ">
        // <figure>
        //     <img className="w-40 h-40 rounded-full "
        //     src={photo}
        //     alt="Movie" />
        // </figure>
        // <div className="card-body">
        //     <h2>{plan}</h2>
        //     <h2>{description}</h2>
        //     <h2></h2>
        // </div>
        // <div className='gap-6 space-x-10'>
        //     <button>E</button>
        //     <button>D</button>
        // </div>
        // </div>
    );
};

export default MyPlantCard;