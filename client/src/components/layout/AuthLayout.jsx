import { Outlet } from "react-router-dom";

const AuthLayout=()=>{

    return(

        <div className="min-h-screen flex justify-center items-center bg-slate-900">

            <Outlet/>

        </div>

    )

}

export default AuthLayout;