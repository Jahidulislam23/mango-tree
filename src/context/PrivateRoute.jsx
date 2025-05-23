import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import Loader from '../Components/Loader';
import { AuthContext } from './AuthContext';

const PrivateRoute = ({children}) => {
    const { user, loading } = useContext(AuthContext);
    const location = useLocation();

    if (loading && !user) {
        return <Loader/>; 
    }

    if (user) {
        return children;
    }
    return <Navigate to="/login" state={{ from: location }} />;
};

export default PrivateRoute;