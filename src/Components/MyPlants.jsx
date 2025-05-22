import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import MyPlantCard from './MyPlantCard';

const MyPlants = () => {

    const {user} = use(AuthContext)
    const [plant, setPlant] =useState([])
    // console.log(user?.email)
    useEffect(()=>{
        fetch(`http://localhost:5000/mango/${user?.email}`)
        .then(res=>res.json())
        .then(data=>{
            setPlant(data)
        })
    },[user?.email])
    return (
        <div className='gap-6 space-y-6 py-10'>
            {
                plant.map(plants=><MyPlantCard 
                    key={plants._id} 
                    plants={plants}
                    plant={plant}
                    setPlant={setPlant}
                    
                    >
                    
                    </MyPlantCard>)
            }
        </div>
    );
};

export default MyPlants;