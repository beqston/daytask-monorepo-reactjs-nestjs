import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../store/hooks";

export default function ProtectedLayout(){
    const {isAuth} = useAppSelector((state)=>state.auth)

    if(!isAuth){
        return <Navigate to={'/sign-in'} replace/>
    }

    return(
        <main>
            <Outlet />
        </main>
    )
}