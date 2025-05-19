import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../Components/Home";
import AllPlants from "../Components/AllPlants";
import AddPlant from "../Components/AddPlant";
import MyPlants from "../Components/MyPlants";
import LogIn from "../Components/LogIn";
import Register from "../Components/Register";

const router= createBrowserRouter([
    {
        path:'/',
        Component:MainLayout,
        children:[
            {
                path:'/home',
                Component:Home
            },
            {
                path:'/allPlants',
                Component:AllPlants
            },
            {
                path:'/addPlant',
                Component:AddPlant
            },
            {
                path:'/myPlants',
                Component:MyPlants
            },
            {
                path:'/login',
                Component:LogIn,
            },
            {
                path:'/register',
                Component:Register
            }
        ]
    }

])

export default router;