import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { getAuthMe } from "../store/slices/authSlice";
import { Loading } from "../components/ui/loading";

export default function Layout(){
    const dispatch = useAppDispatch();
    const {loading} = useAppSelector((state)=>state.auth);

    useEffect(() => {
        const isLoggedIn = localStorage.getItem("isLoggedIn");
        if(isLoggedIn){
            dispatch(getAuthMe());
        }
    }, [dispatch]);
    
    if(loading) {
        return <Loading />
    }
    
    return <Outlet />
}