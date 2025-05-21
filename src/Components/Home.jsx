import React from 'react';
import HomeSlider from '../Components/HomeSlider'
import { useLoaderData } from 'react-router';
import HomeCard from './HomeCard';

const Home = () => {
    const data = useLoaderData()
    console.log(data)
    return (
        <div>
            Home a asi
            <div>
                <HomeSlider></HomeSlider>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-3 py-6'>
                {
                    data.map(card=><HomeCard card={card}></HomeCard>)
                }
            </div>
        </div>
    );
};

export default Home;