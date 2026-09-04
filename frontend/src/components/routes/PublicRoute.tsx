import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext"

const PublicRoute = () => {
    const { isAuthenticated,loading } = useAuth();

   


    if(loading) {
        <div className="min-h-screen"> Loading </div>

    }


   else if(!loading && isAuthenticated){
            return <Navigate to="/" replace />;
    }

   else{ return (
    <Outlet/>
     )
    }
}

export default PublicRoute