import { Link } from "react-router-dom";

export default function NavigatePages(){
    return(
        <div className="bg-primary-blue-100 mt-2 p-4 flex gap-2">
            <Link className="text-primary-blue-200 border-2 font-medium px-4 py-2 rounded-xl text-xl" to={"/sign-in"}>Sign In</Link>
            <Link className="text-primary-blue-200 font-medium border-2 px-4 py-2 rounded-xl text-xl" to={"/sign-in"}>Sign Up</Link>
        </div>
    )
}