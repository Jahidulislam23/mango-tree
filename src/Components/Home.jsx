import React from 'react';
import HomeSlider from '../Components/HomeSlider'
import { useLoaderData } from 'react-router';
import HomeCard from './HomeCard';
import HomeFirstCard from './HomeFirstCard';
import HomeSecondCard from './HomeSecondCard';

const Home = () => {
    const data = useLoaderData()
    // console.log(data)
    return (
        <div>
            {/* {import.meta.env.VITE_NAME} */}
            <div className='py-6'>
                <HomeSlider></HomeSlider>
            </div>
            <div>
                <HomeSecondCard></HomeSecondCard>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-3 sm:justify-center sm:mx-auto py-6 gap-6 '>
                {
                    data.map(card=><HomeCard key={card._id} card={card}></HomeCard>)
                }
            </div>
            <div className='rounded-2xl'>
                <HomeFirstCard></HomeFirstCard>
            </div>
        </div>
    );
};

export default Home;