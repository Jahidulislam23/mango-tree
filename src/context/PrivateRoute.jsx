import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import Loader from '../Components/Loader';
import { AuthContext } from './AuthContext';

const PrivateRoute = ({children}) => {
    const { user, loading } = useContext(AuthContext);
    const location = useLocation();  // To remember the previous route

    if (loading && !user) {
        return <Loader/>; // Display a loading component while the user state is being determined
    }

    if (user) {
        return children; // Allow access to the route if the user is authenticated
    }

    // Redirect to login if not authenticated, with the current path saved in state
    return <Navigate to="/login" state={{ from: location }} />;
};

export default PrivateRoute;