import React from 'react';
import { useLoaderData } from 'react-router';

const AllPlants = () => {
    const tree = useLoaderData()
    console.log(tree)
    return (
        <div>
            All Plants
        </div>
    );
};

export default AllPlants;