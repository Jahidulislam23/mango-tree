import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../Components/Home";
import AllPlants from "../Components/AllPlants";
import AddPlant from "../Components/AddPlant";
import MyPlants from "../Components/MyPlants";
import LogIn from "../Components/LogIn";
import Register from "../Components/Register";
import Users from "../Components/Users";
import Loader from "../Components/Loader"
import PlantDetails from "../Components/PlantDetails";
import UpdateMyPlant from "../Components/UpdateMyPlant";
import ErrorCode from "../Components/ErrorCode";
import PrivateRoute from "../context/PrivateRoute";
const router= createBrowserRouter([
    {
        path:'/',
        Component:MainLayout,
        errorElement:<ErrorCode></ErrorCode>,
        children:[
            {
                path:'/home',
                Component:Home,
                loader:()=>fetch('http://localhost:5000/mango'),
                hydrateFallbackElement:<Loader></Loader>,
            },
            {
                path:'/allPlants',
                Component:AllPlants,
                loader:()=>fetch('http://localhost:5000/mango'),
                hydrateFallbackElement:<Loader></Loader>,
            },
            {
                path:'/addPlant',
                // Component:AddPlant,
                element:<PrivateRoute><AddPlant></AddPlant></PrivateRoute>
                
            },
            {
                path:'/myPlants',
                // Component:MyPlants,
                element:<PrivateRoute><MyPlants></MyPlants></PrivateRoute>
            },
            {
                path:'/update/:id',
                loader:({params})=> fetch(`http://localhost:5000/mangos/${params.id}`),
                Component:UpdateMyPlant,
                hydrateFallbackElement:<Loader></Loader>

            },
            {
                path:'/login',
                Component:LogIn,
            },
            {
                path:'/plant/:id',
                Component:PlantDetails,
                loader:({params})=>fetch(`http://localhost:5000/mangos/${params.id}`),
                hydrateFallbackElement:<Loader></Loader>
            },
            {
                path:'/register',
                Component:Register
            },
            {
                path:'/users',
                Component:Users,
                loader:()=>fetch('http://localhost:5000/users'),
                hydrateFallbackElement:<Loader></Loader>
            }
        ]
    }

])

export default router;