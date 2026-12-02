import React from 'react';
import useAuth from '../hooks/useAuth';
import useRole from '../hooks/UseRoles';
import Loading from '../components/Loading/Loading';
import Forbidden from '../components/Forbidden/Forbidden';

const AdminRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const { role, isLoading } = useRole();

    if (loading || isLoading) {
        return <Loading></Loading>;
    }

    if (!user || role !== 'admin') {
        return <Forbidden></Forbidden>;
    }

    return children;
};

export default AdminRoute;